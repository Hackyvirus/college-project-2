import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import StudentProfile from "@/models/student-profile"
import { verify } from "@/lib/jwt"

export async function GET(request) {
  try {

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

    // Get all profiles
    const profiles = await StudentProfile.find({})

    // Calculate statistics
    const totalProfiles = profiles.length

    // Calculate average age
    const totalAge = profiles.reduce((sum, profile) => {
      return sum + (Number.parseInt(profile.personalInfo.age) || 0)
    }, 0)
    const averageAge = totalProfiles > 0 ? Math.round(totalAge / totalProfiles) : 0

    // Calculate occupation distribution
    const occupationCounts = {}
    profiles.forEach((profile) => {
      const occupation = profile.familyBackground.occupation
      if (occupation) {
        occupationCounts[occupation] = (occupationCounts[occupation] || 0) + 1
      }
    })

    const occupationData = Object.keys(occupationCounts).map((key) => ({
      name: formatOccupation(key),
      value: occupationCounts[key],
    }))

    // Calculate education distribution
    const educationCounts = {}
    profiles.forEach((profile) => {
      const education = profile.educationBackground.currentEducationLevel
      if (education) {
        educationCounts[education] = (educationCounts[education] || 0) + 1
      }
    })

    const educationData = Object.keys(educationCounts).map((key) => ({
      name: formatEducation(key),
      value: educationCounts[key],
    }))

    // Calculate income distribution
    const incomeCounts = {}
    profiles.forEach((profile) => {
      const income = profile.familyBackground.incomeBracket
      if (income) {
        incomeCounts[income] = (incomeCounts[income] || 0) + 1
      }
    })

    const incomeData = Object.keys(incomeCounts).map((key) => ({
      name: formatIncome(key),
      value: incomeCounts[key],
    }))

    // Calculate age distribution
    const ageGroups = {
      "0-18": 0,
      "19-25": 0,
      "26-35": 0,
      "36-45": 0,
      "46+": 0,
    }

    profiles.forEach((profile) => {
      const age = Number.parseInt(profile.personalInfo.age) || 0
      if (age <= 18) ageGroups["0-18"]++
      else if (age <= 25) ageGroups["19-25"]++
      else if (age <= 35) ageGroups["26-35"]++
      else if (age <= 45) ageGroups["36-45"]++
      else ageGroups["46+"]++
    })

    const ageData = Object.keys(ageGroups).map((key) => ({
      name: key,
      value: ageGroups[key],
    }))

    // Calculate gender distribution
    const genderCounts = { male: 0, female: 0, other: 0 }
    profiles.forEach((profile) => {
      const gender = profile.personalInfo.gender?.toLowerCase()
      if (gender === "male") genderCounts.male++
      else if (gender === "female") genderCounts.female++
      else genderCounts.other++
    })

    // Find most common occupation and education
    let mostCommonOccupation = ""
    let maxOccupationCount = 0
    Object.keys(occupationCounts).forEach((key) => {
      if (occupationCounts[key] > maxOccupationCount) {
        mostCommonOccupation = key
        maxOccupationCount = occupationCounts[key]
      }
    })

    let mostCommonEducation = ""
    let maxEducationCount = 0
    Object.keys(educationCounts).forEach((key) => {
      if (educationCounts[key] > maxEducationCount) {
        mostCommonEducation = key
        maxEducationCount = educationCounts[key]
      }
    })

    return NextResponse.json({
      totalProfiles,
      averageAge,
      mostCommonOccupation: formatOccupation(mostCommonOccupation),
      mostCommonEducation: formatEducation(mostCommonEducation),
      occupationData,
      educationData,
      incomeData,
      ageData,
      genderData: genderCounts,
    })
  } catch (error) {
    console.error("Statistics fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

// Helper functions to format data for display
function formatOccupation(key) {
  const mapping = {
    agriculture: "Agriculture",
    business: "Business",
    government: "Government Service",
    "private-sector": "Private Sector",
    "daily-wage": "Daily Wage Worker",
    other: "Other",
  }
  return mapping[key] || key
}

function formatEducation(key) {
  const mapping = {
    primary: "Primary School",
    secondary: "Secondary School",
    "high-school": "High School",
    undergraduate: "Undergraduate",
    graduate: "Graduate",
    "post-graduate": "Post Graduate",
    none: "No Formal Education",
  }
  return mapping[key] || key
}

function formatIncome(key) {
  const mapping = {
    low: "Low Income",
    "lower-middle": "Lower Middle Income",
    middle: "Middle Income",
    "upper-middle": "Upper Middle Income",
    high: "High Income",
  }
  return mapping[key] || key
}

