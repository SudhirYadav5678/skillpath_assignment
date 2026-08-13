export type CountryCode = "IN" | "US"

export type Course = {
  courseName: string
  courseCode: string
  description: string
  mainCategory: string
  shortCourse: string
  courseType: string
  pricePaise: number
  priceUsdCents: number
  mangoId: string
  refundable: boolean
}

export type CountryResponse = {
  country_code: CountryCode
}

export type LoadState = "loading" | "ready" | "error"
export type PricingState = "loading" | "ready" | "fallback"
export type SortMode = "featured" | "price-low" | "price-high"
