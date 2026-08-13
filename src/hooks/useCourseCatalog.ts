"use client"

import * as React from "react"
import { fetchCountryCode, fetchCourses } from "@/lib/clientApi"
import type { CountryCode, Course, LoadState, PricingState } from "@/types/course"

export function useCourseCatalog() {
  const [courses, setCourses] = React.useState<Course[]>([])
  const [country, setCountry] = React.useState<CountryCode>("US")
  const [pricingState, setPricingState] =
    React.useState<PricingState>("loading")
  const [loadState, setLoadState] = React.useState<LoadState>("loading")
  const [errorText, setErrorText] = React.useState("")

  const loadCourses = React.useCallback(() => {
    const controller = new AbortController()

    setLoadState("loading")
    setErrorText("")
    setPricingState("loading")

    fetchCourses(controller.signal)
      .then((courseData) => {
        if (controller.signal.aborted) return

        setCourses(courseData)
        setLoadState("ready")
      })
      .catch(() => {
        if (controller.signal.aborted) return

        setCourses([])
        setLoadState("error")
        setErrorText("Courses could not be loaded. Try again in a moment.")
      })

    fetchCountryCode(controller.signal)
      .then((countryData) => {
        if (controller.signal.aborted) return

        setCountry(countryData.country_code === "IN" ? "IN" : "US")
        setPricingState("ready")
      })
      .catch(() => {
        if (controller.signal.aborted) return

        setCountry("US")
        setPricingState("fallback")
      })

    return () => controller.abort()
  }, [])

  React.useEffect(() => loadCourses(), [loadCourses])

  return {
    courses,
    country,
    pricingState,
    loadState,
    errorText,
    loadCourses,
  }
}
