const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllUsers,
  deleteUser
} = require("../controllers/adminController");

// Dashboard
router.get("/dashboard-stats", getDashboardStats);

// Manage Users
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

module.exports = router;