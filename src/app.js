import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import tableRoutes from "./routes/tableRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";
import kitchenRoutes from "./routes/kitchenRoutes.js";
import cashierRoutes from "./routes/cashierRoutes.js";
import categoryApiRoutes from "./routes/categoryApiRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import pageRoutes from "./routes/pageRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/__health", (req, res) => {
  res.json({ ok: true, service: "qr-order-demo" });
});

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
// Dòng này bắt buộc phải có để đọc dữ liệu từ Form HTML (Giao diện) gửi lên
app.use(express.urlencoded({ extended: true }));

// Kết nối đường dẫn
app.use("/api/auth", authRoutes);
app.use("/api/tables", tableRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/kitchen", kitchenRoutes);
app.use("/api/cashier", cashierRoutes);
app.use("/api/categories", categoryApiRoutes);
app.use("/api/admin", adminRoutes);
app.use("/", pageRoutes);

export default app;