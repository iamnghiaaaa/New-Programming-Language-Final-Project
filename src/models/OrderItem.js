import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MenuItem",
      required: true,
    },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Chưa làm", "Đang nấu", "Hoàn thành"],
      default: "Chưa làm",
    },
    note: { type: String },
  },
  { timestamps: true }
);

// Virtual tính tổng tiền
orderItemSchema.virtual("totalAmount").get(function () {
  return this.quantity * this.price;
});

export default mongoose.model("OrderItem", orderItemSchema);