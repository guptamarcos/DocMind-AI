import { useState, useEffect } from "react";
import { FileText, Search, Star, MoreVertical, Download } from "lucide-react";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { GetUserPdfs, ToggleStar} from "../api/PdfApi.js";

export default function MyPdf() {
  const [uploads, setUploads] = useState([]);
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [loading, setLoading] = useState(false);

  async function toggleStar(pdfId) {
    try {
      const res = await ToggleStar(pdfId);
      await getPdfs();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong")
    }
  }

  async function getPdfs() {
    try {
      setLoading(true);
      const res = await GetUserPdfs();
      setUploads(res?.data?.data);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  async function handleDownload(){
    setOpenMenu(null);
    toast.info("This feature is coming soon");
    return;
  }

  useEffect(() => {
    getPdfs();
  }, []);

  if (loading) {
    return <div className="h-full w-full flex items-center justify-center"><ClipLoader />;</div>
  }


  return (
    <div className="w-full px-6 py-8">

      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            My PDFs
          </h1>

          <p className="text-sm text-gray-500">
            View and manage your uploaded documents
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search PDFs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 w-56 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>
      </div>


      <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-100 overflow-hidden">
        {uploads?.map((pdf) => (

          <div
            key={pdf?._id}
            className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-red-50 text-red-500 shrink-0">
                <FileText className="w-5 h-5" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {pdf?.originalName}
                </p>

                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-xs text-gray-400">
                    {pdf?.size?.formatted}
                  </span>

                  <span className="text-gray-300">•</span>

                  <span className="text-xs text-gray-400">
                    {pdf?.pages} Pages
                  </span>

                  <span className="text-gray-300">•</span>

                  <span className="text-xs text-gray-400">
                    {new Date(pdf?.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>

                  <span className="ml-2 inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
                    {pdf?.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 relative shrink-0">
              <button
                onClick={() => toggleStar(pdf._id)}
                className="p-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
              >
                <Star
                  className={`w-4 h-4 ${pdf?.starred
                    ? "fill-amber-400 text-amber-400"
                    : "text-gray-300 hover:text-amber-400"
                    }`}
                />
              </button>

              <button
                onClick={() =>
                  setOpenMenu(
                    openMenu === pdf._id ? null : pdf._id
                  )
                }
                className="p-2 rounded-md hover:bg-gray-100 transition cursor-pointer"
              >
                <MoreVertical className="w-4 h-4 text-gray-500" />
              </button>

              {openMenu === pdf._id && (
                <div className="absolute right-0 top-8 w-44 rounded-lg border border-gray-200 bg-white shadow-lg overflow-hidden z-20">
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm hover:bg-gray-50 transition cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {uploads?.length === 0 && (
          <div className="py-14 flex flex-col items-center">
            <FileText className="w-10 h-10 text-gray-300" />

            <h3 className="mt-3 text-base font-medium text-gray-700">
              No PDFs Found
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Try another search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}