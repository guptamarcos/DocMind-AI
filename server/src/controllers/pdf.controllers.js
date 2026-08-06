import * as pdfServices from "../services/pdf.services.js";

export async function uploadPdf(req, res) {
  const { file, user } = req;
  const result = await pdfServices.uploadPdf(file, user);

  return res.status(201).json(result);
}

export async function getUserPdfs(req, res) {
  const user = req.user;
  const result = await pdfServices.getUserPdfs(user);

  return res.status(200).json(result);
}

export async function toggleStarred(req, res) {
  const { pdfId } = req.params;
  const result = await pdfServices.toggleStarred(pdfId);
  return res.status(200).json(result);
}

export async function getStarredPdf(req, res) {
  const userId = req.user._id;

  const result = await pdfServices.getStarredPdf(userId);

  return res.status(200).json(result);
}

export async function recentPdfs(req, res) {
  const userId = req.user._id;

  const result = await pdfServices.recentPdfs(userId);

  return res.status(200).json(result);
}

