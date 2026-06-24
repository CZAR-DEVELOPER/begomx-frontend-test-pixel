export type OrderType = 'FTL' | 'LTL'

export const OrderStatus = {
  Assigned: 1,
  PickupCompleted: 3,
} as const
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

export interface Destination {
  address: string
  label: string
  startDate: number
  endDate: number
  showNavigation: boolean
}

export interface OrderUpcomingModel {
  id: string
  orderNumber: string
  status: number
  statusLabel: string
  statusColorClass: string
  type: OrderType
  managerId: string
  driverId: string
  driverThumbnail: string | null
  version: string
  isToday: boolean
  startDate: number
  endDate: number
  destinations: Destination[]
}

// --- RAW (API) ---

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

// --- MAPPER ---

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
