import Category from "../models/Category.js";

export async function listCategoriesAdminService() {
  return await Category.find().sort({ categoryName: 1 });
}

export async function createCategoryAdminService({ categoryName, isActive }) {
  return await Category.create({ categoryName, isActive });
}

export async function updateCategoryAdminService(id, data) {
  return await Category.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteCategoryAdminService(id) {
  return await Category.findByIdAndDelete(id);
}

