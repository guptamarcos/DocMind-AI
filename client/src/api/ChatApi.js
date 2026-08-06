import axiosInstance from "./axiosInstance.js";

export async function CreateChat (data){
  return await axiosInstance.post("/v1/chats",{...data});
}

export async function GetAllMessages (chatId){
  return await axiosInstance.get(`/v1/chats/${chatId}/messages`);
}

export async function GetAllChats (){
  return await axiosInstance.get("/v1/chats");
}

export async function GetStarredChat() {
  return await axiosInstance.get("/v1/chats/star");
}

export async function ToggleStar(chatId) {
  return await axiosInstance.patch(`/v1/chats/${chatId}/star`);
}

export async function GetRecentChats (){
  return await axiosInstance.get("/v1/chats/recent");
}
