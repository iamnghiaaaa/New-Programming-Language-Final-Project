import User from "../models/User.js";
import Customer from "../models/Customer.js";
import bcrypt from "bcryptjs";
import { generateToken, generateCustomerToken } from "../utils/generateToken.js";

// @desc    Đăng ký tài khoản nhân viên (chỉ Quản lý) — LUÔN lưu vào collection User (users), KHÔNG dùng Customer
// @route   POST /api/auth/register hoặc POST /api/auth/staff/register
export const register = async (req, res) => {
  try {
    const { username, password, fullName, role } = req.body;
    if (!username || !password || !role) {
      return res.status(400).json({ message: "Thiếu username, password hoặc role" });
    }

    const norm = username.trim().toLowerCase();
    const existingUser = await User.findOne({ username: norm });
    if (existingUser) {
      return res.status(400).json({ message: "Tên đăng nhập đã tồn tại (trong danh sách nhân viên)" });
    }
    const existingCustomer = await Customer.findOne({ username: norm });
    if (existingCustomer) {
      return res.status(400).json({ message: "Username này đã dùng cho tài khoản khách. Chọn username khác cho nhân viên." });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    // Chỉ dùng User model → lưu vào bảng users (KHÔNG phải customers)
    const user = await User.create({
      username: norm,
      password: hashedPassword,
      fullName: fullName || "",
      role,
    });

    res.status(201).json({
      message: "Đăng ký thành công",
      token: generateToken(user),
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        type: "staff",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Đăng ký tài khoản khách (công khai)
// @route   POST /api/auth/customer/register
export const customerRegister = async (req, res) => {
  try {
    const { username, password, fullName, phoneNumber, email } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Thiếu username hoặc password" });
    }

    const norm = username.trim().toLowerCase();
    const existing = await Customer.findOne({ username: norm });
    if (existing) {
      return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const customer = await Customer.create({
      username: norm,
      password: hashedPassword,
      fullName: fullName || "",
      phoneNumber: phoneNumber || "",
      email: email || "",
    });

    const token = generateCustomerToken(customer);
    const safe = await Customer.findById(customer._id).select("-password");
    res.status(201).json({
      message: "Đăng ký thành công",
      token,
      user: {
        id: safe._id,
        username: safe.username,
        fullName: safe.fullName,
        phoneNumber: safe.phoneNumber,
        email: safe.email,
        type: "customer",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Đăng nhập khách
// @route   POST /api/auth/customer/login
export const customerLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Thiếu username hoặc password" });
    }

    const norm = username.trim().toLowerCase();
    const customer = await Customer.findOne({ username: norm }).select("+password");
    if (!customer) {
      return res.status(404).json({ message: "Người dùng không tồn tại" });
    }
    if (!customer.password) {
      return res.status(400).json({ message: "Tài khoản chưa đặt mật khẩu" });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu không chính xác" });
    }

    const safe = await Customer.findById(customer._id).select("-password");
    res.json({
      message: "Đăng nhập thành công",
      token: generateCustomerToken(customer),
      user: {
        id: safe._id,
        username: safe.username,
        fullName: safe.fullName,
        phoneNumber: safe.phoneNumber,
        email: safe.email,
        type: "customer",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Đăng nhập hệ thống
// @route   POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Tìm user và lấy kèm mật khẩu (vì field password bạn để select: false) [cite: 38, 357]
    const norm = username.trim().toLowerCase();
    const user = await User.findOne({ username: norm }).select("+password"); 
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại" });
    }

    // 2. So sánh mật khẩu nhập vào với mật khẩu đã hash trong DB [cite: 39]
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu không chính xác" });
    }

    // 3. Tạo và trả về JWT Token [cite: 40, 41, 363]
    res.json({
      message: "Đăng nhập thành công",
      token: generateToken(user),
      user: {
        id: user._id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        type: "staff",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Lấy thông tin tài khoản đang đăng nhập (staff hoặc customer)
// @route   GET /api/auth/me
export const getMe = async (req, res) => {
  try {
    if (req.userType === "customer") {
      return res.json({
        type: "customer",
        id: req.user._id,
        username: req.user.username,
        fullName: req.user.fullName,
        phoneNumber: req.user.phoneNumber,
        email: req.user.email,
      });
    }
    res.json({
      type: "staff",
      id: req.user._id,
      username: req.user.username,
      fullName: req.user.fullName,
      role: req.user.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cập nhật thông tin cá nhân (staff)
// @route   PATCH /api/auth/me
export const updateMe = async (req, res) => {
  try {
    if (req.userType === "customer") {
      const { fullName, phoneNumber, email } = req.body;
      const customer = await Customer.findByIdAndUpdate(
        req.user._id,
        { fullName, phoneNumber, email },
        { new: true }
      ).select("-password");
      return res.json(customer);
    }
    const { fullName } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { fullName },
      { new: true }
    ).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Đổi mật khẩu (staff hoặc customer)
// @route   PATCH /api/auth/me/password
export const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "Mật khẩu mới tối thiểu 6 ký tự" });
    }
    if (req.userType === "customer") {
      const customer = await Customer.findById(req.user._id).select("+password");
      if (!customer.password) return res.status(400).json({ message: "Tài khoản chưa có mật khẩu" });
      const match = await bcrypt.compare(currentPassword, customer.password);
      if (!match) return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });
      customer.password = await bcrypt.hash(newPassword, 12);
      await customer.save();
      return res.json({ message: "Đã đổi mật khẩu" });
    }
    const user = await User.findById(req.user._id).select("+password");
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: "Đã đổi mật khẩu" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};