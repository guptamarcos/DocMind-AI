import axios from "axios";
import path from "path";
import { PDFParse } from "pdf-parse";
import fs from "fs/promises";

import Pdf from "../models/pdf.schema.js";
import ExpressError from "../utils/ExpressError.js";
import { formatFileSize } from "../utils/formatFileSize.js";

async function getUserPdfs(user) {
  const pdfs = await Pdf.find({ userId: user._id }).sort({
    starred: -1,
    createdAt: -1,
  });

  return {
    success: true,
    data: pdfs,
  };
}

async function uploadPdf(file, user) {
  const pdfPath = path.resolve(file.path);
  const buffer = await fs.readFile(pdfPath);
  const parser = new PDFParse({
    data: buffer,
  });

  const info = await parser.getInfo();
  
  const pdf = await Pdf.create({
    userId: user._id,
    pages: info.total,
    url: pdfPath,
    storedName: file.filename,
    originalName: file.originalname,
    size: {
      bytes: file.size,
      formatted: formatFileSize(file.size),
    },
    mimeType: file.mimetype,
    status: "processing",
  });

  await parser.destroy();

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

async function toggleStarred(pdfId) {
  if (!pdfId) {
    throw new ExpressError(400, "Invalid pdf Id");
  }

  const currPdf = await Pdf.findById(pdfId);

  if (!currPdf) {
    throw new ExpressError(404, "Pdf not found");
  }

  currPdf.starred = !currPdf.starred;
  currPdf.save();

  return {
    success: true,
    message: "Pdf updated successfully",
  };
}

async function getStarredPdf(userId) {
  const starredPdfs = await Pdf.find({ userId,starred: true }).sort({ createdAt: -1 });
  return {
    success: true,
    data: starredPdfs,
  };
}

async function recentPdfs(userId){
  const pdfs = await Pdf.find({userId }).sort({createdAt:-1}).limit(4);

  return {
    success: true,
    data: pdfs
  }
}


export { uploadPdf, getUserPdfs, toggleStarred, getStarredPdf,recentPdfs };
