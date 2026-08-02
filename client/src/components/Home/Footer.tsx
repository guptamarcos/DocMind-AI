import { Bot, Send } from "lucide-react";

const links = [
  { title: "Home", href: "#hero" },
  { title: "Features", href: "#features" },
  { title: "How it Works", href: "#how-it-works" },
  { title: "Dashboard", href: "#dashboard-preview" },
  { title: "Privacy", href: "#" },
  { title: "Terms", href: "#" },
];

function Footer() {

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
       
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
                <Bot className="h-5 w-5 text-white" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                DocMind AI
              </h3>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Chat with PDFs, generate summaries, organize documents, and
              discover answers with AI-powered document intelligence.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-900">
              Quick Links
            </h4>

            <div className="grid grid-cols-2 gap-y-3 text-sm">
              {links.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="text-slate-500 transition hover:text-violet-600"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-2 text-sm font-semibold text-slate-900">
              Stay Updated
            </h4>

            <p className="mb-4 text-sm text-slate-500">
              Receive product updates and new features.
            </p>

            <div className="flex overflow-hidden rounded-lg border border-slate-200">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-3 py-2 text-sm outline-none"
              />

              <button className="cursor-pointer bg-violet-600 px-4 text-white transition hover:bg-violet-700">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} DocMind AI. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-violet-600">
              Privacy
            </a>
            <a href="#" className="hover:text-violet-600">
              Terms
            </a>
            <a href="#" className="hover:text-violet-600">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;