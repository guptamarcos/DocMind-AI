import { CheckCircle2 } from "lucide-react";

function DashboardPreview() {
  const bullets = [
    "Clean & intuitive dashboard",
    "Real-time AI chat with citations",
    "Organize with folders & tags",
    "Secure cloud storage",
  ];
  const stats = [
    { label: "PDFs Uploaded", value: "12" },
    { label: "Chats Started", value: "24" },
    { label: "Questions Asked", value: "120" },
    { label: "Storage Used", value: "2.4 GB" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-xs font-medium text-violet-600 mb-2">See DocMind in action</p>
        <h2 className="text-3xl font-bold text-slate-900">
          Everything you need,
          <br />
          all in one place
        </h2>
        <p className="mt-4 text-slate-600 max-w-md">
          Upload, chat, organize and manage your documents in a beautiful and
          intuitive workspace.
        </p>
        <ul className="mt-6 space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0" />
              {b}
            </li>
          ))}
        </ul>
        <button className="mt-7 bg-violet-600 text-white font-medium rounded-xl px-6 py-3 hover:bg-violet-700 transition-colors">
          Explore Dashboard
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-6">
        <p className="font-semibold text-slate-900">Hello, Gauri 👋</p>
        <p className="text-sm text-slate-500">What do you want to learn today?</p>
        <div className="grid grid-cols-2 gap-3 mt-5">
          {stats.map((s) => (
            <div key={s.label} className="bg-violet-50 rounded-xl p-3">
              <p className="text-lg font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DashboardPreview;