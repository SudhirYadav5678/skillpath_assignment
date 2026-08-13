import type { CountryResponse, Course } from "@/types/course"

const BASE_URL = "https://syncsphere-hiv6.onrender.com"

export async function fetchExternalJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`External API returned ${response.status}`)
  }

  return response.json()
}

export async function fetchExternalCourses() {
  const courses = await fetchExternalJson<Course[]>("/assignment/course-data")
  return Array.isArray(courses) ? courses : []
}

export function fetchExternalCountryCode() {
  return fetchExternalJson<CountryResponse>("/assignment/country-code")
}
