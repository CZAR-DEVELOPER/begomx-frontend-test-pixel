// Modelo para la info completa de una orden (endpoint /orders, `result` objeto)

export type OrderType = 'FTL' | 'LTL'

export interface Coordinates {
  lat: number
  lng: number
}

/** Persona vinculada a la orden (manager o driver). */
export interface Person {
  id: string
  name: string
  email: string
  telephone: string
  countryCode: string
  language: string
  role: number
  connected: boolean
  availability: number
  location: Coordinates
  version: string
  thumbnail: string
}

export interface Cargo {
  /** Tamaño de contenedor (campo "53_48"), ej. "53" */
  containerSize: string
  type: string
  requiredUnits: number
  description: string
  hazardousType: string
  hazardousMaterial: string
  weight: number[]
  weightUnit: string
  cargoGoods: string
  packaging: string
  unitType: string
}

export interface Route {
  route: string
  pickup: string
  dropoff: string
  single: number
  status: number
  startDate: number
  endDate: number
  stay: string
}

export interface TrailerAttributes {
  plates: string
  trailerNumber: string
  type: string
}

export interface Trailer {
  id: string
  attributes: TrailerAttributes
  active: boolean
  thumbnail: string
}

export interface TruckAttributes {
  plates: string
  year: string
  brand: string
  color: string
  colorName: string
  caat: string
  sctPermission: string
  sctPermissionText: string
  sctNumber: string
  truckSettings: string
  truckSettingsText: string
  insurer: string
  policyNumber: string
}

export interface Truck {
  id: string
  attributes: TruckAttributes
  active: boolean
  thumbnail: string
}

export interface Pricing {
  deferredPayment: boolean
  subtotal: number
  insurance: number
  customs: number
  cruce: number
  taxes: number
  extras: number
  driverEarnings: number
  preTaxes: number
  total: number
  single: number
}

export interface AddOns {
  cargoValue: number
  insurance: boolean
  cruce: boolean
  customsAgent: boolean
  minInsurance: boolean
  insurancePercentage: number
}

export interface InvoiceReceiver {
  addressPlaceId: string | null
  branch: string | null
  cfdi: string
  rfc: string
  company: string
  placeId: string
}

export interface Invoice {
  seriesId: string
  fullName: string
  phoneNumber: string | null
  countryCode: string | null
  email: string | null
  address: string
  company: string | null
  rfc: string
  cfdi: string
  receiver: InvoiceReceiver
}

export interface MapImages {
  originalUrl: string
  thumbnailUrl: string
}

/** Paso del avance de la orden (pickup/dropoff). */
export interface StatusStep {
  active: boolean
  label: string
}

export interface StatusList {
  pickup: StatusStep[]
  dropoff: StatusStep[]
}

export interface ContactInfo {
  name: string
  telephone: string
  email: string
  countryCode: string
  rfc: string
}

export interface DestinationEvidence {
  pictures: unknown[]
  extraNotes: string
  signature: unknown
}

/** Destino con toda la info (distinto al de /orders/upcoming). */
export interface OrderDestination {
  coordinates: Coordinates
  address: string
  rawAddress: string
  zipCode: number
  placeId: string
  startDate: number
  endDate?: number
  contact: ContactInfo
  evidence: DestinationEvidence
  status: number
  statusLabel: string
  statusColorClass: string
}

/** Orden completa (modelo de dominio, listo para la UI). Interface madre. */
export interface OrderDetailModel {
  id: string
  orderNumber: string
  referenceNumber: string
  isStamped: boolean
  status: number
  completionPercentage: number
  stampedPercentage: number
  isBegoOrder: boolean
  userId: string
  version: string
  createdAt: number
  startDate: number
  endDate: number
  distanceMeters: number
  eta: number
  cargo: Cargo
  route: Route
  manager: Person
  driver: Person
  trailer: Trailer
  truck: Truck
  invoice: Invoice
  pricing: Pricing
  addOns: AddOns
  map: MapImages
  statusList: StatusList
  destinations: OrderDestination[]
}

// --- Forma cruda tal como llega de la API (solo para mapear) ---

interface RawLocation {
  lat: number
  lng: number
}

interface RawPerson {
  _id: string
  nickname: string
  email: string
  telephone: string
  country_code: string
  language: string
  role: number
  connected: boolean
  availability: number
  location: RawLocation
  version: string
  thumbnail?: string
}

