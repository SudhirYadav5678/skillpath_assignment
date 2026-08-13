"use client"

import type { SortMode } from "@/types/course"

type CourseControlsProps = {
  query: string
  sortMode: SortMode
  onQueryChange: (query: string) => void
  onSortChange: (sortMode: SortMode) => void
}

export function CourseControls({
  query,
  sortMode,
  onQueryChange,
  onSortChange,
}: CourseControlsProps) {
  return (
    <div className="courseControls" aria-label="Course filters">
      <input
        className="control"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search courses"
        type="search"
      />
      <select
        className="control"
        value={sortMode}
        onChange={(event) => onSortChange(event.target.value as SortMode)}
        aria-label="Sort courses"
      >
        <option value="featured">Featured</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
      </select>
    </div>
  )
}
