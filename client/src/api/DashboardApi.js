import axiosInstance from "./axiosInstance.js";

export async function GetDashboardInfo(){
  return await axiosInstance.get("/v1/dashboard")
}