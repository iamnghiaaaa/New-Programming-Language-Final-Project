import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    status: {
      type: String,
      enum: ["Chờ xác nhận món", "Đã xác nhận món", "Kết thúc"],
      default: "Chờ xác nhận món",
    },
    endedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);