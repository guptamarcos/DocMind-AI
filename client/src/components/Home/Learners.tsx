import { GraduationCap, Microscope, Code2, Briefcase } from "lucide-react";

function Learners() {
  const items = [
    {
      icon: GraduationCap,
      title: "Students",
      desc: "Study smarter and faster with AI-powered insights.",
    },
    {
      icon: Microscope,
      title: "Researchers",
      desc: "Analyze research papers and extract key findings.",
    },
    {
      icon: Code2,
      title: "Developers",
      desc: "Understand documentation and technical guides.",
    },
    {
      icon: Briefcase,
      title: "Professionals",
      desc: "Summarize reports and make informed decisions.",
    },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-12">
        Perfect for every type of learner
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((i) => (
          <div
            key={i.title}
            className="text-center border border-slate-100 rounded-2xl p-6"
          >
            <div className="w-11 h-11 mx-auto rounded-xl bg-violet-50 flex items-center justify-center">
              <i.icon className="w-5 h-5 text-violet-600" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{i.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Learners;
