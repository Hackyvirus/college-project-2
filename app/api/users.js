// pages/api/users.js
import mongoose from "mongoose";

// Temp Data
const tempUsers = Array.from({ length: 20 }, (_, i) => ({
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: "Viewer",
}));

// MongoDB Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
});

// Prevent model overwrite in dev
const User = mongoose.models.User || mongoose.model("User", UserSchema);

// DB Connect Function
const connectDB = async () => {
  if (mongoose.connections[0].readyState) return;
  await mongoose.connect(process.env.MONGODB_URI); // Add this to .env.local
};

export default async function handler(req, res) {
  try {
    await connectDB();
    const users = await User.find().limit(20);
    res.status(200).json(users.length > 0 ? users : tempUsers);
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(200).json(tempUsers); // fallback
  }
}
