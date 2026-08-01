import { Bot } from "lucide-react";
import { NavLink , useNavigate} from "react-router-dom";

const links = ["Home", "How it works", "Features", "Reviews"];

function Navbar() {
  const navigate = useNavigate();
  return (
    <header className="h-[10vh] sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-violet-100">
      <div className="h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-semibold text-slate-900 text-xl">DocMind AI</h1>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-base font-medium text-slate-600">
          {links.map((l, i) => (
            <NavLink 
              to="#"
              className={({isActive})=> `text-base  transition-colors ${isActive ? "text-violet-600" : " "}` }>
              {l}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-block text-sm font-medium text-violet-600 border border-violet-200 rounded-lg px-4 py-2 hover:bg-violet-50 transition-colors cursor-pointer"
            onClick={()=> navigate("/docmind-ai/login")}>
            Login
          </button>
          <button className="text-sm font-medium text-white bg-violet-600 rounded-lg px-4 py-2 hover:bg-violet-700 transition-colors cursor-pointer" 
            onClick={()=> navigate("/docmind-ai/register")}>
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}


export default Navbar;