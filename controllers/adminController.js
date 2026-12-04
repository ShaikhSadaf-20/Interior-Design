const User = require("../models/user");
const Feedback = require("../models/feedback");

// ==========================
// ADMIN DASHBOARD
// ==========================

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user"
    });

    const totalAdmins = await User.countDocuments({
      role: "admin"
    });

    const totalFeedback = await Feedback.countDocuments();

    const recentUsers = await User.find({
      role: "user"
    })
      .select("name email createdAt")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      totalUsers,
      totalAdmins,
      totalFeedback,
      recentUsers
    });

  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to load dashboard data"
    });
  }
};

// ==========================
// GET ALL REGISTERED USERS
// ==========================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users
    });

  } catch (error) {
    console.error("Get Users Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch users"
    });
  }
};

// ==========================
// DELETE USER
// ==========================

const deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({
      _id: req.params.id,
      role: "user"
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error("Delete User Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete user"
    });
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  deleteUser
};