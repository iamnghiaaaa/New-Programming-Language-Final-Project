import express from "express";
import {
  renderLanding,
  renderHome,
  redirectToLogin,
  renderCustomerHome,
  renderRegister,
  renderAccount,
  renderCustomerQr,
  renderKitchen,
  renderCashier,
  renderAdmin,
} from "../controllers/pageController.js";

const router = express.Router();

router.get("/", renderLanding);
router.get("/home", renderHome);
router.get("/login", redirectToLogin);
router.get("/staff/login", redirectToLogin);
router.get("/customer", renderCustomerHome);
router.get("/register", renderRegister);
router.get("/account", renderAccount);

// Customer (QR)
router.get("/qr/:qrToken", renderCustomerQr);

// Staff demo screens (client-side calls /api/* with JWT in localStorage)
router.get("/kitchen", renderKitchen);
router.get("/cashier", renderCashier);
router.get("/admin", renderAdmin);

export default router;

