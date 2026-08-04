import * as pdfServices from "../services/pdf.services.js";

export async function uploadPdf(req, res) {
  const { file, user} = req;
  const result = await pdfServices.uploadPdf({ file,user});

  return res.status(201).json(result);
}
