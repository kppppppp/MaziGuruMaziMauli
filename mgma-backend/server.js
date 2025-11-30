const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const adminRoutes = require("./routes/adminRoutes");
const cattleRoutes = require("./routes/cattleRoutes");
const adoptionRoutes = require("./routes/adoptionRoutes");

const app = express();   // ⭐ CREATE APP FIRST

// ⭐ FIXED CORS OPTIONS
const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// ⭐ APPLY CORS BEFORE ROUTES
app.use(cors(corsOptions));

// BODY PARSER
app.use(express.json());

// STATIC FILES
app.use("/uploads", express.static("uploads"));

// ROUTES
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/cattle", cattleRoutes);
app.use("/api/adoptions", adoptionRoutes);

// MONGO CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo Connected"))
  .catch((err) => console.log("DB Error:", err));

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
