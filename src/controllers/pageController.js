export const renderLanding = (req, res) => {
  res.render("pages/landing", { title: "Đăng nhập" });
};

export const renderHome = (req, res) => {
  res.render("pages/home", { title: "Trang chủ" });
};

export const redirectToLogin = (req, res) => {
  res.redirect("/");
};

export const renderCustomerHome = (req, res) => {
  res.render("pages/customer-home", { title: "Trang khách" });
};

export const renderRegister = (req, res) => {
  res.render("pages/register", { title: "Đăng ký tài khoản khách" });
};

export const renderAccount = (req, res) => {
  res.render("pages/account", { title: "Thông tin tài khoản" });
};

export const renderCustomerQr = (req, res) => {
  const { qrToken } = req.params;
  res.render("pages/customer-qr", { title: "Gọi món tại bàn", qrToken });
};

export const renderKitchen = (req, res) => {
  res.render("pages/kitchen", { title: "Màn hình Nhà bếp" });
};

export const renderCashier = (req, res) => {
  res.render("pages/cashier", { title: "Màn hình Thu ngân" });
};

export const renderAdmin = (req, res) => {
  res.render("pages/admin", { title: "Quản trị Demo" });
};

