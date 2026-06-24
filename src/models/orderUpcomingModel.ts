// Modelos para el endpoint /orders/upcoming

export type OrderType = 'FTL' | 'LTL'

/** Estados conocidos del campo numérico `status`. */
export const OrderStatus = {
  Assigned: 1,
  PickupCompleted: 3,
} as const
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

/** Punto de una orden: recolección o entrega. */
export interface Destination {
  address: string
  /** "Recolección" | "Entrega" */
  label: string
  /** Inicio de la ventana de tiempo (epoch ms) */
  startDate: number
  /** Fin de la ventana de tiempo (epoch ms) */
  endDate: number
  showNavigation: boolean
}

/** Orden de carga próxima (modelo de dominio, listo para la UI). Interface madre. */
export interface OrderUpcomingModel {
  id: string
  orderNumber: string
  /** Estado numérico (ver OrderStatus) */
  status: number
  /** Texto legible, ej. "Orden Asignada" */
  statusLabel: string
  /** Clase CSS del punto de estado, ej. "blue-dot-bg" */
  statusColorClass: string
  type: OrderType
  managerId: string
  driverId: string
  driverThumbnail: string | null
  version: string
  isToday: boolean
  /** Inicio global de la orden (epoch ms) */
  startDate: number
  /** Fin global de la orden (epoch ms) */
  endDate: number
  destinations: Destination[]
}

// --- Forma cruda tal como llega de la API (solo para mapear) ---

interface RawDestination {
  address: string
  start_date: number
  end_date: number
  nickname: string
  show_navigation: boolean
}

interface RawOrder {
  _id: string
  status: number
  order_number: string
  manager: string
  driver: string
  version: string
  type: OrderType
  destinations: RawDestination[]
  start_date: number
  end_date: number
  is_today: boolean
  status_string: string
  status_class: string
  driver_thumbnail: string | null
}

interface UpcomingResponse {
  status: number
  result: RawOrder[]
}

// --- Mapper: API cruda -> modelo de dominio ---

/** Convierte la respuesta de /orders/upcoming a una lista de órdenes limpias. */
export function mapUpcomingOrders(response: UpcomingResponse): OrderUpcomingModel[] {
  return response.result.map((raw) => ({
    id: raw._id,
    orderNumber: raw.order_number,
    status: raw.status,
    statusLabel: raw.status_string,
    statusColorClass: raw.status_class,
    type: raw.type,
    managerId: raw.manager,
    driverId: raw.driver,
    driverThumbnail: raw.driver_thumbnail,
    version: raw.version,
    isToday: raw.is_today,
    startDate: raw.start_date,
    endDate: raw.end_date,
    destinations: raw.destinations.map((d) => ({
      address: d.address,
      label: d.nickname,
      startDate: d.start_date,
      endDate: d.end_date,
      showNavigation: d.show_navigation,
    })),
  }))
}
