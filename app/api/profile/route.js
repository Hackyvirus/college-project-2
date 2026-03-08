import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import StudentProfile from "@/models/student-profile"
import { verify } from "@/lib/jwt"

// GET handler to fetch profile data
export async function GET(request) {
  try {
    // Get token from cookies
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    // Verify token
    const decoded = await verify(token)
    if (!decoded || !decoded.userId) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    // Connect to database
    await connectDB()

    // Find profile
    const profile = await StudentProfile.findOne({ userId: decoded.userId })
    if (!profile) {
      return NextResponse.json({ message: "Profile not found" }, { status: 404 })
    }

    return NextResponse.json(profile)
  } catch (error) {
    console.error("Profile fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

// POST handler to create or update profile data
export async function POST(request) {
  try {
    // Get token from cookies
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    // Verify token
    const decoded = await verify(token)
    if (!decoded || !decoded.userId) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    // Get profile data from request
    const profileData = await request.json()

    // Connect to database
    await connectDB()

    // Update or create profile
    const profile = await StudentProfile.findOneAndUpdate(
      { userId: decoded.userId },
      {
        userId: decoded.userId,
        personalInfo: profileData.personalInfo,
        familyBackground: profileData.familyBackground,
        educationBackground: profileData.educationBackground,
      },
      { new: true, upsert: true },
    )

    return NextResponse.json(profile)
  } catch (error) {
    console.error("Profile update error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

