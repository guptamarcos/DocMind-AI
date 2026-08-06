import { NavLink, useNavigate } from "react-router-dom";
import { User, Settings, LogOut } from "lucide-react";
import { useContext } from "react";
import { toast } from "react-toastify";

import { AuthLogout } from "../api/AuthApi.js";
import { UserContext } from "../context/UserContext.jsx";

function DropDown() {
  const navigate = useNavigate();
  const { getUser } = useContext(UserContext);

  async function Logout() {
    try {
      await AuthLogout();
      await getUser();
      navigate("/docmind-ai")
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong")
      console.log(err);
    }
  }

  return (
    <div className="absolute right-4 top-16  z-50 flex w-56 flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
      {/* User Info */}
      <div className="mb-3 border-b border-slate-100 pb-3">
        <p className="font-semibold text-slate-900">Gauri Shankar</p>
        <p className="truncate text-sm text-slate-500">gauri@example.com</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        <NavLink
          to="/docmind-ai/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${isActive
              ? "bg-violet-50 font-medium text-violet-700"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`
          }
        >
          <User size={17} />
          <span>Profile</span>
        </NavLink>

        <NavLink
          onClick={() => toast.info("This feature is coming soon")}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200  text-slate-500 hover:bg-slate-50 hover:text-slate-800"
        >
          <Settings size={17} />
          <span>Settings</span>
        </NavLink>
      </nav>

      {/* Divider */}
      <div className="my-3 border-t border-slate-100" />

      {/* Logout */}
      <button onClick={Logout} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50">
        <LogOut size={17} />
        <span>Logout</span>
      </button>
    </div>
  );
}

export default DropDown;
