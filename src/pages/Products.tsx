import { useState } from 'react'
import type { Product } from '../types'

interface Props {
  products: Product[]
  addProduct: (name: string, price: number, quantity: number) => void
  updateQuantity: (id: number, delta: number) => void
  deleteProduct: (id: number) => void
}

export default function Products({ products, addProduct, updateQuantity, deleteProduct }: Props) {
  // State สำหรับฟอร์ม
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')

  // State สำหรับ Search
  const [search, setSearch] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault() // ป้องกันรีเฟรชหน้าตอนกด Enter ในฟอร์ม
    if (!name || !price || !quantity) return
    addProduct(name, Number(price), Number(quantity))
    // เคลียร์ฟอร์ม
    setName('')
    setPrice('')
    setQuantity('')
  }

  // Filter สินค้าตาม search แบบ real-time
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="mb-8 cascade-item">
        <h1 className="text-2xl font-bold text-slate-900">จัดการสินค้า</h1>
        <p className="text-slate-500 mt-1">เพิ่ม ค้นหา และปรับปรุงจำนวนสต๊อกสินค้าของคุณ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ฟอร์มเพิ่มสินค้าฝั่งซ้าย (แยกเป็นสัดส่วน คล้าย Control Panel) */}
        <div className="lg:col-span-1 cascade-item cascade-delay-1">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              เพิ่มสินค้าใหม่
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">ชื่อสินค้า</label>
                <input
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-400 font-medium"
                  placeholder="เช่น สมุดบันทึก"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">ราคา (บาท)</label>
                <input
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-400 font-medium"
                  placeholder="0.00"
                  type="number"
                  min="0"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">จำนวนเริ่มต้น</label>
                <input
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-400 font-medium"
                  placeholder="0"
                  type="number"
                  min="0"
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="mt-2 w-full bg-slate-900 text-white font-bold px-4 py-3 rounded-xl hover:bg-slate-800 focus:ring-4 focus:ring-slate-200 transition-all flex items-center justify-center gap-2"
              >
                เพิ่มเข้าสต๊อก
              </button>
            </form>
          </div>
        </div>

        {/* รายการสินค้าฝั่งขวา (List & Search เปลี่ยนเป็นการ์ดที่เรียบหรูขึ้น) */}
        <div className="lg:col-span-2 flex flex-col gap-5 cascade-item cascade-delay-2">
          {/* ช่องค้นหา */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input
              className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm placeholder-slate-400 font-medium"
              placeholder="ค้นหาสินค้า..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* รายการบัตรสินค้า */}
          <div className="flex flex-col gap-3">
            {filteredProducts.map(product => {
              const outOfStock = product.quantity === 0;

              return (
                <div
                  key={product.id}
                  className={`rounded-2xl border transition-all flex items-center justify-between p-5 ${
                    outOfStock 
                      ? 'bg-rose-50/40 border-rose-100 shadow-sm' 
                      : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-lg text-slate-900">{product.name}</p>
                      {outOfStock && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-rose-100 text-rose-700 shrink-0">
                          สินค้าหมด
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm font-medium">฿{product.price.toLocaleString()}</p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {!outOfStock && (
                      <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-100">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="text-sm text-slate-700 font-bold">{product.quantity} ชิ้น</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <div className="flex bg-slate-100 rounded-xl p-0.5">
                        <button
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm hover:text-slate-900 transition-all font-bold text-lg disabled:opacity-50 disabled:hover:bg-transparent"
                          onClick={() => updateQuantity(product.id, -1)}
                          disabled={outOfStock}
                        >
                          −
                        </button>
                        <div className="w-px h-5 bg-slate-200 my-auto mx-1"></div>
                        <button
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-sm hover:text-slate-900 transition-all font-bold text-lg"
                          onClick={() => updateQuantity(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        className="w-10 h-10 flex items-center justify-center text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0 ml-1"
                        onClick={() => deleteProduct(product.id)}
                        title="ลบสินค้า"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
            
            {filteredProducts.length === 0 && (
              <div className="py-16 px-6 text-center flex flex-col items-center bg-transparent border border-dashed border-slate-300 rounded-2xl">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                </div>
                <p className="text-slate-900 font-bold">ไม่พบข้อมูลสินค้า</p>
                <p className="text-slate-500 text-sm mt-1">ลองใช้คำค้นหาอื่น หรือสร้างสินค้าใหม่ด้านซ้ายมือ</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
