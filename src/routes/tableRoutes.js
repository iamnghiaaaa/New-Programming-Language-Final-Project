import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import {
  createTable,
  listTables,
  updateTableStatus,
  updateTable,
  deleteTable,
} from "../controllers/tableController.js";

const router = express.Router();

// Quản lý bàn (Quản lý)
router.get("/", protectStaff, authorize("Quản lý"), listTables);
router.post("/", protectStaff, authorize("Quản lý"), createTable);
router.patch("/:id/status", protectStaff, authorize("Quản lý"), updateTableStatus);
router.patch("/:id", protectStaff, authorize("Quản lý"), updateTable);
router.delete("/:id", protectStaff, authorize("Quản lý"), deleteTable);

export default router;

