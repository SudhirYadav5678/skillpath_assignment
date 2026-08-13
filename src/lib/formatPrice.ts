import type { CountryCode, Course } from "@/types/course"

export function getCoursePriceMinorUnits(course: Course, country: CountryCode) {
  return country === "IN" ? course.pricePaise : course.priceUsdCents
}

export function formatPrice(course: Course, country: CountryCode) {
  const amount = getCoursePriceMinorUnits(course, country) / 100

  return new Intl.NumberFormat(country === "IN" ? "en-IN" : "en-US", {
    style: "currency",
    currency: country === "IN" ? "INR" : "USD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount)
}
