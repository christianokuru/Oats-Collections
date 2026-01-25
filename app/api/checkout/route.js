import Stripe from 'stripe'
import { NextResponse } from 'next/server'

export async function POST(request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: 'Stripe is not configured' },
      { status: 500 }
    )
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

  try {
    const { items } = await request.json()

    // Use request URL for dynamic base URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.nextUrl.origin

    // Create line items for Stripe
    const lineItems = items.map(item => {
      const productData = {
        name: item.name,
      }

      // Only include images if not localhost (Stripe can't access local URLs)
      if (!baseUrl.includes('localhost') && !baseUrl.includes('127.0.0.1')) {
        productData.images = [`${baseUrl}${item.image}`]
      }

      return {
        price_data: {
          currency: 'usd',
          product_data: productData,
          unit_amount: Math.round(parseFloat(item.price.replace('$', '')) * 100),
        },
        quantity: item.quantity,
      }
    })

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${baseUrl}/checkout/success`,
      cancel_url: `${baseUrl}/checkout/cancel`,
      metadata: {
        items: JSON.stringify(items.map(item => ({ id: item.id, quantity: item.quantity }))),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
