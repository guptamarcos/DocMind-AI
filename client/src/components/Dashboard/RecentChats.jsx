import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { GetRecentChats } from "../../api/ChatApi";

function RecentChats() {
  const [recentChats, setRecentChats] = useState([]);
  const navigate = useNavigate();

  async function getRecentChats() {
    try {
      const res = await GetRecentChats();
      setRecentChats(res?.data?.data);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getRecentChats();
  }, [])

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100">
      <h2 className="mb-3 text-sm font-semibold text-slate-800">
        Recent Chats
      </h2>
      <div className="flex flex-col divide-y divide-slate-100">
        {recentChats.map((chat) => (
          <div
            key={chat._id}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0 cursor-pointer"
            onClick={() => navigate(`/docmind-ai/chats/${chat._id}`)}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-500">
                <MessageCircle size={14} />
              </span>
              <div>
                <p className="text-sm font-medium text-slate-800">
                  {chat.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {chat?.source || "not found"}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs text-slate-400">
              {new Date(chat.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
};

export default RecentChats;