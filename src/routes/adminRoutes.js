import express from "express";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { getAdminStats, listUsers, updateUser, deleteUser, listCustomers, createCustomer, updateCustomer, deleteCustomer, getAdminOrders, updateAdminOrder } from "../controllers/adminController.js";

const router = express.Router();

router.get("/stats", protectStaff, authorize("Quản lý"), getAdminStats);
router.get("/users", protectStaff, authorize("Quản lý"), listUsers);
router.patch("/users/:id", protectStaff, authorize("Quản lý"), updateUser);
router.delete("/users/:id", protectStaff, authorize("Quản lý"), deleteUser);
router.get("/customers", protectStaff, authorize("Quản lý"), listCustomers);
router.post("/customers", protectStaff, authorize("Quản lý"), createCustomer);
router.patch("/customers/:id", protectStaff, authorize("Quản lý"), updateCustomer);
router.delete("/customers/:id", protectStaff, authorize("Quản lý"), deleteCustomer);
router.get("/orders", protectStaff, authorize("Quản lý"), getAdminOrders);
router.patch("/orders/:id", protectStaff, authorize("Quản lý"), updateAdminOrder);

export default router;
