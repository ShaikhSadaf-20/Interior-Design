const Feedback = require("../models/feedback");

// SAVE FEEDBACK
exports.submitFeedback = async (req, res) => {
  try {
    let { name, email, room, rating, message, submittedBy } = req.body;

    // FIX 1: If User page has no name/email/room, use defaults
    // so it does not give 400 error
    if (submittedBy !== 'User' && submittedBy !== 'Guest') {
      submittedBy = 'Guest';
    } name = name || submittedBy;
    email = email || 'no-email@gmail.com';
    room = room || 'Not Mentioned';

    if (!rating || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill rating and message."
      });
    }

    const newFeedback = await Feedback.create({
      name,
      email,
      room,
      rating,
      message,
      submittedBy
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully!",
      feedback: newFeedback
    });

  } catch (error) {
    console.error("FEEDBACK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Could not save feedback."
    });
  }
};

// GET ALL FEEDBACK (for admin)
exports.getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      feedbacks
    });

  } catch (error) {
    console.error("GET FEEDBACK ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Could not retrieve feedback."
    });
  }
};