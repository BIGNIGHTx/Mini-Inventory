import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useInventory } from './hooks/useInventory'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'

export default function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        {/* Navbar */}
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 px-8 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-8">
            <span className="font-bold text-xl tracking-tight text-slate-900">
              <span className="text-indigo-600">Mini</span>Inventory.
            </span>
            <div className="flex gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-medium'
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 font-bold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-medium'
                  }`
                }
              >
                Products
              </NavLink>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <main className="max-w-7xl mx-auto py-10 px-8">
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route
              path="/products"
              element={
                <Products
                  products={products}
                  addProduct={addProduct}
                  updateQuantity={updateQuantity}
                  deleteProduct={deleteProduct}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
