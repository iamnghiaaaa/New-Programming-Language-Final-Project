import {
  createPaymentService,
  updatePaymentStatusService,
} from "../services/paymentService.js";

export const createPayment = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { amount, method } = req.body;
    if (typeof amount !== "number" || !method) {
      return res.status(400).json({ message: "Thiếu amount/method hoặc amount sai kiểu" });
    }

    const { payment, message } = await createPaymentService({
      orderId,
      amount,
      method,
      receivedBy: req.user?._id,
    });

    if (message) return res.status(404).json({ message });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, providerRef } = req.body;
    if (!status) return res.status(400).json({ message: "Thiếu status" });

    const payment = await updatePaymentStatusService(id, { status, providerRef });
    if (!payment) return res.status(404).json({ message: "Không tìm thấy payment" });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

