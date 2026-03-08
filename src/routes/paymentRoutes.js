import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { createPayment, updatePaymentStatus } from "../controllers/paymentController.js";

const router = express.Router();

// Create payment for an order (thu ngân/QL)
router.post(
  "/orders/:orderId",
  protectStaff,
  authorize("Nhân viên", "Quản lý"),
  createPayment
);

// Update payment status (thu ngân/QL)
router.patch(
  "/:id/status",
  protectStaff,
  authorize("Nhân viên", "Quản lý"),
  updatePaymentStatus
);

export default router;

