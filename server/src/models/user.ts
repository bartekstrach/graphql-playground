import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
