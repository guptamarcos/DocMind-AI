import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Paperclip, Send } from "lucide-react";
import { toast } from "react-toastify";

import { GetAllMessages, CreateChat } from "../api/ChatApi.js";

function ConversationPage() {
  const { chatId } = useParams();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);

  async function getChatMessages() {
    try {
      const res = await GetAllMessages(chatId);
      setMessages(res?.data?.data || []);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to retrieve messages."
      );
    }
  }

  useEffect(() => {
    getChatMessages();
  }, [chatId]);

  async function handleSend() {
    if (!message.trim()) return;

    try {
      setSending(true);

      const res = await CreateChat({
        chatId,
        message,
        
      });

      setMessages((prev) => [
        ...prev,
        {
          _id: Date.now(),
          query: message,
          answer: res.data.data.answer,
        },
      ]);

      setMessage("");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to send message."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-y-auto px-6 py-8 pb-48">
        <div className="mx-auto max-w-4xl space-y-6">

          {messages.map((msg) => (
            <div key={msg._id} className="space-y-3">

              {/* User Message */}
              <div className="flex justify-end">
                <div className="max-w-2xl rounded-2xl bg-violet-600 px-5 py-3 text-sm text-white">
                  {msg.query}
                </div>
              </div>

              {/* AI Message */}
              {msg.answer && (
                <div className="flex justify-start">
                  <div className="max-w-2xl rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm leading-relaxed text-gray-700">
                    {msg.answer}
                  </div>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>

      <div className="sticky bottom-0 z-50 bg-gray-50/95 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-4xl px-6 pb-6 pt-3">
          <div className="rounded-3xl border border-gray-200 bg-white px-4 py-3 shadow-lg">

            <textarea
              rows={2}
              placeholder="Ask anything about your PDF..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={sending}
              className="w-full resize-none outline-none text-sm placeholder:text-gray-400"
            />

            <div className="mt-3 flex items-center justify-between">

              <label className="flex items-center gap-2 rounded-lg px-3 py-2 opacity-50">
                <Paperclip className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  Upload PDF
                </span>
                <input
                  type="file"
                  className="hidden"
                  disabled
                />
              </label>

              <button
                onClick={handleSend}
                disabled={sending}
                className="flex cursor-pointer items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-violet-400"
              >
                <Send className="h-4 w-4" />
                {sending ? "Sending..." : "Send"}
              </button>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ConversationPage;