import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
    },
    fullName: {
      type: String,
      required: [true, "Please provide full name"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    experience: {
      type: String,
      default: "",
    },
    age: {
      type: Number,
      required: [true, "Please provide age"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    package: {
      type: String,
      enum: ["none", "basic", "standard", "premium"],
      default: "none",
    },
    packageStatus: {
      type: String,
      enum: ["active", "seized"],
      default: "active",
    },
    cardDetails: {
      cardNumber: { type: String, default: "" },
      cardExpiry: { type: String, default: "" },
      cardCvc: { type: String, default: "" },
      cardName: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

// Prevent compiling model multiple times
export default mongoose.models.User || mongoose.model("User", UserSchema);
