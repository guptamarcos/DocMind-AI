import { FileText, MessageCircle, UploadCloud, Clock, MoreVertical, ChevronRight, Sparkles } from "lucide-react";

const stats = [
  {
    label: "PDFs Uploaded",
    value: "12",
    icon: FileText,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    label: "Chats Completed",
    value: "24",
    icon: MessageCircle,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    label: "Questions Asked",
    value: "120",
    icon: Sparkles,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    label: "Storage Used",
    value: "2.4 GB",
    icon: UploadCloud,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
];

const recentPdfs = [
  {
    name: "React Handbook.pdf",
    meta: "12.4 MB • 45 pages",
    uploaded: "Uploaded 2h ago",
    thumbBg: "bg-blue-50",
    thumb: "⚛️",
  },
  {
    name: "System Design.pdf",
    meta: "8.7 MB • 28 pages",
    uploaded: "Uploaded 1 day ago",
    thumbBg: "bg-pink-50",
    thumb: "🧩",
  },
  {
    name: "MongoDB Guide.pdf",
    meta: "15.6 MB • 60 pages",
    uploaded: "Uploaded 2 days ago",
    thumbBg: "bg-emerald-50",
    thumb: "🍃",
  },
  {
    name: "AI Notes.pdf",
    meta: "9.3 MB • 35 pages",
    uploaded: "Uploaded 3 days ago",
    thumbBg: "bg-violet-50",
    thumb: "🤖",
  },
];

const recentChats = [
  {
    question: "How does React reconciliation work?",
    source: "From React Handbook.pdf",
    time: "2h ago",
  },
  {
    question: "Explain MongoDB indexing in detail",
    source: "From MongoDB Guide.pdf",
    time: "1 day ago",
  },
  {
    question: "What is the difference between SQL and NoSQL?",
    source: "From System Design.pdf",
    time: "2 days ago",
  },
];

const quickStart = [
  {
    label: "Upload PDF",
    desc: "Upload your PDF files and start asking questions",
    icon: UploadCloud,
  },
  {
    label: "Start New Chat",
    desc: "Select PDFs and start a new conversation",
    icon: MessageCircle,
  },
  {
    label: "View History",
    desc: "Check your previous conversations",
    icon: Clock,
  },
];

function StatCard({ label, value, icon: Icon, iconBg, iconColor }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
      >
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <div>
        <p className="text-lg font-semibold leading-tight text-slate-900">
          {value}
        </p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function PdfCard({ name, meta, uploaded, thumbBg, thumb }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm shadow-slate-100">
      <div
        className={`mb-3 flex h-24 items-center justify-center rounded-lg text-3xl ${thumbBg}`}
      >
        {thumb}
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-500 text-[8px] font-bold text-white">
            PDF
          </span>
          <div>
            <p className="text-sm font-medium leading-tight text-slate-800">
              {name}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{meta}</p>
          </div>
        </div>
        <button className="text-slate-300 hover:text-slate-500">
          <MoreVertical size={16} />
        </button>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">{uploaded}</p>
    </div>
  );
}

function MainContent() {
  return (
    <main className="flex-1 overflow-y-auto bg-slate-50/60 px-6 py-6">
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
          Hello, Gauri <span className="inline-block">👋</span>
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          What do you want to learn today?
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Recent PDFs */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-800">
            Recent PDFs
          </h2>
          <button className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700">
            View all
            <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {recentPdfs.map((p) => (
            <PdfCard key={p.name} {...p} />
          ))}
        </div>
      </div>

      {/* Recent Chats + Quick Start */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
        {/* Recent Chats */}
        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">
            Recent Chats
          </h2>
          <div className="flex flex-col divide-y divide-slate-100">
            {recentChats.map((c) => (
              <div
                key={c.question}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-500">
                    <MessageCircle size={14} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      {c.question}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {c.source}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {c.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Start */}
        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">
            Quick Start
          </h2>
          <div className="flex flex-col gap-1">
            {quickStart.map(({ label, desc, icon: Icon }) => (
              <button
                key={label}
                className="flex items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-slate-50"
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
      </div>
    </main>
  );
}

export default MainContent;
