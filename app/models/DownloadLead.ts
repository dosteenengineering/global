import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDownloadLead extends Document {
  name: string;
  companyName?: string;
  email: string;
  contactNumber: string;
  fileUrl: string;
  fileName: string;
  createdAt: Date;
  approved: boolean;

  // Single-use, expiring download link
  downloadToken: string | null;
  downloadTokenExpiresAt: Date | null;
  downloadTokenUsed: boolean;
}

const DownloadLeadSchema = new Schema<IDownloadLead>(
  {
    name: { type: String, required: true, trim: true },
    // Asked for in the download form; empty on requests made before it was added.
    companyName: { type: String, trim: true, default: "" },
    email: { type: String, required: true, trim: true, lowercase: true },
    contactNumber: { type: String, required: true, trim: true },
    fileUrl: { type: String, required: true },
    fileName: { type: String, required: true },
    approved: { type: Boolean, default: false },

    downloadToken: { type: String, default: null, index: true },
    downloadTokenExpiresAt: { type: Date, default: null },
    downloadTokenUsed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const DownloadLead: Model<IDownloadLead> =
  mongoose.models.DownloadLead ||
  mongoose.model<IDownloadLead>("DownloadLead", DownloadLeadSchema);

export default DownloadLead;