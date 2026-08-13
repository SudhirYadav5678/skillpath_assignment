import { formatPrice } from "@/lib/formatPrice"
import type { CountryCode, Course } from "@/types/course"

type CourseCardProps = {
  course: Course
  country: CountryCode
}

export function CourseCard({ course, country }: CourseCardProps) {
  return (
    <article className="courseCard">
      <div className="cardTop">
        <span className="chip">{course.mainCategory}</span>
        {course.refundable ? <span className="badge">Refundable</span> : null}
      </div>
      <h3>{course.courseName}</h3>
      <p className="description">{course.description}</p>
      <div className="cardFooter">
        <span className="meta">{course.courseType}</span>
        <strong className="price">{formatPrice(course, country)}</strong>
      </div>
    </article>
  )
}
