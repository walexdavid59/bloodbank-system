import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";




dotenv.config();

const app = express();

// =======================
// 1️⃣ Connect to MongoDB
// =======================
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string); // <-- here
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // stop server if DB fails
  }
};

// Call the connection function
connectDB();

// =======================
// 2️⃣ Middleware
// =======================
app.use(cors());
app.use(express.json());

// =======================
// 3️⃣ Routes
// =======================
app.use("/api/auth", authRoutes);

// =======================
// 4️⃣ Start server
// =======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
