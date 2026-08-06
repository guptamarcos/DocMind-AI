import { useNavigate } from "react-router-dom";
import { MessageCircle, Bookmark, Clock } from "lucide-react";

const quickStart = [
  {
    label: "Starred",
    desc: "Access your bookmarked chats and documents",
    icon: Bookmark,
    path: "/docmind-ai/starred"
  },
  {
    label: "Start New Chat",
    desc: "Select PDFs and start a new conversation",
    icon: MessageCircle,
    path: "/docmind-ai/chats"
  },
  {
    label: "View History",
    desc: "Check your previous conversations",
    icon: Clock,
    path: "/docmind-ai/history"
  },
];


function QuickStart() {
  const navigate = useNavigate();

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100">
      <h2 className="mb-3 text-sm font-semibold text-slate-800">
        Quick Start
      </h2>
      <div className="flex flex-col gap-1">
        {quickStart.map(({ label, desc, icon: Icon, path }) => (
          <button
            key={label}
            onClick={() => navigate(path)}
            className="flex items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-slate-50 cursor-pointer"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <Icon size={15} />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-800">
                {label}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-slate-400">
                {desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuickStart;