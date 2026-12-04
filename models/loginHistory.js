const mongoose = require("mongoose");

const loginHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    loginTime: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      default: "Success"
    }
  }
);

module.exports = mongoose.model(
  "LoginHistory",
  loginHistorySchema
);