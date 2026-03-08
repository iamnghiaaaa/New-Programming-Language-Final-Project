import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { getOrderDetails, closeOrder, kitchenUpdateOrderItemStatus } from "../controllers/orderController.js";

const router = express.Router();

// Staff view order
router.get("/:id", protectStaff, authorize("Nhân viên", "Quản lý", "Nhà bếp"), getOrderDetails);

// Close order (thu ngân/QL)
router.post("/:id/close", protectStaff, authorize("Nhân viên", "Quản lý"), closeOrder);

// Kitchen update order-item status
router.patch(
  "/kitchen/order-items/:orderItemId/status",
  protectStaff,
  authorize("Nhà bếp", "Quản lý"),
  kitchenUpdateOrderItemStatus
);

export default router;

