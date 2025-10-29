import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
import weatherRoutes from "./routes/weatherRoutes.js"

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err))

// Routes
app.use("/api", weatherRoutes)

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "AeroDash Weather API is running!" })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
