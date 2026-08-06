import axiosInstance from "./axiosInstance.js";

export async function GetUserPdfs() {
  return await axiosInstance.get("/v1/pdfs");
}

export async function UploadPdf(formData) {
  return await axiosInstance.post("/v1/pdfs/upload", formData);
}

export async function ToggleStar(pdfId) {
  return await axiosInstance.patch(`/v1/pdfs/${pdfId}/star`);
}

export async function GetStarredPdf() {
  return await axiosInstance.get("/v1/pdfs/star");
}

export async function GetRecentPdfs (){
  return await axiosInstance.get("/v1/pdfs/recent");
}

