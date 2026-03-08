import {
  listCategoriesAdminService,
  createCategoryAdminService,
  updateCategoryAdminService,
  deleteCategoryAdminService,
} from "../services/categoryApiService.js";

export const listCategoriesAdmin = async (req, res) => {
  try {
    const categories = await listCategoriesAdminService();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCategoryAdmin = async (req, res) => {
  try {
    const { categoryName, isActive } = req.body;
    if (!categoryName) return res.status(400).json({ message: "Thiếu categoryName" });
    const category = await createCategoryAdminService({ categoryName, isActive });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCategoryAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await updateCategoryAdminService(id, req.body);
    if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCategoryAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await deleteCategoryAdminService(id);
    if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục" });
    res.json({ message: "Đã xóa", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

