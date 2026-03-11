import { NextResponse } from "next/server"
import { tutors, subjects, classes, cities } from "@/lib/data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get("city")
  const subject = searchParams.get("subject")
  const classLevel = searchParams.get("class")

  let filtered = [...tutors]

  if (city) {
    filtered = filtered.filter((t) => t.city.toLowerCase() === city.toLowerCase())
  }
  if (subject) {
    filtered = filtered.filter((t) =>
      t.subjects.some((s) => s.toLowerCase().includes(subject.toLowerCase()))
    )
  }
  if (classLevel) {
    filtered = filtered.filter(() => true) // All tutors teach all classes in this mock
  }

  return NextResponse.json({
    tutors: filtered,
    total: filtered.length,
    filters: { subjects, classes, cities },
  })
}
