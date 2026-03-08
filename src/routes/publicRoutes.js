import express from "express";
import { getTableByToken } from "../controllers/tableController.js";
import { listMenuItems } from "../controllers/menuController.js";
import {
  openOrderByTableToken,
  addItemToOrder,
  updateOrderItem,
  cancelOrderItem,
  getOrderDetails,
} from "../controllers/orderController.js";

const router = express.Router();

// QR token -> table
router.get("/tables/:qrToken", getTableByToken);

// QR token -> open/get active order
router.post("/tables/:qrToken/orders/open", openOrderByTableToken);

// Public menu (filter by categoryId/isAvailable)
router.get("/menu/items", listMenuItems);

// Public order operations (dựa trên orderId)
router.get("/orders/:id", getOrderDetails);
router.post("/orders/:orderId/items", addItemToOrder);
router.patch("/order-items/:orderItemId", updateOrderItem);
router.delete("/order-items/:orderItemId", cancelOrderItem);

export default router;

