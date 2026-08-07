import { Star, FileText, ChevronDown } from "lucide-react";
import { toast } from "react-toastify";

import formatDate from "../../utils/formatDate.js";

function StarredPdf({ starPdfs }) {
  return (
    <>
      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-lg font-semibold text-gray-900">
          Starred PDFs
        </h2>

        <button onClick={() => toast.info("This feature is coming soon")} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
          Sort by
          <ChevronDown className="h-4 w-4" />
        </button>

      </div>

      {starPdfs?.length === 0 ? (

        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">

          <FileText className="mx-auto h-10 w-10 text-gray-300" />

          <p className="mt-3 text-gray-500">
            No starred PDFs found.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {starPdfs?.map((pdf) => (
            <div
              key={pdf._id}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-violet-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div className="rounded-lg bg-red-50 p-2.5">
                    <FileText className="h-5 w-5 text-red-500" />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                      {pdf.originalName}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {pdf.size.formatted} • {pdf.pages} pages
                    </p>
                  </div>
                </div>

                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] text-gray-500">
                  {formatDate(pdf.createdAt)}
                </span>

                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${pdf.status === "ready"
                    ? "bg-green-100 text-green-700"
                    : pdf.status === "processing"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                    }`}
                >
                  {pdf.status}
                </span>
              </div>
            </div>
          ))}

        </div>

      )}
    </>
  )
};

export default StarredPdf;