import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    rawText: { type: String, required: true },
    name: { type: String, default: "" },
    email: { type: String, default: "", lowercase: true, trim: true, index: true },
    skills: { type: [String], default: [] },
    links: { type: [String], default: [] },
    availability: { type: String, default: "" },
    summary: { type: String, default: "" },
    requirementMatches: [
      {
        _id: false,
        requirement: { type: String, required: true, trim: true },
        met: { type: Boolean, default: false },
        quote: { type: String, default: "" },
      },
    ],
    matchPercentage: { type: Number, default: 0, min: 0, max: 100 },
    isDuplicate: { type: Boolean, default: false },
    aiFailed: { type: Boolean, default: false },
    aiNotice: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Pending", "Take forward", "Ask first", "Hold"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);