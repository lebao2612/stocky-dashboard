import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider } from './lib/store'
import Overview from './pages/Overview'
import Products from './pages/Products'
import Transactions from './pages/Transactions'
import Reports from './pages/Reports'

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/products" element={<Products />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </StoreProvider>
  )
}
