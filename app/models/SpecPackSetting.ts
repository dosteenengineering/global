import mongoose from "mongoose";

// Admin → Settings → Spec Pack WhatsApp. A single document.
const specPackSettingSchema = new mongoose.Schema(
  {
    // Digits only, with country code (e.g. 971501234567). Empty turns WhatsApp off.
    whatsappNumber: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.models.SpecPackSetting ||
  mongoose.model("SpecPackSetting", specPackSettingSchema);
