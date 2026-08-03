import { CheckCircle2, Sparkles } from "lucide-react";
import DashboardImage from "../../assets/home.jpeg";

function DashboardPreview() {
  const bullets = [
    "Clean & intuitive dashboard",
    "Real-time AI chat with citations",
    "Organize with folders & tags",
    "Secure cloud storage",
  ];

  const stats = [
    { label: "PDFs Uploaded", value: "12+" },
    { label: "Chats Started", value: "24+" },
    { label: "Questions Asked", value: "120+" },
    { label: "Storage Used", value: "2.4 GB" },
  ];

  return (
    <section id="dashboard-preview" className="border-y border-violet-100 bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
            <Sparkles className="w-4 h-4" />
            Dashboard Preview
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
            Everything you need,
            <br />
            <span className="text-violet-600">all in one place.</span>
          </h2>

          <p className="mt-5 max-w-lg text-slate-600 leading-7">
            Upload documents, chat with AI, organize your files, and revisit
            previous conversations from a single, intuitive workspace.
          </p>

          <ul className="mt-7 space-y-4">
            {bullets.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-slate-700"
              >
                <CheckCircle2 className="h-5 w-5 text-violet-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <h3 className="text-xl font-bold text-violet-600">
                  {stat.value}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <button className="mt-8 rounded-xl bg-violet-600 px-6 py-3 font-medium text-white transition hover:bg-violet-700 cursor-pointer">
            Explore Dashboard
          </button>
        </div>

        {/* Right */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
          <img
            src={DashboardImage}
            alt="Dashboard Preview"
            className="w-full rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default DashboardPreview;