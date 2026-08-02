import { useState } from "react";
import {
  Search,
  Bell,
  Star,
  FileText,
  MessageCircle,
  LayoutGrid,
  List,
  MoreVertical,
  ChevronDown,
} from "lucide-react";

const tabs = [
  { label: "PDFs", icon: FileText },
  { label: "Chats", icon: MessageCircle },
];

const pdfAccents = {
  red: { bg: "bg-red-50", icon: "bg-red-500" },
  orange: { bg: "bg-orange-50", icon: "bg-orange-500" },
  green: { bg: "bg-emerald-50", icon: "bg-emerald-500" },
  purple: { bg: "bg-violet-50", icon: "bg-violet-500" },
  blue: { bg: "bg-sky-50", icon: "bg-sky-500" },
  pink: { bg: "bg-pink-50", icon: "bg-pink-500" },
};

const starredPdfs = [
  {
    name: "React Handbook.pdf",
    size: "12.4 MB",
    pages: 45,
    uploaded: "Uploaded 2 days ago",
    accent: "red",
  },
  {
    name: "System Design.pdf",
    size: "8.7 MB",
    pages: 28,
    uploaded: "Uploaded 1 day ago",
    accent: "orange",
  },
  {
    name: "MongoDB Guide.pdf",
    size: "15.6 MB",
    pages: 40,
    uploaded: "Uploaded 2 days ago",
    accent: "green",
  },
  {
    name: "AI Notes.pdf",
    size: "9.3 MB",
    pages: 35,
    uploaded: "Uploaded 2 days ago",
    accent: "purple",
  },
  {
    name: "Data Structures.pdf",
    size: "7.1 MB",
    pages: 30,
    uploaded: "Uploaded 3 days ago",
    accent: "blue",
  },
  {
    name: "Machine Learning.pdf",
    size: "13.2 MB",
    pages: 50,
    uploaded: "Uploaded 5 days ago",
    accent: "pink",
  },
];

const starredChats = [
  {
    title: "How does React reconciliation work?",
    source: "From React Handbook.pdf",
    time: "2h ago",
  },
  {
    title: "Explain MongoDB indexing in detail",
    source: "From MongoDB Guide.pdf",
    time: "1 day ago",
  },
  {
    title: "What is the difference between SQL and NoSQL?",
    source: "From System Design.pdf",
    time: "2 days ago",
  },
  {
    title: "How does a neural network learn?",
    source: "From Machine Learning.pdf",
    time: "4 days ago",
  },
  {
    title: "What is the time complexity of binary search?",
    source: "From Data Structures.pdf",
    time: "5 days ago",
  },
];

export default function StarredPage() {
  const [activeTab, setActiveTab] = useState("PDFs");
  const [view, setView] = useState("grid");

  return (
    <div className="flex-1 bg-gray-50 min-h-screen overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-gray-900">Starred</h1>

            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Your saved important PDFs and conversations
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 mb-8">
          <div className="flex gap-8">
            {tabs.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`flex items-center gap-2 pb-3 border-b-2 transition
              ${
                activeTab === label
                  ? "border-violet-600 text-violet-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {activeTab === "PDFs" && (
            <div className="flex items-center gap-3 pb-3">
              <button className="flex items-center gap-1 text-sm text-gray-500">
                Sort by
                <ChevronDown className="w-4 h-4" />
              </button>

              <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setView("grid")}
                  className={`w-9 h-9 flex items-center justify-center ${
                    view === "grid"
                      ? "bg-violet-50 text-violet-600"
                      : "text-gray-400"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setView("list")}
                  className={`w-9 h-9 border-l flex items-center justify-center ${
                    view === "list"
                      ? "bg-violet-50 text-violet-600"
                      : "text-gray-400"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* PDFs */}
        {activeTab === "PDFs" && (
          <>
            <h2 className="text-lg font-semibold text-gray-900 mb-5">
              Starred PDFs
            </h2>

            <div
              className={
                view === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "flex flex-col gap-3"
              }
            >
              {/* PDF Cards */}
            </div>
          </>
        )}

        {/* Chats */}
        {activeTab === "Chats" && (
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-gray-900">
                Starred Chats
              </h2>

              <button className="flex items-center gap-1 text-sm text-gray-500">
                Sort by
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white divide-y">
              {/* Chat List */}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
