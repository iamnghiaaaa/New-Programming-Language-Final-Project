import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import {
  listCategories,
  listMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";

const router = express.Router();

// Public-ish (có thể dùng cho app khách)
router.get("/categories", listCategories);
router.get("/items", listMenuItems);

// Admin (Quản lý)
router.post("/items", protectStaff, authorize("Quản lý"), createMenuItem);
router.patch("/items/:id", protectStaff, authorize("Quản lý"), updateMenuItem);
router.delete("/items/:id", protectStaff, authorize("Quản lý"), deleteMenuItem);

export default router;

