import { NextResponse } from "next/server"
import { fetchExternalCountryCode } from "@/lib/externalApi"

export async function GET() {
  try {
    const country = await fetchExternalCountryCode()
    return NextResponse.json(country)
  } catch {
    return NextResponse.json(
      { message: "Country code could not be loaded." },
      { status: 502 },
    )
  }
}
