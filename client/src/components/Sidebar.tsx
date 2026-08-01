import { Home, FileText, MessageCircle, History, Star, Users, User, Settings, Sparkles, Crown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const nav = [
    { label: "Home", icon: Home, active: true },
    { label: "My PDFs", icon: FileText },
    { label: "Chat", icon: MessageCircle },
    { label: "History", icon: History },
    { label: "Starred", icon: Star },
    { label: "Shared with me", icon: Users },
  ];

  const settings = [
    { label: "Profile", icon: User },
    { label: "Settings", icon: Settings },
  ];

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-4 py-5 md:flex">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
          <Sparkles size={16} strokeWidth={2.5} />
        </div>
        <span className="text-[15px] font-semibold text-slate-900">
          DocMind AI
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        {nav.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              active
                ? "bg-violet-50 font-medium text-violet-700"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
            }`}
          >
            <Icon size={17} strokeWidth={active ? 2.4 : 2} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        <p className="px-3 text-[11px] font-semibold tracking-wide text-slate-400">
          SETTINGS
        </p>
        <nav className="mt-2 flex flex-col gap-1">
          {settings.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700"
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Plan card */}
      <div className="mt-auto rounded-xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs text-slate-400">Plan</p>
        <p className="mb-2 text-sm font-semibold text-slate-800">Free Plan</p>
        <p className="mb-1.5 text-xs text-slate-500">2.4 GB of 5 GB used</p>
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[48%] rounded-full bg-gradient-to-red from-violet-600 to-indigo-500" />
        </div>
        <button className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-red from-violet-600 to-indigo-600 py-2 text-xs font-semibold text-white shadow-sm shadow-violet-200 transition-opacity hover:opacity-90">
          <Crown size={13} />
          Upgrade to Pro
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;