import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { GetRecentChats } from "../../api/ChatApi.js";
import formatDate from "../../utils/formatDate";

function RecentChats() {
  const [recentChats, setRecentChats] = useState(null);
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
      <div className="space-y-4">
        {recentChats?.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-10">
            <MessageCircle className="h-10 w-10 text-slate-300" />

            <h3 className="mt-3 text-sm font-medium text-slate-700">
              No chats yet
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Start a conversation with one of your PDFs.
            </p>
          </div>
        ) : (
          recentChats?.map((chat) => (
            <div
              key={chat._id}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0 cursor-pointer"
              onClick={() => navigate(`/docmind-ai/chats/${chat._id}`)}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-violet-50 p-2">
                  <MessageCircle className="h-5 w-5 text-violet-600" />
                </div>

                <div>
                  <h3 className="font-medium text-slate-800">
                    {chat.title}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {chat?.pdfId?.originalName || "Not found"}
                  </p>
                </div>
              </div>

              <span className="text-[11px] text-slate-400">
                {formatDate(chat.createdAt)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
};

export default RecentChats;