import { NavLink } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function BackBtn() {
  return (
    <NavLink
      to="/docmind-ai/home"
      className="
        absolute left-6 top-6 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200
        hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600 hover:shadow-md
      "
    >
      <ArrowLeft className="h-4 w-4 " />
      <span className="text-base">Back</span>
    </NavLink>
  );
}

export default BackBtn;