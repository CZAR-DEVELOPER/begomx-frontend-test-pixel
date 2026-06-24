import { Routes, Route, Navigate } from 'react-router-dom'
import CargoOrdersView from './views/cargoOrders/CargoOrdersView'
import CargoDetailsView from './views/cargoDetails/CargoDetailsView'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/orders" replace />} />
      <Route path="/orders" element={<CargoOrdersView />} />
      <Route path="/orders/:id" element={<CargoDetailsView />} />
      <Route path="*" element={<Navigate to="/orders" replace />} />
    </Routes>
  )
}
