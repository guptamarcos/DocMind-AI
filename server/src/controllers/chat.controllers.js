import * as chatServices from "../services/chat.services.js";

export async function createChat(req, res) {
  const { user, body} = req;
  
  const result = await chatServices.createChat(user, body );

  return res.status(201).json(result);
}

export async function getChatMessages(req, res) {
  const { chatId } = req.params;
  const user = req.user;
  
  const result = await chatServices.getChatMessages(chatId,user);

  return res.status(200).json(result);
}
