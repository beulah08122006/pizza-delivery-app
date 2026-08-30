require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes");
const paymentRoutes = require("./paymentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Fixed CORS — allows both ports
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://beulah-pizza-delivery.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);

// MongoDB connection and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error ❌", err);
  });