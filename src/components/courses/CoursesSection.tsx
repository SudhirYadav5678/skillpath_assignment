"use client"

import * as React from "react"
import { useCourseCatalog } from "@/hooks/useCourseCatalog"
import { filterAndSortCourses } from "@/lib/courseFilters"
import type { SortMode } from "@/types/course"
import { CourseCard } from "./CourseCard"
import { CourseControls } from "./CourseControls"
import { SkeletonGrid } from "./SkeletonGrid"
import { StatePanel } from "./StatePanel"

export function CoursesSection() {
  const {
    courses,
    country,
    pricingState,
    loadState,
    errorText,
    loadCourses,
  } = useCourseCatalog()
  const [query, setQuery] = React.useState("")
  const [sortMode, setSortMode] = React.useState<SortMode>("featured")

  const visibleCourses = React.useMemo(
    () => filterAndSortCourses(courses, query, sortMode, country),
    [courses, country, query, sortMode],
  )

  const isLoading =
    loadState === "loading" ||
    (loadState === "ready" && pricingState === "loading")
  const canShowCourses = loadState === "ready" && pricingState !== "loading"

  return (
    <section className="courses" id="skillpath-courses">
      <div className="shell">
        <div className="sectionHead">
          <div>
            <p className="kicker">Live catalog</p>
            <h2>Courses open now</h2>
            {pricingState === "fallback" && loadState === "ready" ? (
              <p className="statusNote">
                Showing USD because regional pricing is unavailable.
              </p>
            ) : null}
          </div>

          <CourseControls
            query={query}
            sortMode={sortMode}
            onQueryChange={setQuery}
            onSortChange={setSortMode}
          />
        </div>

        {isLoading ? <SkeletonGrid /> : null}

        {loadState === "error" ? (
          <StatePanel
            title="Catalog did not load"
            message={errorText}
            actionLabel="Retry"
            onAction={loadCourses}
          />
        ) : null}

        {canShowCourses && visibleCourses.length === 0 ? (
          <StatePanel
            title="No courses found"
            message="Try a different search or clear the filter."
          />
        ) : null}

        {canShowCourses && visibleCourses.length > 0 ? (
          <div className="courseGrid">
            {visibleCourses.map((course) => (
              <CourseCard
                course={course}
                country={country}
                key={course.mangoId || course.courseCode}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
