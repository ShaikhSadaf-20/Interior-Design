const mongoose = require("mongoose");
const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");

const app = express();

dotenv.config();
app.use(cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import User Routes
const userRoutes = require("./routes/userRoutes");

// Connect User Routes
app.use("/api/users", userRoutes);

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

// Connect MongoDB and Start Server
// FIX: Pehle Port kholo, taaki Render ko port mil jaye
// Fir MongoDB connect karo
app.listen(process.env.PORT || 5000, () => {
    console.log("Server started on port 5000");
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB successfully!");
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err);
    });