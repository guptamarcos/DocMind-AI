import { useState } from "react";
import { FileText, UploadCloud, MoreVertical} from "lucide-react";

const uploads = [
  {
    name: "React Handbook.pdf",
    size: "12.4 MB",
    pages: 45,
    status: "Processed",
    uploadedAt: "2h ago",
  },
  {
    name: "System Design.pdf",
    size: "8.7 MB",
    pages: 28,
    status: "Processed",
    uploadedAt: "1 day ago",
  },
  {
    name: "MongoDB Guide.pdf",
    size: "15.6 MB",
    pages: 60,
    status: "Processed",
    uploadedAt: "2 days ago",
  },
  {
    name: "AI Notes.pdf",
    size: "9.3 MB",
    pages: 35,
    status: "Processed",
    uploadedAt: "3 days ago",
  },
];

function StatusBadge({ status }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600">
      {status}
    </span>
  );
}

function MyPdf() {
  const [isDragging, setIsDragging] = useState(false);

  return (
   
      <main className="flex-1 h-full overflow-y-auto px-6 sm:px-10 py-8 max-w-8xl">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Upload PDF
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Upload one or more PDF files to start chatting with your documents
        </p>

        {/* Dropzone */}
        <label
          htmlFor="pdf-upload"
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
          }}
          className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-14 text-center cursor-pointer transition ${
            isDragging
              ? "border-violet-500 bg-violet-50"
              : "border-gray-200 bg-white hover:border-violet-300"
          }`}
        >
          <input id="pdf-upload" type="file" multiple accept=".pdf" className="hidden" />
          <div className="w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center">
            <UploadCloud className="w-6 h-6 text-violet-500" />
          </div>
          <p className="text-sm font-medium text-gray-900">
            Drag &amp; drop your PDF files here
          </p>
          <p className="text-xs text-gray-400">or</p>
          <span className="px-5 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-700 hover:to-indigo-700 transition">
            Browse Files
          </span>
          <p className="text-xs text-gray-400 mt-1">
            Maximum file size: 50MB per file
          </p>
        </label>

        {/* Recent uploads */}
        <h2 className="text-base font-semibold text-gray-900 mt-10 mb-3">
          Recent Uploads
        </h2>

        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs font-medium text-gray-400">
                <th className="px-5 py-3 font-medium">File Name</th>
                <th className="px-5 py-3 font-medium">Size</th>
                <th className="px-5 py-3 font-medium">Pages</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Uploaded At</th>
                <th className="px-5 py-3 font-medium w-10" />
              </tr>
            </thead>
            <tbody>
              {uploads.map((file, i) => (
                <tr
                  key={file.name}
                  className={i !== uploads.length - 1 ? "border-b border-gray-50" : ""}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex items-center justify-center w-6 h-6 rounded bg-red-50 text-red-500">
                        <FileText className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-gray-800 font-medium">
                        {file.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">{file.size}</td>
                  <td className="px-5 py-3.5 text-gray-500">{file.pages}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={file.status} />
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">
                    {file.uploadedAt}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
  );
}

export default MyPdf;