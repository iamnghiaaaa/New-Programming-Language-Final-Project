import { getAdminStatsService, listUsersService, updateUserService, deleteUserService, listCustomersService, createCustomerService, updateCustomerService, deleteCustomerService } from "../services/adminService.js";
import Order from "../models/Order.js";

export const getAdminStats = async (req, res) => {
  try {
    const stats = await getAdminStatsService();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listUsers = async (req, res) => {
  try {
    const users = await listUsersService();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, role, isActive } = req.body;
    const user = await updateUserService(id, { fullName, role, isActive });
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user._id.toString() === id) {
      return res.status(400).json({ message: "Không thể xóa chính tài khoản của bạn" });
    }
    const user = await deleteUserService(id);
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
    res.json({ message: "Đã xóa tài khoản", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listCustomers = async (req, res) => {
  try {
    const customers = await listCustomersService();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCustomer = async (req, res) => {
  try {
    const { username, password, fullName, phoneNumber, email } = req.body;
    const customer = await createCustomerService({ username, password, fullName, phoneNumber, email });
    res.status(201).json(customer);
  } catch (error) {
    const status = error.message.includes("Thiếu") || error.message.includes("đã tồn tại") ? 400 : 500;
    res.status(status).json({ message: error.message });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phoneNumber, email, password } = req.body;
    const customer = await updateCustomerService(id, { fullName, phoneNumber, email, password });
    if (!customer) return res.status(404).json({ message: "Không tìm thấy tài khoản khách" });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await deleteCustomerService(id);
    if (!customer) return res.status(404).json({ message: "Không tìm thấy tài khoản khách" });
    res.json({ message: "Đã xóa tài khoản khách", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("table", "tableNumber")
      .sort({ createdAt: -1 })
      .lean();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAdminOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Thiếu status" });
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
