import axiosInstance from "./axiosInstance.js";

export async function GetUser() {
  return await axiosInstance.get("/v1/users/me");
}

export async function UpdateProfile(data){
  return await axiosInstance.patch("/v1/users/profile", {...data});
}

export async function UpdateProfileImage(formData){
  return await axiosInstance.patch("/v1/users/profile-image", formData);
}