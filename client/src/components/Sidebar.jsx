import {
  Home, FileText, MessageCircle, History, Star, User, Settings, Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";

const nav = [
  { label: "Dashboard", icon: Home, path: "/docmind-ai/dashboard" },
  { label: "Chat", icon: MessageCircle, path: "/docmind-ai/chats" },
  { label: "My PDFs", icon: FileText, path: "/docmind-ai/documents" },
  { label: "History", icon: History, path: "/docmind-ai/history" },
  { label: "Starred", icon: Star, path: "/docmind-ai/starred" },
];

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-4 py-5 md:flex">
      <div className="h-18 flex items-center justify-center gap-3 mb-8 border-b border-slate-100">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm">
          <Sparkles size={18} strokeWidth={2.5} />
        </div>

        <span className="text-2xl font-semibold text-slate-900">
          DocMind AI
        </span>
      </div>

      <nav className="flex flex-col gap-1.5">
        {nav.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${isActive
                ? "bg-violet-50 font-semibold text-violet-700 shadow-sm"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-100 pt-6">
        <h3 className="px-3 pb-3 text-base font-semibold uppercase tracking-widest text-slate-400">
          Settings
        </h3>

        <nav className="flex flex-col gap-1.5">
          <NavLink
            to={"/docmind-ai/profile"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${isActive
                ? "bg-violet-50 font-semibold text-violet-700 shadow-sm"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`
            }
          >
            <User size={18} />
            <span>Profile</span>
          </NavLink>
          <NavLink
            onClick={() => toast.info("This feature is coming soon")}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200  text-slate-500 hover:bg-slate-50 hover:text-slate-800"
          >
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
