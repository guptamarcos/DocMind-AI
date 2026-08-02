import { useState } from "react";
import { Search, MessageSquare, Star } from "lucide-react";

const tabs = ["All", "Chats", "Documents"];

const conversations = [
  {
    title: "How does React reconciliation work?",
    usage: "Used 2 PDFs",
    time: "Today, 10:30 AM",
    starred: true,
  },
  {
    title: "Explain MongoDB indexing in detail",
    usage: "Used 1 PDF",
    time: "Yesterday, 4:20 PM",
    starred: false,
  },
  {
    title: "What is the difference between SQL and NoSQL?",
    usage: "Used 3 PDFs",
    time: "Yesterday, 11:55 AM",
    starred: false,
  },
  {
    title: "System design for e-commerce platform",
    usage: "Used 2 PDFs",
    time: "10 May, 2024",
    starred: false,
  },
  {
    title: "What is useEffect in React?",
    usage: "Used 1 PDF",
    time: "9 May, 2024",
    starred: false,
  },
];

export default function History() {
  const [activeTab, setActiveTab] = useState("All");
  const [starred, setStarred] = useState(
    () => new Set(conversations.filter((c) => c.starred).map((c) => c.title)),
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const totalPages = 10;

  const toggleStar = (title) => {
    setStarred((prev) => {
      const next = new Set(prev);
      next.has(title) ? next.delete(title) : next.add(title);
      return next;
    });
  };

  const pageNumbers = [1, 2, 3, "…", totalPages];

  return (
    <div className="w-full px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">History</h1>
          <p className="text-sm text-gray-500">Your past conversations</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history..."
            className="pl-9 pr-4 py-2 w-56 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-gray-100 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
              activeTab === tab
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-50">
        {conversations.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-violet-50 text-violet-500 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {item.title}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{item.usage}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs text-gray-400 whitespace-nowrap">
                {item.time}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStar(item.title);
                }}
                aria-label={
                  starred.has(item.title) ? "Unstar" : "Star conversation"
                }
              >
                <Star
                  className={`w-4 h-4 transition ${
                    starred.has(item.title)
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300 hover:text-gray-400"
                  }`}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-1.5 mt-6 pb-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
          aria-label="Previous page"
        >
          ‹
        </button>

        {pageNumbers.map((n, i) =>
          n === "…" ? (
            <span
              key={`ellipsis-${i}`}
              className="w-8 h-8 flex items-center justify-center text-sm text-gray-400"
            >
              …
            </span>
          ) : (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition ${
                page === n
                  ? "bg-violet-600 text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {n}
            </button>
          ),
        )}

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
}
