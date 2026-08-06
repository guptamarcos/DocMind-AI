import { useState, useEffect } from "react";
import { Star, FileText, MessageCircle, ChevronDown} from "lucide-react";
import { toast } from "react-toastify";

import { GetStarredChat } from "../api/ChatApi.js";
import { GetStarredPdf } from "../api/PdfApi.js";

const tabs = [
  {
    label: "PDFs",
    icon: FileText,
  },
  {
    label: "Chats",
    icon: MessageCircle,
  },
];

function formatDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StarredPage() {
  const [activeTab, setActiveTab] = useState("PDFs");

  const [starPdf, setStarPdf] = useState([]);
  const [starChat, setStarChat] = useState([]);

  async function getStarredPdf() {
    try {
      const res = await GetStarredPdf();
      setStarPdf(res?.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  async function getStarredChat() {
    try {
      const res = await GetStarredChat();
      setStarChat(res?.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getStarredPdf();
    getStarredChat();
  }, []);

  return (
    <div className="min-h-screen flex-1 overflow-y-auto bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-8">

        {/* Header */}

        <div className="mb-8">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-gray-900">
              Starred
            </h1>

            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Your saved important PDFs and conversations
          </p>
        </div>

        {/* Tabs */}

        <div className="mb-8 border-b border-gray-200">
          <div className="flex gap-8">
            {tabs.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`cursor-pointer flex items-center gap-2 border-b-2 pb-3 transition ${activeTab === label
                    ? "border-violet-600 text-violet-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ========================= PDFs ========================= */}

        {activeTab === "PDFs" && (
          <>
            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-lg font-semibold text-gray-900">
                Starred PDFs
              </h2>

              <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
                Sort by
                <ChevronDown className="h-4 w-4" />
              </button>

            </div>

            {starPdf.length === 0 ? (

              <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">

                <FileText className="mx-auto h-10 w-10 text-gray-300" />

                <p className="mt-3 text-gray-500">
                  No starred PDFs found.
                </p>

              </div>

            ) : (

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                {starPdf.map((pdf) => (
                  <div
                    key={pdf._id}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">

                      <div className="flex gap-3">

                        <div className="rounded-lg bg-red-50 p-3">
                          <FileText className="h-6 w-6 text-red-500" />
                        </div>

                        <div>

                          <h3 className="line-clamp-1 font-medium text-gray-900">
                            {pdf.originalName}
                          </h3>

                          <p className="mt-1 text-xs text-gray-500">
                            {pdf.pages} Pages • {pdf.size.formatted}
                          </p>

                        </div>

                      </div>

                      <Star className="h-5 w-5 fill-amber-400 text-amber-400" />

                    </div>

                    <div className="mt-6 flex items-center justify-between">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${pdf.status === "ready"
                            ? "bg-green-100 text-green-700"
                            : pdf.status === "processing"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {pdf.status}
                      </span>

                      <span className="text-xs text-gray-500">
                        {formatDate(pdf.createdAt)}
                      </span>

                    </div>
                  </div>
                ))}

              </div>

            )}
          </>
        )}

        {/* ========================= Chats ========================= */}

        {activeTab === "Chats" && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Starred Chats
              </h2>

              <button className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-gray-700">
                Sort by
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {starChat.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
                <MessageCircle className="mx-auto h-10 w-10 text-gray-300" />

                <p className="mt-3 text-gray-500">
                  No starred chats found.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                {starChat.map((chat, index) => (
                  <div
                    key={chat._id}
                    className={`flex cursor-pointer items-center justify-between px-6 py-5 transition hover:bg-gray-50 ${index !== starChat.length - 1
                        ? "border-b border-gray-100"
                        : ""
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg bg-violet-50 p-3">
                        <MessageCircle className="h-5 w-5 text-violet-600" />
                      </div>

                      <div>
                        <h3 className="font-medium text-gray-900">
                          {chat.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Created {formatDate(chat.createdAt)}
                        </p>
                      </div>
                    </div>

                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}