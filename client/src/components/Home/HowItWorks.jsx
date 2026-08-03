import { Upload, Bot, MessageSquare, CheckCircle2, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload PDF",
    desc: "Upload one or multiple PDF documents securely from your device.",
  },
  {
    icon: Bot,
    title: "AI Processing",
    desc: "DocMind indexes, understands and prepares your documents for retrieval.",
  },
  {
    icon: MessageSquare,
    title: "Ask Anything",
    desc: "Ask questions naturally just like chatting with an AI assistant.",
  },
  {
    icon: CheckCircle2,
    title: "Accurate Answers",
    desc: "Receive context-aware responses with citations from your documents.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 border-y border-violet-100">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
            <Sparkles className="w-4 h-4" />
            Simple 4-Step Workflow
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-slate-900">
            How <span className="text-violet-600">DocMind AI</span> Works
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-500">
            Upload your documents, let AI process them, ask questions, and get
            accurate answers within seconds.
          </p>
        </div>

       
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
              <div key={index} className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl cursor-pointer">
                
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                    {index + 1}
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 transition group-hover:bg-violet-600">
                    <step.icon className="h-6 w-6 text-violet-600 group-hover:text-white" />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.desc}
                </p>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
