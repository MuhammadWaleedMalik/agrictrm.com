import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema(
  {
    contactEmail: {
      type: String,
      default: "contact@agrictrm.invalid",
    },
    contactPhone: {
      type: String,
      default: "12345678",
    },
    contactAddress: {
      type: String,
      default: "Keizersgracht 421, 1016 EK Amsterdam, The Netherlands",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
