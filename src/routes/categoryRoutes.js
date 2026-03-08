import express from "express";
import { renderCategoryPage, addCategory } from "../controllers/categoryController.js";

const router = express.Router();

// Khi người dùng gõ /categories trên trình duyệt -> Hiện giao diện
router.get("/", renderCategoryPage);

// Khi form trên giao diện được submit (gửi đi) -> Thêm vào database
router.post("/", addCategory);

export default router;