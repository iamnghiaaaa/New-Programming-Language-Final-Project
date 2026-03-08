import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";

export async function recalcOrderTotals(orderId) {
  const items = await OrderItem.find({
    order: orderId,
    status: { $ne: "CANCELLED" },
  }).select("quantity price");

  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.price, 0);

  const order = await Order.findById(orderId).select("discount");
  if (!order) return null;

  const discount = typeof order.discount === "number" ? order.discount : 0;
  const total = Math.max(0, subtotal - discount);

  order.subtotal = subtotal;
  order.total = total;
  await order.save();

  return { subtotal, discount, total };
}

