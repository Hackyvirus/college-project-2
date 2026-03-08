import { NextResponse } from "next/server"

export async function POST() {
  const response = NextResponse.json({ message: "Logged out successfully" }, { status: 200 })

  response.cookies.set({
    name: "auth-token",
    value: "",
    httpOnly: true,
    path: "/",
    expires: new Date(0),
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  })

  return response
}

