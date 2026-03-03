import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    tableNumber: { type: String, required: true },
    qrCodeUrl: { type: String },
    status: {
      type: String,
      enum: ["Bàn trống", "Bàn đặt trước", "Bàn có khách"],
      default: "Bàn trống",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Table", tableSchema);