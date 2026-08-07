import { Search, Bell } from "lucide-react";
import { useState, useContext } from "react";
import { toast } from "react-toastify";

import DropDown from "./DropDown.jsx";
import { UserContext } from "../context/UserContext.jsx";
import defaultUser from "../assets/default_user.jpg";

function Navbar() {
  const [show, setShow] = useState(false);
  const { user } = useContext(UserContext);

  return (
    <header className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4 md:justify-end">
      <div className="flex items-center gap-4">

        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400 sm:flex sm:w-72">
          <Search size={16} />
          <span className="flex-1">Search anything...</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
            ⌘K
          </kbd>
        </div>

        <button onClick={() => toast.info("This feature is coming soon")} className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 cursor-pointer hover:text-slate-600">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange-500" />
        </button>

        <img
          src={
            user?.profileImage?.url
              ? `${import.meta.env.VITE_BACKEND_URL}${user.profileImage.url}`
              : defaultUser
          }
          alt="Profile"
          className="h-12 w-12 border rounded-full object-cover ring-2 ring-white cursor-pointer"
          onClick={() => setShow((prev) => !prev)}
        />
      </div>
      {show && <DropDown />}
    </header>
  );
}

export default Navbar;