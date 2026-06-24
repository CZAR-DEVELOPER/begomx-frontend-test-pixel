import { Routes, Route, Navigate } from 'react-router-dom'
import CargoOrdersView from './views/cargoOrders/CargoOrdersView'
import CargoDetailsView from './views/cargoDetails/CargoDetailsView'

export function AppRouter() {
  return (
    <Routes>
      {/* Ruta madre: orders */}
      <Route path="/" element={<Navigate to="/orders" replace />} />
      <Route path="/orders" element={<CargoOrdersView />} />
      <Route path="/orders/:id" element={<CargoDetailsView />} />

      {/* Cualquier ruta inexistente redirige a orders */}
      <Route path="*" element={<Navigate to="/orders" replace />} />
    </Routes>
  )
}
