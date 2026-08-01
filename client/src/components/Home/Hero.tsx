import { Sparkles, Upload } from "lucide-react";
import Robot from "../../assets/Floating Robot 2.png";

function Hero() {
  return (
    <section className="bg-white">
      <div className="h-[90vh] max-w-7xl mx-auto px-6 ">
        <div className="grid lg:grid-cols-2 items-center gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
              <Sparkles className="w-4 h-4" />
              AI-Powered Document Intelligence
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight text-slate-900">
              Chat with your PDFs.
              <br />
              <span className="text-violet-600">Learn faster.</span>
            </h1>

            <p className="mt-5 max-w-lg text-lg text-slate-600 leading-8">
              Upload any PDF and ask questions instantly. Get summaries,
              explanations, and accurate answers powered by AI.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700 transition">
                <Upload className="w-4 h-4" />
                Upload PDF
              </button>

              <button className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-700 hover:bg-slate-50 transition">
                Try Demo
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>🤖 AI Powered</span>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={Robot}
              alt="AI Robot"
              className="w-full max-w-sm lg:max-w-md object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
