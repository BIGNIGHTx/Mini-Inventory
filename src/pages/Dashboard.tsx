import type { Product } from '../types'

interface Props {
  products: Product[]
}

export default function Dashboard({ products }: Props) {
  const totalItems = products.length

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0)

  const outOfStock = products.filter(p => p.quantity === 0).length

  return (
    <div>
      <div className="mb-8 cascade-item">
        <h1 className="text-2xl font-bold text-slate-900">ภาพรวมระบบ</h1>
        <p className="text-slate-500 mt-1">สรุปข้อมูลสถานะสต๊อกสินค้าทั้งหมดในปัจจุบัน</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col justify-between cascade-item cascade-delay-1">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 text-sm font-semibold">รายการสินค้าทั้งหมด</p>
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h2 className="text-4xl font-bold text-slate-900">{totalItems}</h2>
            <span className="text-slate-500 text-sm font-medium">รายการ</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col justify-between cascade-item cascade-delay-2">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 text-sm font-semibold">มูลค่ารวมของคลัง</p>
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h2 className="text-4xl font-bold text-slate-900">฿{totalValue.toLocaleString()}</h2>
            <span className="text-slate-500 text-sm font-medium">บาท</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] flex flex-col justify-between cascade-item cascade-delay-3">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 text-sm font-semibold">สินค้าหมดสต๊อก</p>
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <h2 className="text-4xl font-bold text-rose-600">{outOfStock}</h2>
            <span className="text-slate-500 text-sm font-medium">รายการ</span>
          </div>
        </div>
      </div>
    </div>
  )
}
