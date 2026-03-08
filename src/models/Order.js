import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, trim: true, unique: true, sparse: true },
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },
    status: {
      type: String,
      enum: ["OPEN", "CONFIRMED", "IN_PROGRESS", "SERVED", "CLOSED", "CANCELLED"],
      default: "OPEN",
    },
    paymentStatus: {
      type: String,
      enum: ["UNPAID", "PARTIALLY_PAID", "PAID", "REFUNDED"],
      default: "UNPAID",
    },
    peopleCount: { type: Number, min: 1 },
    note: { type: String, trim: true },
    subtotal: { type: Number, min: 0, default: 0 },
    discount: { type: Number, min: 0, default: 0 },
    total: { type: Number, min: 0, default: 0 },
    endedAt: { type: Date },
  },
  { timestamps: true }
);

orderSchema.index({ table: 1, status: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Order", orderSchema);