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
      enum: ["Chưa thanh toán", "Thanh toán thành công"],
      default: "Chưa thanh toán",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);