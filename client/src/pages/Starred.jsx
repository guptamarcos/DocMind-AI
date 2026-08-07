import { useState, useEffect } from "react";
import { Star, FileText, MessageCircle} from "lucide-react";
import { toast } from "react-toastify";

import { GetStarredChat } from "../api/ChatApi.js";
import { GetStarredPdf } from "../api/PdfApi.js";
import StarredPdf from "../components/Starred/StarredPdf.jsx";
import StarredChats from "../components/Starred/StarredChats.jsx";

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


export default function StarredPage() {
  const [activeTab, setActiveTab] = useState("PDFs");

  const [starPdfs, setStarPdfs] = useState([]);
  const [starChats, setStarChats] = useState([]);

  async function getStarredPdfs() {
    try {
      const res = await GetStarredPdf();
      setStarPdfs(res?.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  async function getStarredChats() {
    try {
      const res = await GetStarredChat();
      setStarChats(res?.data?.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getStarredPdfs();
    getStarredChats();
  }, []);

  return (
    <div className="min-h-screen flex-1 overflow-y-auto bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-8">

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

        {activeTab === "PDFs" && (
          <StarredPdf starPdfs={starPdfs}/>
        )}

        {activeTab === "Chats" && (
          <StarredChats starChats={starChats} />
        )}
      </div>
    </div>
  );
}