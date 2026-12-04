
const express = require("express");
const router = express.Router();

// Import user controller functions
const {
    registerUser,
    loginUser
} = require("../controllers/userController");

// User Registration Route
router.post("/register", registerUser);

// User Login Route
router.post("/login", loginUser);

// Export router
module.exports = router;