interface RawOrderDetail {
  _id: string
  stamp: boolean
  reference_number: string
  status: number
  completion_percentage: number
  stampedPercentage: number
  bego_order: boolean
  user_id: string
  order_number: string
  version: string
  created: number
  start_date: number
  end_date: number
  distance_mts: number
  ETA: number
  cargo: {
    '53_48': string
    type: string
    required_units: number
    description: string
    hazardous_type: string
    hazardous_material: string
    weigth: number[]
    weight_unit: string
    cargo_goods: string
    packaging: string
    unit_type: string
  }
  route: {
    route: string
    pickup: string
    dropoff: string
    single: number
    status: number
    start_date: number
    end_date: number
    stay: string
  }
  manager: RawPerson
  driver: RawPerson
  trailer: {
    _id: string
    attributes: { plates: string; trailer_number: string; type: string }
    active: boolean
    thumbnail: string
  }
  truck: {
    _id: string
    attributes: {
      plates: string
      year: string
      brand: string
      color: string
      colorName: string
      caat: string
      sct_permission: string
      sct_permission_text: string
      sct_number: string
      truck_settings: string
      truck_settings_text: string
      insurer: string
      policy_number: string
    }
    active: boolean
    thumbnail: string
  }
  invoice: {
    series_id: string
    fullname: string
    phonenumber: string | null
    country_code: string | null
    email: string | null
    address: string
    company: string | null
    rfc: string
    cfdi: string
    receiver: {
      address: { place_id: string | null }
      branch: string | null
      cfdi: string
      rfc: string
      company: string
      place_id: string
    }
  }
  pricing: {
    deferred_payment: boolean
    subtotal: number
    insurance: number
    customs: number
    cruce: number
    taxes: number
    extras: number
    driver_earnings: number
    pre_taxes: number
    total: number
    single: number
  }
  add_ons: {
    cargo_value: number
    insurance: boolean
    cruce: boolean
    customs_agent: boolean
    min_insurance: boolean
    insurance_percentage: number
  }
  map: { original_url: string; thumbnail_url: string }
  status_list: {
    pickup: { active: boolean; status: string }[]
    dropoff: { active: boolean; status: string }[]
  }
  destinations: {
    lat: number
    lng: number
    address: string
    raw_address: string
    zip_code: number
    place_id_pickup?: string
    place_id_dropoff?: string
    startDate: number
    endDate?: number
    contact_info: {
      name: string
      telephone: string
      email: string
      country_code: string
      rfc: string
    }
    evidence: { pictures: unknown[]; extra_notes: string; signature: unknown }
    status: number
    status_string: string
    status_class: string
  }[]
}

interface OrderDetailResponse {
  status: number
  result: RawOrderDetail
}

// --- Mapper: API cruda -> modelo de dominio ---

function mapPerson(raw: RawPerson): Person {
  return {
    id: raw._id,
    name: raw.nickname,
    email: raw.email,
    telephone: raw.telephone,
    countryCode: raw.country_code,
    language: raw.language,
    role: raw.role,
    connected: raw.connected,
    availability: raw.availability,
    location: { lat: raw.location.lat, lng: raw.location.lng },
    version: raw.version,
    thumbnail: raw.thumbnail ?? '',
  }
}

