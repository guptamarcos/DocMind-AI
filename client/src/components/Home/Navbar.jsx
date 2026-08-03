import { useState } from "react";
import { Bot, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-scroll";

const navLinks = [
  { title: "Features", href: "features" },
  { title: "How It Works", href: "how-it-works" },
  { title: "Dashboard", href: "dashboard-preview" },
  { title: "Reviews", href: "reviews" },
];

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[10vh] border-b border-violet-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
            <Bot className="h-5 w-5 text-white" />
          </div>

          <a href="#hero" className="text-xl font-semibold text-slate-900">
            DocMind AI
          </a>
        </div>

        {/* Desktop Navigation (Only >= 1024px) */}
        <nav className="hidden lg:flex items-center gap-8 text-base font-medium text-slate-600">
          {navLinks.map((link, idx) => (
            <Link
              to={link.href}
              spy={true}
              smooth={true}
              offset={-80}
              duration={150}
              activeClass="text-violet-600"
              className="cursor-pointer text-slate-600 hover:text-violet-500 hover:scale-105 transition-all duration-150"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Buttons (Only >= 1024px) */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => navigate("/docmind-ai/login")}
            className="cursor-pointer rounded-lg border border-violet-200 px-4 py-2 text-sm font-medium text-violet-600 transition hover:bg-violet-50"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/docmind-ai/register")}
            className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
          >
            Get Started
          </button>
        </div>

        {/* Hamburger Menu (Visible < 1024px) */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className={`overflow-hidden border-t border-violet-100 bg-white shadow-md transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[420px]" : "max-h-0 border-t-0"
        }`}
      >
        <div className="px-6 py-5">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                to={link.href}
                spy={true}
                smooth={true}
                offset={-80}
                duration={100}
                activeClass="text-violet-600"
                className="cursor-pointer text-slate-600 hover:text-violet-600"
              >
                {link.title}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <button
              onClick={() => {
                navigate("/docmind-ai/login");
                setIsOpen(false);
              }}
              className="rounded-lg border border-violet-200 py-3 font-medium text-violet-600 transition hover:bg-violet-50"
            >
              Login
            </button>

            <button
              onClick={() => {
                navigate("/docmind-ai/register");
                setIsOpen(false);
              }}
              className="rounded-lg bg-violet-600 py-3 font-medium text-white transition hover:bg-violet-700"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
