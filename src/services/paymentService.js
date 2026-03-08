import Payment from "../models/Payment.js";
import Order from "../models/Order.js";

async function refreshOrderPaymentStatus(orderId) {
  const payments = await Payment.find({
    order: orderId,
    status: "SUCCEEDED",
  }).select("amount");

  const paid = payments.reduce((sum, p) => sum + p.amount, 0);
  const order = await Order.findById(orderId).select("total paymentStatus");
  if (!order) return null;

  if (paid <= 0) order.paymentStatus = "UNPAID";
  else if (paid < order.total) order.paymentStatus = "PARTIALLY_PAID";
  else order.paymentStatus = "PAID";

  await order.save();
  return order.paymentStatus;
}

export async function createPaymentService({ orderId, amount, method, receivedBy }) {
  const order = await Order.findById(orderId);
  if (!order) return { payment: null, message: "Không tìm thấy đơn" };

  const payment = await Payment.create({
    order: orderId,
    amount,
    method,
    status: "PENDING",
    receivedBy,
  });
  return { payment, message: null };
}

export async function updatePaymentStatusService(paymentId, { status, providerRef }) {
  const payment = await Payment.findById(paymentId);
  if (!payment) return null;

  payment.status = status;
  if (typeof providerRef === "string") payment.providerRef = providerRef;
  if (status === "SUCCEEDED" && !payment.paidAt) payment.paidAt = new Date();
  await payment.save();

  await refreshOrderPaymentStatus(payment.order);
  return payment;
}