/** Convierte la respuesta de detalle de orden al modelo de dominio. */
export function mapOrderDetail(response: OrderDetailResponse): OrderDetailModel {
  const raw = response.result

  return {
    id: raw._id,
    orderNumber: raw.order_number,
    referenceNumber: raw.reference_number,
    isStamped: raw.stamp,
    status: raw.status,
    completionPercentage: raw.completion_percentage,
    stampedPercentage: raw.stampedPercentage,
    isBegoOrder: raw.bego_order,
    userId: raw.user_id,
    version: raw.version,
    createdAt: raw.created,
    startDate: raw.start_date,
    endDate: raw.end_date,
    distanceMeters: raw.distance_mts,
    eta: raw.ETA,
    cargo: {
      containerSize: raw.cargo['53_48'],
      type: raw.cargo.type,
      requiredUnits: raw.cargo.required_units,
      description: raw.cargo.description,
      hazardousType: raw.cargo.hazardous_type,
      hazardousMaterial: raw.cargo.hazardous_material,
      weight: raw.cargo.weigth,
      weightUnit: raw.cargo.weight_unit,
      cargoGoods: raw.cargo.cargo_goods,
      packaging: raw.cargo.packaging,
      unitType: raw.cargo.unit_type,
    },
    route: {
      route: raw.route.route,
      pickup: raw.route.pickup,
      dropoff: raw.route.dropoff,
      single: raw.route.single,
      status: raw.route.status,
      startDate: raw.route.start_date,
      endDate: raw.route.end_date,
      stay: raw.route.stay,
    },
    manager: mapPerson(raw.manager),
    driver: mapPerson(raw.driver),
    trailer: {
      id: raw.trailer._id,
      attributes: {
        plates: raw.trailer.attributes.plates,
        trailerNumber: raw.trailer.attributes.trailer_number,
        type: raw.trailer.attributes.type,
      },
      active: raw.trailer.active,
      thumbnail: raw.trailer.thumbnail,
    },
    truck: {
      id: raw.truck._id,
      attributes: {
        plates: raw.truck.attributes.plates,
        year: raw.truck.attributes.year,
        brand: raw.truck.attributes.brand,
        color: raw.truck.attributes.color,
        colorName: raw.truck.attributes.colorName,
        caat: raw.truck.attributes.caat,
        sctPermission: raw.truck.attributes.sct_permission,
        sctPermissionText: raw.truck.attributes.sct_permission_text,
        sctNumber: raw.truck.attributes.sct_number,
        truckSettings: raw.truck.attributes.truck_settings,
        truckSettingsText: raw.truck.attributes.truck_settings_text,
        insurer: raw.truck.attributes.insurer,
        policyNumber: raw.truck.attributes.policy_number,
      },
      active: raw.truck.active,
      thumbnail: raw.truck.thumbnail,
    },
    invoice: {
      seriesId: raw.invoice.series_id,
      fullName: raw.invoice.fullname,
      phoneNumber: raw.invoice.phonenumber,
      countryCode: raw.invoice.country_code,
      email: raw.invoice.email,
      address: raw.invoice.address,
      company: raw.invoice.company,
      rfc: raw.invoice.rfc,
      cfdi: raw.invoice.cfdi,
      receiver: {
        addressPlaceId: raw.invoice.receiver.address.place_id,
        branch: raw.invoice.receiver.branch,
        cfdi: raw.invoice.receiver.cfdi,
        rfc: raw.invoice.receiver.rfc,
        company: raw.invoice.receiver.company,
        placeId: raw.invoice.receiver.place_id,
      },
    },
    pricing: {
      deferredPayment: raw.pricing.deferred_payment,
      subtotal: raw.pricing.subtotal,
      insurance: raw.pricing.insurance,
      customs: raw.pricing.customs,
      cruce: raw.pricing.cruce,
      taxes: raw.pricing.taxes,
      extras: raw.pricing.extras,
      driverEarnings: raw.pricing.driver_earnings,
      preTaxes: raw.pricing.pre_taxes,
      total: raw.pricing.total,
      single: raw.pricing.single,
    },
    addOns: {
      cargoValue: raw.add_ons.cargo_value,
      insurance: raw.add_ons.insurance,
      cruce: raw.add_ons.cruce,
      customsAgent: raw.add_ons.customs_agent,
      minInsurance: raw.add_ons.min_insurance,
      insurancePercentage: raw.add_ons.insurance_percentage,
    },
    map: {
      originalUrl: raw.map.original_url,
      thumbnailUrl: raw.map.thumbnail_url,
    },
    statusList: {
      pickup: raw.status_list.pickup.map((s) => ({ active: s.active, label: s.status })),
      dropoff: raw.status_list.dropoff.map((s) => ({ active: s.active, label: s.status })),
    },
    destinations: raw.destinations.map((d) => ({
      coordinates: { lat: d.lat, lng: d.lng },
      address: d.address,
      rawAddress: d.raw_address,
      zipCode: d.zip_code,
      placeId: d.place_id_pickup ?? d.place_id_dropoff ?? '',
      startDate: d.startDate,
      endDate: d.endDate,
      contact: {
        name: d.contact_info.name,
        telephone: d.contact_info.telephone,
        email: d.contact_info.email,
        countryCode: d.contact_info.country_code,
        rfc: d.contact_info.rfc,
      },
      evidence: {
        pictures: d.evidence.pictures,
        extraNotes: d.evidence.extra_notes,
        signature: d.evidence.signature,
      },
      status: d.status,
      statusLabel: d.status_string,
      statusColorClass: d.status_class,
    })),
  }
}
