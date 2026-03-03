import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    fullName: { type: String },
    role: {
      type: String,
      enum: ["Nhân viên", "Quản lý", "Nhà bếp"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);