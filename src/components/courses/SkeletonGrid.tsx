export function SkeletonGrid() {
  return (
    <div className="courseGrid" aria-label="Loading courses">
      {Array.from({ length: 6 }).map((_, index) => (
        <article className="courseCard skeleton" key={index} aria-hidden="true">
          <span />
          <strong />
          <p />
          <p />
          <footer />
        </article>
      ))}
    </div>
  )
}
