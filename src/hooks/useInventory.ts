import { useState } from 'react'
import type { Product } from '../types'

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([])

  // เพิ่มสินค้าใหม่
  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(), // ใช้ timestamp เป็น id
      name,
      price,
      quantity,
    }
    setProducts(prev => [...prev, newProduct])
  }

  // เพิ่ม/ลดจำนวน (delta = +1 หรือ -1)
  const updateQuantity = (id: number, delta: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + delta) } // ห้ามต่ำกว่า 0
          : p
      )
    )
  }

  // ลบสินค้า
  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  return { products, addProduct, updateQuantity, deleteProduct }
}
