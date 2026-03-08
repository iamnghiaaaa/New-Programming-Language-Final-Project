import {
  listActiveCategoriesService,
  listMenuItemsService,
  createMenuItemService,
  updateMenuItemService,
  deleteMenuItemService,
} from "../services/menuService.js";

export const listCategories = async (req, res) => {
  try {
    const categories = await listActiveCategoriesService();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listMenuItems = async (req, res) => {
  try {
    const { categoryId, isAvailable } = req.query;
    const items = await listMenuItemsService({
      categoryId,
      isAvailable:
        typeof isAvailable === "string" ? isAvailable === "true" : undefined,
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, imageUrl, category, isAvailable, sortOrder } =
      req.body;
    if (!name || typeof price !== "number" || !category) {
      return res
        .status(400)
        .json({ message: "Thiếu name/price/category hoặc price không đúng kiểu" });
    }
    const item = await createMenuItemService({
      name,
      description,
      price,
      imageUrl,
      category,
      isAvailable,
      sortOrder,
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await updateMenuItemService(id, req.body);
    if (!item) return res.status(404).json({ message: "Không tìm thấy món" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await deleteMenuItemService(id);
    if (!item) return res.status(404).json({ message: "Không tìm thấy món" });
    res.json({ message: "Đã xóa", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

