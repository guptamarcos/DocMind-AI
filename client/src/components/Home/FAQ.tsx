import { useState } from "react";
import {ChevronDown} from "lucide-react";

function FAQ() {
  const qs = [
    { q: "How many PDFs can I upload?", a: "Free plan users can upload up to 20 PDFs. Upgrade to Pro for unlimited uploads." },
    { q: "Can I upload scanned PDFs?", a: "Yes, DocMind AI can process scanned PDFs using OCR to extract readable text." },
    { q: "Is my data secure and private?", a: "Absolutely. Your documents are encrypted and never shared with third parties." },
    { q: "Can I share my PDFs with others?", a: "Yes, you can share individual chats and documents with teammates directly from your dashboard." },
    { q: "Does it support different languages?", a: "DocMind AI currently supports over 20 languages for both documents and chat." },
  ];
  const [open, setOpen] = useState(0);

  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
        Frequently asked questions
      </h2>
      <div className="space-y-3">
        {qs.map((item, i) => (
          <div key={item.q} className="border border-slate-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-medium text-slate-800 text-sm">{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform ${
                  open === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {open === i && (
              <p className="px-5 pb-4 text-sm text-slate-500">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;