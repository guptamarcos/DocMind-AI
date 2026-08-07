import { Star, MessageCircle, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import formatDate from "../../utils/formatDate.js";


function StarredChats({ starChats }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Starred Chats
        </h2>

        <button onClick={()=> toast.info("This feature is coming soon")} className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-gray-700 cursor-pointer">
          Sort by
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {starChats?.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
          <MessageCircle className="mx-auto h-10 w-10 text-gray-300" />

          <p className="mt-3 text-gray-500">
            No starred chats found.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {starChats?.map((chat, index) => (
            <div
              key={chat._id}
              onClick={() => navigate(`/docmind-ai/chats/${chat._id}`)}
              className={`flex cursor-pointer items-center justify-between px-4 py-4 transition hover:bg-gray-50 ${index !== starChats.length - 1
                  ? "border-b border-gray-100"
                  : ""
                }`}
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-violet-50 p-2.5">
                  <MessageCircle className="h-4 w-4 text-violet-600" />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                    {chat.title}
                  </h3>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Created {formatDate(chat.createdAt)}
                  </p>
                </div>
              </div>

              <Star className="h-4 w-4 fill-amber-400 text-amber-400 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </>
  )
};

export default StarredChats;