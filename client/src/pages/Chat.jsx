import { useState } from "react";
import {
  Send,
  Paperclip,
  FileText,
  HelpCircle,
  ListChecks,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { UploadPdf } from "../api/PdfApi.js";
import { CreateChat } from "../api/ChatApi.js";

const suggestions = [
  { label: "Summarize this PDF", icon: FileText },
  { label: "Explain a concept", icon: HelpCircle },
  { label: "Compare key points", icon: ListChecks },
];

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [selectedPdf, setSelectedPdf] = useState(null);

  const [pdfId, setPdfId] = useState(null);

  const [isUploading, setIsUploading] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const navigate = useNavigate();

  async function handlePdfUpload(file) {
    if (!file) return;

    setSelectedPdf(file);
    setIsUploading(true);

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const res = await UploadPdf(formData);
      setPdfId(res?.data?.data?.pdfId);
    } catch (err) {
      setSelectedPdf(null);
      toast.error(err?.response?.data?.message || "Failed to upload PDF.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSend() {
    if (message.trim() === "") {
      toast.error("Please enter a question about your PDF.");
      return;
    }

    if (isSending) return;

    setIsSending(true);

    try {
      const res = await CreateChat({
        chatId: null,
        message,
        pdfId,
      });

      const chatId = res?.data?.data?.chatId;
      navigate(`/docmind-ai/chats/${chatId}`);
    } catch (err) {
      setSelectedPdf(null);
      toast.error(err?.response?.data?.message || "Failed to upload PDF.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 overflow-y-auto">
        <div className="max-w-2xl w-full flex flex-col items-center text-center">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Chat with your PDFs
          </h1>

          <p className="text-sm text-gray-500 mb-8 leading-relaxed">
            Upload a PDF and ask questions to instantly get summaries,
            explanations, and insights.
          </p>

          <div className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm p-4 mb-8">
            {selectedPdf && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-sm font-medium">{selectedPdf.name}</p>
                    <p className="text-xs text-gray-500">
                      {(selectedPdf.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (isUploading) return;

                    setSelectedPdf(null);
                  }}
                  className="text-gray-400 hover:text-red-500 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            <textarea
              rows={2}
              value={message}
              placeholder="Ask anything about your PDF..."
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-none outline-none text-sm placeholder:text-gray-400"
            />

            <div className="flex items-center justify-between mt-4">
              <label
                className={`flex items-center gap-2 rounded-lg px-3 py-2 ${selectedPdf
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer hover:bg-gray-100"
                  }`}
              >
                <Paperclip className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {isUploading ? "Uploading..." : "Upload PDF"}
                </span>

                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  disabled={!!selectedPdf || isUploading}
                  onChange={(e) => handlePdfUpload(e.target.files[0])}
                />
              </label>

              <button
                className={`flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-white transition ${isUploading || isSending
                    ? "bg-violet-400 cursor-not-allowed"
                    : "bg-violet-600 hover:bg-violet-700 cursor-pointer"
                  }`}
                onClick={handleSend}
                disabled={isUploading || isSending}
              >
                {isSending ? (
                  <>
                    <ClipLoader size={16} color="#fff" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex w-full items-center gap-3 mb-6">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">Try asking</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
            {suggestions.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 transition hover:border-violet-500 hover:text-violet-600 hover:shadow-sm"
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
