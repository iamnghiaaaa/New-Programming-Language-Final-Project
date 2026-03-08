import Category from "../models/Category.js";
import MenuItem from "../models/MenuItem.js";

export async function listActiveCategoriesService() {
  return await Category.find({ isActive: true }).sort({ categoryName: 1 });
}

export async function listMenuItemsService({ categoryId, isAvailable } = {}) {
  const filter = {};
  if (categoryId) filter.category = categoryId;
  if (typeof isAvailable === "boolean") filter.isAvailable = isAvailable;

  return await MenuItem.find(filter)
    .populate("category", "categoryName")
    .sort({ sortOrder: 1, createdAt: -1 });
}

export async function createMenuItemService(data) {
  return await MenuItem.create(data);
}

export async function updateMenuItemService(id, data) {
  return await MenuItem.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteMenuItemService(id) {
  return await MenuItem.findByIdAndDelete(id);
}

