import * as chatServices from "../services/chat.services.js";

export async function createChat(req, res) {
  const { user, body } = req;

  const result = await chatServices.createChat(user, body);

  return res.status(201).json(result);
}

export async function getChatMessages(req, res) {
  const { chatId } = req.params;
  const user = req.user;

  const result = await chatServices.getChatMessages(chatId, user);

  return res.status(200).json(result);
}

export async function getChats(req, res) {
  const userId = req.user._id;

  const result = await chatServices.getChats(userId);

  return res.status(200).json(result);
}

export async function toggleStar(req, res) {
  const { chatId } = req.params;

  const result = await chatServices.toggleStar(chatId);

  return res.status(200).json(result);
}

export async function getStarredChat(req, res) {
  const userId = req.user._id;

  const result = await chatServices.getStarredChat(userId);

  return res.status(200).json(result);
}

export async function recentChats(req, res) {
  const userId = req.user._id;

  const result = await chatServices.recentChats(userId);

  return res.status(200).json(result);
}


