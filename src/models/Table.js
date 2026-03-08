import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    tableNumber: { type: String, required: true, trim: true, unique: true },
    // Mã/token dùng để tạo URL QR (lưu token để dễ đổi domain/format)
    qrToken: { type: String, trim: true, unique: true, sparse: true },
    // Có thể lưu sẵn URL nếu bạn muốn, nhưng nên xem là dữ liệu "derive"
    qrCodeUrl: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Bàn trống", "Bàn đặt trước", "Bàn có khách"],
      default: "Bàn trống",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Table", tableSchema);