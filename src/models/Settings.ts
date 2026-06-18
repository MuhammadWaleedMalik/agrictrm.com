import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema(
  {
    contactEmail: {
      type: String,
      default: "info@agrictrm.com",
    },
    contactPhone: {
      type: String,
      default: "+31 20 123 4567",
    },
    contactAddress: {
      type: String,
      default: "Keizersgracht 421, 1016 EK Amsterdam, The Netherlands",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
