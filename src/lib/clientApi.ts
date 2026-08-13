import type { CountryResponse, Course } from "@/types/course"

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(path, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`)
  }

  return response.json()
}

export function fetchCourses(signal: AbortSignal) {
  return getJson<Course[]>("/api/course-data", signal).then((data) =>
    Array.isArray(data) ? data : [],
  )
}

export function fetchCountryCode(signal: AbortSignal) {
  return getJson<CountryResponse>("/api/country-code", signal)
}
