import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Customer from "../models/Customer.js";
import Table from "../models/Table.js";
import Category from "../models/Category.js";
import MenuItem from "../models/MenuItem.js";
import Order from "../models/Order.js";

/** Thống kê tổng quan cho dashboard admin */
export async function getAdminStatsService() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const [
    totalUsers,
    newUsersToday,
    totalTables,
    totalCategories,
    totalMenuItems,
    ordersToday,
    ordersThisWeek,
    ordersPending,
    ordersClosedToday,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ createdAt: { $gte: startOfToday } }),
    Table.countDocuments(),
    Category.countDocuments(),
    MenuItem.countDocuments(),
    Order.countDocuments({ createdAt: { $gte: startOfToday } }),
    Order.countDocuments({ createdAt: { $gte: startOfWeek } }),
    Order.countDocuments({ status: { $in: ["OPEN", "CONFIRMED", "IN_PROGRESS"] } }),
    Order.countDocuments({ status: "CLOSED", endedAt: { $gte: startOfToday } }),
  ]);

  return {
    users: { total: totalUsers, newToday: newUsersToday },
    tables: { total: totalTables },
    categories: { total: totalCategories },
    menuItems: { total: totalMenuItems },
    orders: {
      today: ordersToday,
      thisWeek: ordersThisWeek,
      pending: ordersPending,
      closedToday: ordersClosedToday,
    },
  };
}

/** Danh sách tài khoản nhân viên (không trả password) */
export async function listUsersService() {
  return await User.find()
    .select("-password")
    .sort({ createdAt: -1 })
    .lean();
}

/** Cập nhật thông tin nhân viên */
export async function updateUserService(userId, data) {
  // data có thể là { fullName, role, isActive, v.v. }
  return await User.findByIdAndUpdate(userId, data, { new: true }).select("-password");
}

/** Xóa tài khoản nhân viên (không xóa chính mình) */
export async function deleteUserService(userId) {
  return await User.findByIdAndDelete(userId);
}

/** Danh sách tài khoản khách (Admin xem) */
export async function listCustomersService() {
  return await Customer.find()
    .select("-password")
    .sort({ createdAt: -1 })
    .lean();
}

/** Tạo tài khoản khách (Admin) */
export async function createCustomerService({ username, password, fullName, phoneNumber, email }) {
  const norm = (username || "").trim().toLowerCase();
  if (!norm || !password) throw new Error("Thiếu username hoặc password");
  const existing = await Customer.findOne({ username: norm });
  if (existing) throw new Error("Username đã tồn tại");
  const hashedPassword = await bcrypt.hash(password, 12);
  const created = await Customer.create({
    username: norm,
    password: hashedPassword,
    fullName: fullName || "",
    phoneNumber: phoneNumber || "",
    email: (email || "").trim().toLowerCase() || undefined,
  });
  return await Customer.findById(created._id).select("-password").lean();
}

/** Cập nhật tài khoản khách (Admin). password chỉ cập nhật nếu có gửi lên và không rỗng. */
export async function updateCustomerService(customerId, { fullName, phoneNumber, email, password }) {
  const update = {};
  if (fullName !== undefined) update.fullName = fullName;
  if (phoneNumber !== undefined) update.phoneNumber = phoneNumber;
  if (email !== undefined) update.email = (email || "").trim().toLowerCase() || "";
  if (password && String(password).trim()) {
    update.password = await bcrypt.hash(String(password).trim(), 12);
  }
  const customer = await Customer.findByIdAndUpdate(customerId, update, { new: true }).select("-password").lean();
  return customer;
}

/** Xóa tài khoản khách (Admin) */
export async function deleteCustomerService(customerId) {
  return await Customer.findByIdAndDelete(customerId);
}
