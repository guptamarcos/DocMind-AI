import { Star } from "lucide-react";

function Reviews() {
  const reviews = [
    { quote: "DocMind AI has completely transformed the way I study. I can understand complex topics in minutes!", name: "Ananya Sharma", role: "Computer Science Student" },
    { quote: "As a researcher, this tool saves me hours every day. The summaries and citations are incredibly accurate.", name: "Dr. Rahul Verma", role: "Research Scientist" },
    { quote: "The best AI tool I've used for reading and understanding technical documentation.", name: "Arjun Patel", role: "Software Engineer" },
  ];
  return (
    <section className="bg-violet-50/40 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-12">
          Loved by thousands of users
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex gap-0.5 text-amber-400 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-600">&ldquo;{r.quote}&rdquo;</p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                <p className="text-xs text-slate-500">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;