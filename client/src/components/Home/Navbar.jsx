import { useState, useContext } from "react";
import { Bot, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-scroll";

import { UserContext } from "../../context/UserContext.jsx";

const navLinks = [
  { title: "Features", href: "features" },
  { title: "How It Works", href: "how-it-works" },
  { title: "Dashboard", href: "dashboard-preview" },
  { title: "Reviews", href: "reviews" },
];

function Navbar() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const { user } = useContext(UserContext);

  const handleDashboard = () => {
    navigate("/docmind-ai/dashboard");
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-[10vh] border-b border-violet-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
            <Bot className="h-5 w-5 text-white" />
          </div>

          <a href="#hero" className="text-xl font-semibold text-slate-900">
            DocMind AI
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-base font-medium text-slate-600 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              spy={true}
              smooth={true}
              offset={-80}
              duration={150}
              activeClass="text-violet-600"
              className="cursor-pointer text-slate-600 transition-all duration-150 hover:scale-105 hover:text-violet-500"
            >
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Buttons */}
        {!user ? (
          <div className="hidden items-center gap-3 lg:flex">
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
        ) : (
          <button
            onClick={handleDashboard}
            className="hidden cursor-pointer rounded-lg border border-violet-200 px-4 py-2 text-sm font-medium bg-violet-600 text-white transition hover:scale-102 lg:block"
          >
            Go to Dashboard
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-white shadow-md transition-all duration-300 lg:hidden ${
          isOpen
            ? "max-h-[420px] border-t border-violet-100"
            : "max-h-0 border-t-0"
        }`}
      >
        <div className="px-6 py-5">
          {/* Mobile Navigation */}
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                spy={true}
                smooth={true}
                offset={-80}
                duration={100}
                activeClass="text-violet-600"
                className="cursor-pointer text-slate-600 transition hover:text-violet-600"
                onClick={() => setIsOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Mobile Auth Buttons */}
          {!user ? (
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  navigate("/docmind-ai/login");
                  setIsOpen(false);
                }}
                className="cursor-pointer rounded-lg border border-violet-200 py-3 font-medium text-violet-600 transition hover:bg-violet-50"
              >
                Login
              </button>

              <button
                onClick={() => {
                  navigate("/docmind-ai/register");
                  setIsOpen(false);
                }}
                className="cursor-pointer rounded-lg bg-violet-600 py-3 font-medium text-white transition hover:bg-violet-700"
              >
                Get Started
              </button>
            </div>
          ) : (
            <button
              onClick={handleDashboard}
              className="mt-6 w-full cursor-pointer rounded-lg bg-violet-600 py-3 font-medium text-white transition hover:bg-violet-700 hover:scale-102"
            >
              Go to Dashboard
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;