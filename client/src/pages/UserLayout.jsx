import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Navbar from "../components/Navbar.jsx";

function UserLayout() {
  return (
    <main className="flex h-screen w-full bg-slate-50/60 font-sans">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default UserLayout;
