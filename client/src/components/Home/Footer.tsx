import {Bot, Send} from "lucide-react";

function Footer() {
  const columns = [
    {
      title: "Product",
      links: ["Home", "How it works", "Features"],
    },
    {
      title: "Resources",
      links: ["Blog", "Help Center", "Guides", "API"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Privacy Policy", "Terms of Service"],
    },
  ];
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">DocMind AI</span>
          </div>
          <p className="mt-3 text-sm text-slate-500 max-w-xs">
            AI-powered document intelligence that helps you learn, research
            and work smarter.
          </p>
          <div className="flex gap-3 mt-5 text-slate-400">
            {/* <Twitter className="w-4 h-4" />
            <Linkedin className="w-4 h-4" />
            <Github className="w-4 h-4" /> */}
          </div>
        </div>

        {columns.map((c) => (
          <div key={c.title}>
            <p className="font-semibold text-slate-900 text-sm mb-3">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-slate-500 hover:text-violet-600 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="font-semibold text-slate-900 text-sm mb-3">Subscribe to our newsletter</p>
          <p className="text-sm text-slate-500 mb-3">Get the latest updates and tips delivered to your inbox.</p>
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            <button className="bg-violet-600 text-white px-3 py-2">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} DocMind AI. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;