import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    email: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);