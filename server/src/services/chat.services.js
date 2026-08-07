import axios from "axios";

import Chat from "../models/chat.schema.js";
import Pdf from "../models/pdf.schema.js";
import ChatMessage from "../models/chatMessage.schema.js";
import ExpressError from "../utils/ExpressError.js";

async function createChat(user, body) {
  const { chatId, pdfId, message } = body;

  let currentChatId = chatId;
  let currentPdfId = pdfId;

  if (!currentChatId) {
    if (!currentPdfId) {
      throw new ExpressError(400, "PDF id is required.");
    }

    const chat = await Chat.create({
      title: message.length > 50 ? message.slice(0, 50) + "..." : message,
      userId: user._id,
      pdfId: currentPdfId,
    });

    currentChatId = chat._id;
  } else {
    const chat = await Chat.findOne({
      _id: currentChatId,
      userId: user._id,
    });

    if (!chat) {
      throw new ExpressError(404, "Chat not found.");
    }

    currentPdfId = chat.pdfId;
  }

  const chatMessage = await ChatMessage.create({
    chatId: currentChatId,
    query: message,
  });

  // MAKING THE LLM API CALL

  const response = await axios.post(
    `${process.env.AI_SERVICE_URL}/api/v1/chat`,
    {
      pdfId: currentPdfId,
      question: message,
    },
    {
      timeout: 60000,
    },
  );

  chatMessage.answer = response?.data?.data?.answer;
  await chatMessage.save();

  return {
    success: true,
    message: "Chat created successfully.",
    data: {
      chatId: currentChatId,
      answer: chatMessage.answer,
    },
  };
}

async function getChatMessages(chatId, user) {
  const messages = await ChatMessage.find({ chatId }).sort({ createdAt: 1 });
  const currPdfId = await Chat.find({ _id: chatId }).select("pdfId");
  const chatPdf = await Pdf.find({ _id: currPdfId[0].pdfId });

  return {
    success: true,
    data: {
      chatPdf: chatPdf[0],
      messages,
    },
  };
}

async function getChats(userId) {
  const chats = await Chat.find({ userId }).populate("pdfId","originalName").sort({
    starred: -1,
    createdAt: -1,
  });

  return {
    success: true,
    data: chats,
  };
}

async function toggleStar(chatId) {
  if (!chatId) {
    throw new ExpressError(400, "Invalid chat Id");
  }

  const currChat = await Chat.findById(chatId);

  if (!currChat) {
    throw new ExpressError(404, "Chat not found");
  }

  currChat.starred = !currChat.starred;
  currChat.save();

  return {
    success: true,
    message: "Chat updated successfully",
  };
}

async function getStarredChat(userId) {
  const starredChats = await Chat.find({ userId , starred: true }).sort({
    createdAt: -1,
  });
  return {
    success: true,
    data: starredChats,
  };
}

async function recentChats(userId) {
  const chats = await Chat.find({userId}).populate("pdfId", "originalName").sort({ createdAt: -1 }).limit(3);

  return {
    success: true,
    data: chats,
  };
}

export {
  createChat,
  getChatMessages,
  getChats,
  toggleStar,
  getStarredChat,
  recentChats,
};
