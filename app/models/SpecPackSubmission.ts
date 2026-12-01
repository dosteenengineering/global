import mongoose from "mongoose";

// A "Send me the spec pack" request from the Flood Barrier Selector on the Resources page.
const specPackSubmissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    companyName: { type: String, required: true },
    email: { type: String, required: true },
    recommended: { type: String },
    alsoConsider: { type: String },
    // The visitor's answers, in step order, e.g. { question: "Opening", answer: "Garage entry (...)" }
    answers: [{ question: String, answer: String, _id: false }],
    source: { type: String, default: "Flood Barrier Selector" },
  },
  { timestamps: true },
);

export default mongoose.models.SpecPackSubmission ||
  mongoose.model("SpecPackSubmission", specPackSubmissionSchema);
