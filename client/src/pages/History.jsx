import { useState, useEffect } from "react";
import { Search, MessageSquare, Star } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { GetAllChats, ToggleStar } from "../api/ChatApi.js";

export default function History() {
  const [loading, setLoading] = useState(false);
  const [chats, setChats] = useState([]);
  const navigate = useNavigate();

  async function toggleStar(chatId) {
    try {
      await ToggleStar(chatId);
      await getChats();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  async function getChats() {
    try {
      setLoading(true);
      const res = await GetAllChats();
      setChats(res?.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getChats();
  }, []);


  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <ClipLoader />
      </div>
    );
  }

  return (
    <div className="w-full px-6 py-8">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            History
          </h1>
          <p className="text-sm text-gray-500">
            Your past conversations
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search history..."
            className="pl-9 pr-4 py-2 w-56 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-50">
        {chats.length > 0 ? (
          chats.map((chat) => (
            <div
              key={chat._id}
              onClick={()=> navigate(`/docmind-ai/chats/${chat._id}`)}
              className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-violet-50 text-violet-500 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </span>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {chat.title}
                  </p>

                  <p className="text-xs text-gray-400 mt-0.5">
                    Used 1 PDF
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {new Date(chat.createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStar(chat._id);
                  }}
                  className="p-1"
                >
                  <Star
                    className={`w-4 h-4 transition ${
                      chat.starred
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300 hover:text-amber-400"
                    }`}
                  />
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="py-14 flex flex-col items-center">
            <MessageSquare className="w-10 h-10 text-gray-300" />
            <h3 className="mt-3 text-base font-medium text-gray-700">
              No Chats Found
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Try another search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}