import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    amount: { type: Number, required: true },
    method: {
      type: String,
      enum: ["Tiền mặt", "Quẹt thẻ", "Chuyển tiền qua QR"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCEEDED", "FAILED", "CANCELLED"],
      default: "PENDING",
    },
    paidAt: { type: Date },
    providerRef: { type: String, trim: true },
    receivedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

paymentSchema.index({ order: 1, createdAt: -1 });
paymentSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Payment", paymentSchema);