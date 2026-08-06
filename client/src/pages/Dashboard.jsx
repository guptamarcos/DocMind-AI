import { useContext } from "react";

import { UserContext } from "../context/UserContext.jsx";
import { QuickStart, RecentChats, RecentPdfs, Stats, Heading } from "../components/Dashboard/Index.jsx";


function MainContent() {
  return (
    <main className="flex-1 overflow-y-auto bg-slate-50/60 px-6 py-6">
      
      <Heading/>
      <Stats/>
      <RecentPdfs />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
        <RecentChats />
        <QuickStart />
      </div>
    </main>
  );
}

export default MainContent;
