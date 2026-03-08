import mongoose from "mongoose"

const StudentProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  personalInfo: {
    name: String,
    age: String,
    gender: String,
    location: String,
  },
  familyBackground: {
    occupation: String,
    incomeBracket: String,
    numberOfFamilyMembers: String,
    details: String,
  },
  educationBackground: {
    currentEducationLevel: String,
    pastEducationDetails: String,
    futureGoals: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

StudentProfileSchema.pre("save", function (next) {
  this.updatedAt = Date.now()
  next()
})

export default mongoose.models.StudentProfile || mongoose.model("StudentProfile", StudentProfileSchema)

