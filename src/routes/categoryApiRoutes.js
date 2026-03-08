import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import {
  listCategoriesAdmin,
  createCategoryAdmin,
  updateCategoryAdmin,
  deleteCategoryAdmin,
} from "../controllers/categoryApiController.js";

const router = express.Router();

router.get("/", protectStaff, authorize("Quản lý"), listCategoriesAdmin);
router.post("/", protectStaff, authorize("Quản lý"), createCategoryAdmin);
router.patch("/:id", protectStaff, authorize("Quản lý"), updateCategoryAdmin);
router.delete("/:id", protectStaff, authorize("Quản lý"), deleteCategoryAdmin);

export default router;

