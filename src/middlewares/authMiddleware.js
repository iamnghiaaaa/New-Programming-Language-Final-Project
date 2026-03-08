import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Customer from "../models/Customer.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Không có quyền truy cập" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.type === "customer") {
      req.user = await Customer.findById(decoded.id).select("-password");
      req.userType = "customer";
    } else {
      req.user = await User.findById(decoded.id);
      req.userType = "staff";
    }
    if (!req.user) return res.status(401).json({ message: "Người dùng không tồn tại" });
    next();
  } catch (error) {
    res.status(401).json({ message: "Token không hợp lệ" });
  }
};

/** Chỉ cho phép staff (User), dùng cho route nhân viên/quản lý/bếp */
export const protectStaff = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Không có quyền truy cập" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.type !== "staff") {
      return res.status(403).json({ message: "Chỉ tài khoản nhân viên mới truy cập được" });
    }
    req.user = await User.findById(decoded.id);
    req.userType = "staff";
    if (!req.user) return res.status(401).json({ message: "Người dùng không tồn tại" });
    next();
  } catch (error) {
    res.status(401).json({ message: "Token không hợp lệ" });
  }
};