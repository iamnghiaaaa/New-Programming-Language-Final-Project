import Category from "../models/Category.js";

// Lấy tất cả danh mục
export const getAllCategoriesService = async () => {
  return await Category.find().sort({ createdAt: -1 }); // Lấy mới nhất lên đầu
};

// Tạo danh mục mới
export const createCategoryService = async (data) => {
  return await Category.create(data);
};