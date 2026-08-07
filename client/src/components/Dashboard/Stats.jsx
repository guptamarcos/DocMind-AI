import { useState, useEffect } from "react";
import { FileText, MessageCircle, UploadCloud, Sparkles } from "lucide-react";
import { toast } from "react-toastify";

import { GetDashboardInfo } from "../../api/DashboardApi.js";

function StatCard({ label, value, icon: Icon, iconBg, iconColor }) {
  return (
    <div className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-100 transition hover:scale-[1.02] hover:shadow-violet-300">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
      >
        <Icon size={18} strokeWidth={2.2} />
      </div>

      <div>
        <p className="text-lg font-semibold leading-tight text-slate-900">
          {value}
        </p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function Stats() {
  const [data, setData] = useState({
    totalPdf: 0,
    totalChats: 0,
    countChatMessage: 0,
    totalStorageUsed: "0 Bytes",
  });

  async function getDashboardInfo() {
    try {
      const res = await GetDashboardInfo();
      setData(res?.data?.data);
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getDashboardInfo();
  }, []);

  const stats = [
    {
      label: "PDFs Uploaded",
      value: data?.totalPdf,
      icon: FileText,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      label: "Chats Created",
      value: data?.totalChats,
      icon: MessageCircle,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-500",
    },
    {
      label: "Questions Asked",
      value: data?.countChatMessage,
      icon: Sparkles,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-500",
    },
    {
      label: "Storage Used",
      value: data?.totalStorageUsed ,
      icon: UploadCloud,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

export default Stats;