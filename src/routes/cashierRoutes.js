import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { listActiveOrders } from "../controllers/cashierController.js";

const router = express.Router();

router.get("/orders", protectStaff, authorize("Nhân viên", "Quản lý"), listActiveOrders);

export default router;

