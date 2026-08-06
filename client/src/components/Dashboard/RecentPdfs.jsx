import { useState, useEffect } from "react";
import { MoreVertical, ChevronRight, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { GetRecentPdfs } from "../../api/PdfApi.js";

function PdfCard({ originalName, createdAt, pages, size }) {
  return (
    <div className="hover:scale-102 transition hover:shadow-amber-300 rounded-xl border border-slate-100 bg-white p-3 shadow-sm shadow-slate-100">
      <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-red-50 to-orange-50">
        <FileText className="h-10 w-10 text-red-500" strokeWidth={1.8} />
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-red-500 text-[8px] font-bold text-white">
            PDF
          </span>
          <div>
            <p className="text-sm font-medium leading-tight text-slate-800">
              {originalName}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{size.formatted}&nbsp;&nbsp;&nbsp; {pages} pages</p>
          </div>
        </div>
        <button className="text-slate-300 hover:text-slate-500">
          <MoreVertical size={16} />
        </button>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">{new Date(createdAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",

      })}</p>
    </div>
  );
}

function RecentPdfs() {
  const navigate = useNavigate();
  const [recentPdfs, setRecentPdfs] = useState([]);

  async function getRecentPdfs() {
    try {
      const res = await GetRecentPdfs();
      setRecentPdfs(res?.data?.data);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getRecentPdfs();
  }, [])
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800">
          Recent PDFs
        </h2>
        <button className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700 cursor-pointer"
          onClick={() => navigate("/docmind-ai/documents")}>
          View all
          <ChevronRight size={13} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {recentPdfs.map((p) => (
          <PdfCard key={p._id} {...p} />
        ))}
      </div>
    </div>
  )
};

export default RecentPdfs;