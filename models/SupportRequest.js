import mongoose from "mongoose";

const supportSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    role: String,
    message: String,
  },
  { timestamps: true }
);

export default mongoose.model("SupportRequest", supportSchema);
