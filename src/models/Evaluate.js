import mongoose from "mongoose";

const evaluateSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    rating: { type: Number, min: 1, max: 5 },
    evaluateMessage: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Evaluate", evaluateSchema);