import Pdf from "../models/pdf.schema.js";
import Chat from "../models/chat.schema.js";
import ChatMessage from "../models/chatMessage.schema.js";

import { formatFileSize } from "../utils/formatFileSize.js";

export async function getDashboardInfo(userId) {
  const [totalPdf, totalChats, chatsId, storage] = await Promise.all([
    Pdf.countDocuments({ userId }),
    Chat.countDocuments({ userId }),
    Chat.find({ userId: userId }).select("id"),
    Pdf.aggregate([
      {
        $match: {
          userId,
        },
      },
      {
        $group: {
          _id: null,
          totalBytes: {
            $sum: "$size.bytes",
          },
        },
      },
    ]),
  ]);

  const countChatMessage = await ChatMessage.countDocuments({
    chatId: { $in: chatsId },
  });
   
  
  const totalStorageUsed = storage.length > 0 ? formatFileSize(Number(storage[0]?.totalBytes)): 0;

  return {
    success: true,
    data: {
      totalPdf,
      totalChats,
      countChatMessage,
      totalStorageUsed,
    },
  };
}
