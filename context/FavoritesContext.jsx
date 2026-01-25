'use client'

import { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { toast } from 'sonner'

const FavoritesContext = createContext()

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const isInitialLoad = useRef(true)

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('oats-favorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
    isInitialLoad.current = false
  }, [])

  // Save favorites to localStorage whenever they change (but not on initial load)
  useEffect(() => {
    if (!isInitialLoad.current) {
      localStorage.setItem('oats-favorites', JSON.stringify(favorites))
    }
  }, [favorites])

  const toggleFavorite = useCallback((product) => {
    setFavorites(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        toast.success(`${product.name} removed from favorites`, { id: `fav-${product.id}` })
        return prev.filter(item => item.id !== product.id)
      }
      toast.success(`${product.name} added to favorites`, { id: `fav-${product.id}` })
      return [...prev, product]
    })
  }, [])

  const removeFromFavorites = useCallback((productId) => {
    setFavorites(prev => {
      const item = prev.find(item => item.id === productId)
      if (item) {
        toast.success(`${item.name} removed from favorites`, { id: `remove-fav-${productId}` })
      }
      return prev.filter(item => item.id !== productId)
    })
  }, [])

  const isFavorite = useCallback((productId) => {
    return favorites.some(item => item.id === productId)
  }, [favorites])

  const favoritesCount = useMemo(() => favorites.length, [favorites])

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isOpen,
        setIsOpen,
        toggleFavorite,
        removeFromFavorites,
        isFavorite,
        favoritesCount
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
