// BƯỚC 1: Nạp file .env ĐẦU TIÊN
import dotenv from "dotenv";
dotenv.config(); 

// BƯỚC 2: Import các thành phần khác SAU KHI đã nạp xong .env
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

// BƯỚC 3: Gọi hàm kết nối Database
// Lúc này process.env.MONGO_URI đã có dữ liệu từ file .env
connectDB();

// BƯỚC 4: Khởi động Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});