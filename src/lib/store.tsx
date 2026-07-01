import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '../data/types'
import { products as seedProducts } from '../data/mockData'

interface StoreValue {
  products: Product[]
  addProduct: (p: Omit<Product, 'id'>) => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(seedProducts)

  const addProduct = (p: Omit<Product, 'id'>) => {
    setProducts((prev) => [{ ...p, id: 'p' + (prev.length + 1).toString().padStart(3, '0') }, ...prev])
  }

  const value = useMemo(() => ({ products, addProduct }), [products])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
