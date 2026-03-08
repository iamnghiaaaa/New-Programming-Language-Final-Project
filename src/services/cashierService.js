import Order from "../models/Order.js";

export async function listActiveOrdersService({ status, paymentStatus } = {}) {
  const filter = {};
  if (status) filter.status = status;
  else filter.status = { $in: ["OPEN", "CONFIRMED", "IN_PROGRESS", "SERVED"] };
  if (paymentStatus) filter.paymentStatus = paymentStatus;

  return await Order.find(filter)
    .populate("table", "tableNumber")
    .sort({ createdAt: -1 });
}

