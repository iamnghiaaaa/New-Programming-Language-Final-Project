import mongoose from "mongoose";

const evaluateSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,
    },
    rating: { type: Number, min: 1, max: 5, required: true },
    evaluateMessage: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Evaluate", evaluateSchema);