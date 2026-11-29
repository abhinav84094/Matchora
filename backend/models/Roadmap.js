import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    targetRole: {
      type: String,
      required: true,
      trim: true,
    },

    summary: {
      type: String,
      default: "",
    },

    // AI-generated roadmap structure
    roadmapData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    // IDs of completed roadmap tasks/items
    completedItems: {
      type: [String],
      default: [],
    },

    // IDs of completed learning resources, scoped to their roadmap task
    completedLearningResources: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Roadmap = mongoose.model("Roadmap", roadmapSchema);

export default Roadmap;