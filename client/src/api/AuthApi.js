import axiosInstance from "./axiosInstance.js";

export async function GetUser() {
  return await axiosInstance.get("/v1/auth/me");
}

export async function AuthRegister(data) {
  return await axiosInstance.post("/v1/auth/register", { ...data });
}

export async function AuthLogin(data) {
  return await axiosInstance.post("/v1/auth/login", { ...data });
}

export async function AuthLogout() {
  return await axiosInstance.post("/v1/auth/logout");
}
