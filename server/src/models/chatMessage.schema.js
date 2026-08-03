import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema(
  {
    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    query: {
      type: String,
      trim: true,
      required: true,
      minLength: [5, "Query must be at least 5 characters"],
      maxLength: [500, "Query cannot exceed 500 characters"],
    },
    answer: {
      type: String,
      trim: true,
      default: "",
    },
    pdfIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pdf",
      },
    ],
  },
  { timestamps: true },
);

const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);

export default ChatMessage;
