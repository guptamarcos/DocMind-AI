import axiosInstance from "./axiosInstance.js";

export async function UploadPdf (formData){
  return await axiosInstance.post("/v1/pdfs/upload", formData);
}