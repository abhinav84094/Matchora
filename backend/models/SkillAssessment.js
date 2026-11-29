const mongoose = require("mongoose");

const skillAssessmentItemSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
  },
  { _id: false }
);

const skillAssessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    targetRole: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    skills: {
      type: [skillAssessmentItemSchema],
      required: true,
      validate: {
        validator: (skills) => Array.isArray(skills) && skills.length > 0,
        message: "At least one skill is required.",
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SkillAssessment", skillAssessmentSchema);