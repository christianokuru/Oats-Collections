'use client'

import { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { toast } from 'sonner'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const isInitialLoad = useRef(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('oats-cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    isInitialLoad.current = false
  }, [])

  // Save cart to localStorage whenever it changes (but not on initial load)
  useEffect(() => {
    if (!isInitialLoad.current) {
      localStorage.setItem('oats-cart', JSON.stringify(cart))
    }
  }, [cart])

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        toast.success(`Increased quantity of ${product.name}`, { id: `cart-${product.id}` })
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      toast.success(`${product.name} added to cart`, { id: `cart-${product.id}` })
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCart(prev => {
      const item = prev.find(item => item.id === productId)
      if (item) {
        toast.success(`${item.name} removed from cart`, { id: `remove-cart-${productId}` })
      }
      return prev.filter(item => item.id !== productId)
    })
  }, [])

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    localStorage.removeItem('oats-cart')
    setCart([])
  }, [])

  const cartTotal = useMemo(() =>
    cart.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''))
      return total + (price * item.quantity)
    }, 0), [cart])

  const cartCount = useMemo(() =>
    cart.reduce((count, item) => count + item.quantity, 0), [cart])

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
