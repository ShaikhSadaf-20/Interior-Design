
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const LoginHistory = require("../models/loginHistory");

// ==========================
// USER REGISTRATION
// ==========================

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check empty fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: "Registration successful!",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed :" + error.message
        });
    }
};


// ==========================
// USER LOGIN
// ==========================

const loginUser = async (req, res) => {
    console.log("Login Function Called");
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        // Find user
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });
        console.log("USER FOUND:", !!user);
        console.log("USER ROLE:", user ? user.role : "No user found");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Check password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Get user role
        const userRole = user.role || "user";

        console.log("ADMIN LOGIN ROLE:", user.role);
        console.log("USER ROLE VALUE:", userRole);
        // Generate JWT token with role
        const token = jwt.sign(
            {
                userId: user._id,
                role: userRole
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        // Save successful login history
        await LoginHistory.create({
            userId: user._id,
            name: user.name,
            email: user.email,
            loginTime: new Date(),
            status: "Success"
        });

        // Send response
        res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

// Export functions
module.exports = {
    registerUser,
    loginUser
};
