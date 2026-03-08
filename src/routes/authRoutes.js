import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { protectStaff } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import {
  register,
  login,
  customerRegister,
  customerLogin,
  getMe,
  updateMe,
  updatePassword,
} from "../controllers/authController.js";

const router = express.Router();

// Nhân viên: chỉ Quản lý tạo tài khoản staff → lưu vào bảng User (users)
router.post("/register", protectStaff, authorize("Quản lý"), register);
router.post("/staff/register", protectStaff, authorize("Quản lý"), register);
router.post("/login", login);

// Khách: đăng ký công khai → lưu vào bảng Customer (customers)
router.post("/customer/register", customerRegister);
router.post("/customer/login", customerLogin);

// Thông tin & cập nhật tài khoản (staff hoặc customer đều dùng chung token)
router.get("/me", protect, getMe);
router.patch("/me", protect, updateMe);
router.patch("/me/password", protect, updatePassword);

export default router;