import {
  FileText,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Star,
  Cloud,
} from "lucide-react";

const items = [
  {
    icon: FileText,
    title: "Multiple PDFs",
    desc: "Upload and organize multiple PDF documents in one place.",
  },
  {
    icon: MessageSquare,
    title: "Instant Answers",
    desc: "Ask questions naturally and receive AI-powered answers instantly.",
  },
  {
    icon: Sparkles,
    title: "Smart Summaries",
    desc: "Generate concise summaries to understand documents faster.",
  },
  {
    icon: CheckCircle2,
    title: "Citation Support",
    desc: "Every answer includes references from your uploaded PDFs.",
  },
  {
    icon: Star,
    title: "Bookmark Chats",
    desc: "Save important conversations for quick access later.",
  },
  {
    icon: Cloud,
    title: "Cloud Sync",
    desc: "Access your documents and conversations from anywhere.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-violet-50/40 border-y border-violet-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
            Features
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            Everything You Need to Learn Smarter
          </h2>

          <p className="mt-3 text-slate-500">
            Powerful AI features designed to help you understand documents
            faster, stay organized, and find information effortlessly.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-violet-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
                <feature.icon className="h-6 w-6 text-violet-600" />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;