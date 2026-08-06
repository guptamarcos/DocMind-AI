import mongoose from "mongoose";

const pdfSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pages: {
      type: Number,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    storedName: {
      type: String,
      trim: true,
      required: true,
    },
    originalName: {
      type: String,
      trim: true,
      required: true,
    },
    size: {
      bytes: {
        type: Number,
        required: true,
      },
      formatted: {
        type: String,
        required: true,
      },
    },
    mimeType: {
      type: String,
      trim: true,
      required: true,
    },
    status: {
      type: String,
      enum: ["uploading", "processing", "ready", "failed"],
      default: "uploading",
    },
    starred: {
      type: Boolean,
      default: false,
    },
  },

  { timestamps: true },
);

const Pdf = mongoose.model("Pdf", pdfSchema);
export default Pdf;
