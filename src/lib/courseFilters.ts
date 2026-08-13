import type { CountryCode, Course, SortMode } from "@/types/course"
import { getCoursePriceMinorUnits } from "@/lib/formatPrice"

export function filterAndSortCourses(
  courses: Course[],
  query: string,
  sortMode: SortMode,
  country: CountryCode,
) {
  const normalizedQuery = query.trim().toLowerCase()

  const filtered = courses.filter((course) => {
    if (!normalizedQuery) return true

    return [
      course.courseName,
      course.description,
      course.mainCategory,
      course.shortCourse,
      course.courseType,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  })

  if (sortMode === "featured") return filtered

  return [...filtered].sort((a, b) => {
    const diff =
      getCoursePriceMinorUnits(a, country) -
      getCoursePriceMinorUnits(b, country)

    return sortMode === "price-low" ? diff : -diff
  })
}
