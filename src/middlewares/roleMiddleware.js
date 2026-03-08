export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) { // Kiểm tra role của user có nằm trong danh sách cho phép [cite: 330]
      return res.status(403).json({ message: "Bạn không có quyền thực hiện hành động này" });
    }
    next();
  };
};