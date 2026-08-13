import { NextResponse } from "next/server"
import { fetchExternalCourses } from "@/lib/externalApi"

export async function GET() {
  try {
    const courses = await fetchExternalCourses()
    return NextResponse.json(courses)
  } catch {
    return NextResponse.json(
      { message: "Courses could not be loaded." },
      { status: 502 },
    )
  }
}
