import { useState } from "react";
import {
  MessageCircle,
  Plus,
  List,
  FileText,
  HelpCircle,
  ListChecks,
  Sparkles,
} from "lucide-react";


const suggestions = [
  { label: "Summarize this PDF", icon: FileText },
  { label: "Explain a concept", icon: HelpCircle },
  { label: "Compare key points", icon: ListChecks },
];

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState("How does React reconcili...");

  return (
    <main className="h-screen flex-1 flex flex-col items-center justify-center px-6 overflow-y-auto">
      <div className="max-w-md w-full flex flex-col items-center text-center">
        {/* Illustration */}
        <div className="relative w-40 h-32 mb-8">
          <Sparkles className="absolute -top-1 left-4 w-4 h-4 text-violet-300" />
          <Sparkles className="absolute top-3 right-2 w-5 h-5 text-violet-300" />
          <Sparkles className="absolute top-14 right-0 w-3 h-3 text-violet-200" />

          <div className="absolute left-3 top-4 w-28 h-24 bg-violet-200 rounded-2xl rounded-bl-sm" />
          <div className="absolute right-0 bottom-0 w-24 h-20 bg-white border border-violet-100 rounded-2xl rounded-br-sm shadow-sm flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Start a conversation
        </h1>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Select a chat from the list or start a new conversation to get answers
          from your PDFs.
        </p>

        <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-700 hover:to-indigo-700 transition mb-8">
          <MessageCircle className="w-4 h-4" />
          New Chat
        </button>

        <div className="w-full flex items-center gap-3 mb-6">
          <span className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 whitespace-nowrap">
            Try asking something like
          </span>
          <span className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-3">
          {suggestions.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-600 hover:border-violet-300 hover:text-violet-600 transition"
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
