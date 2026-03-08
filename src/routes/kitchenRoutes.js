import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { listKitchenItems } from "../controllers/kitchenController.js";

const router = express.Router();

router.get("/items", protectStaff, authorize("Nhà bếp", "Quản lý"), listKitchenItems);

export default router;

