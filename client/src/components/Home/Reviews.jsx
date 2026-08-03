import { Star, Quote } from "lucide-react";

function Reviews() {
  const reviews = [
    {
      quote:
        "The ability to chat with multiple PDFs has made studying much faster and more organized.",
      name: "Computer Science Student",
    },
    {
      quote:
        "Accurate citations and AI summaries help me quickly find the information I need.",
      name: "Researcher",
    },
    {
      quote:
        "A clean interface with fast responses makes document search much more efficient.",
      name: "Software Developer",
    },
  ];

  return (
    <section id="reviews"  className="bg-violet-50/40 border-y border-violet-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
            Testimonials
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            What Users Love About DocMind AI
          </h2>

          <p className="mt-3 text-slate-500">
            Designed to make reading, researching, and understanding documents
            faster with AI.
          </p>
        </div>

        {/* Reviews */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-violet-200 hover:shadow-md"
            >
              <Quote className="h-8 w-8 text-violet-200" />

              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                "{review.quote}"
              </p>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-900">
                  {review.name}
                </p>

                <p className="text-xs text-slate-500">
                  Verified Beta User
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div>
            <h3 className="text-2xl font-bold text-violet-600">4.9/5</h3>
            <p className="text-sm text-slate-500">Average Rating</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-violet-600">10K+</h3>
            <p className="text-sm text-slate-500">Questions Answered</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-violet-600">99%</h3>
            <p className="text-sm text-slate-500">Positive Feedback</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reviews;