import axiosInstance from "./axiosInstance.js";

export async function CreateChat (data){
  return await axiosInstance.post("/v1/chats",{...data});
}

export async function GetAllMessages (chatId){
  return await axiosInstance.get(`/v1/chats/${chatId}/messages`);
}