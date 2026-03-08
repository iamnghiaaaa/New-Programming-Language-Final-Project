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
    // Snapshot để chống thay đổi tên/giá theo thời gian
    menuItemName: { type: String, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    // unit price tại thời điểm gọi món
    price: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["PENDING", "COOKING", "READY", "SERVED", "CANCELLED"],
      default: "PENDING",
    },
    note: { type: String, trim: true },
  },
  { timestamps: true }
);

// Virtual tính tổng tiền
orderItemSchema.virtual("totalAmount").get(function () {
  return this.quantity * this.price;
});

orderItemSchema.index({ order: 1, createdAt: -1 });
orderItemSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("OrderItem", orderItemSchema);