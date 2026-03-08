import { getAllCategoriesService, createCategoryService } from "../services/categoryService.js";

// Render trang quản lý danh mục
export const renderCategoryPage = async (req, res) => {
  try {
    const categories = await getAllCategoriesService();
    // Gửi dữ liệu 'categories' sang file EJS để hiển thị
    res.render("categories", { title: "Quản lý Danh Mục", categories });
  } catch (error) {
    res.status(500).send("Lỗi server");
  }
};

// Xử lý khi người dùng bấm nút "Thêm" trên giao diện
export const addCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    if (categoryName) {
      await createCategoryService({ categoryName });
    }
    // Thêm xong thì load lại trang để thấy dữ liệu mới
    res.redirect("/categories");
  } catch (error) {
    res.status(500).send("Lỗi khi thêm danh mục");
  }
};