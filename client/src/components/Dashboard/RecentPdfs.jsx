import { useState, useEffect } from "react";
import { MoreVertical, ChevronRight, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { GetRecentPdfs } from "../../api/PdfApi.js";
import formatDate from "../../utils/formatDate.js";

const statusStyles = {
  uploading: "bg-slate-100 text-slate-700",
  processing: "bg-yellow-100 text-yellow-700",
  ready: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
};

function PdfCard({ originalName, createdAt, pages, size, status }) {
  return (
    <div className="rounded-xl border border-slate-200 px-4 py-6 hover:border-violet-300 hover:shadow-sm transition-all cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50">
            <FileText className="h-6 w-6 text-red-500" />
          </div>

          <div className="min-w-0">
            <h3 className="font-medium text-slate-800 truncate">
              {originalName}
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              {size.formatted} • {pages} pages
            </p>
          </div>
        </div>

        <button className="rounded-lg p-1 hover:bg-slate-100 shrink-0">
          <MoreVertical className="h-4 w-4 text-slate-500" />
        </button>
      </div>

      <p className="flex items-center justify-between mt-4 text-[11px] text-slate-400">
        {formatDate(createdAt)}

        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusStyles[status] || "bg-slate-100 text-slate-700"
            }`}
        >
          {status}
        </span>
      </p>
    </div>
  );
}

function RecentPdfs() {
  const navigate = useNavigate();
  const [recentPdfs, setRecentPdfs] = useState([]);

  async function getRecentPdfs() {
    try {
      const res = await GetRecentPdfs();
      setRecentPdfs(res?.data?.data || []);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Something went wrong"
      );
    }
  }

  useEffect(() => {
    getRecentPdfs();
  }, []);

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800">
          Recent PDFs
        </h2>

        <button
          className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700 cursor-pointer"
          onClick={() => navigate("/docmind-ai/documents")}
        >
          View all
          <ChevronRight size={13} />
        </button>
      </div>

      {/* PDF Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {recentPdfs.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-10">
            <FileText className="h-10 w-10 text-slate-300" />

            <h3 className="mt-3 text-sm font-medium text-slate-700">
              No PDFs uploaded yet
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Upload your first PDF to get started.
            </p>
          </div>
        ) : (
          recentPdfs.map((p) => (
            <PdfCard key={p._id} {...p} />
          ))
        )}
      </div>
    </div>
  );
}

export default RecentPdfs;