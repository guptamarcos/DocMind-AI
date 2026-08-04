import axios from "axios";
import path from "path";

import Pdf from "../models/pdf.schema.js";

async function uploadPdf({ file, user }) {
  const pdfPath = path.resolve(file.path);

  const pdf = await Pdf.create({
    userId: user._id,
    url: pdfPath,
    storedName: file.filename,
    originalName: file.originalname,
    size: {
      bytes: file.size,
      formatted: `${(file.size / 1024).toFixed(2)} KB`,
    },
    mimeType: file.mimetype,
    status: "processing",
  });

  await axios.post(
    `${process.env.AI_SERVICE_URL}/api/v1/upload`,
    {
      pdfId: pdf._id,
      pdfPath,
    },
    {
      timeout: 60000,
    },
  );

  pdf.status = "ready";
  await pdf.save();

  return {
    success: true,
    message: "PDF uploaded successfully.",
    data: {
      pdfId: pdf._id,
    },
  };
}

export { uploadPdf };
