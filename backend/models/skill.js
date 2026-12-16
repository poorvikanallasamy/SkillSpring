
const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    career: {
      type: String,
      required: true,
    },
    skillName: {
      type: String,
      required: true,
    },
    isLearned: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
