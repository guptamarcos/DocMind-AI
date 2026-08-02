import { Sparkles, Upload } from "lucide-react";
import Robot from "../../assets/Floating Robot 2.png";

function Hero() {
  return (
    <section className="bg-white" id="hero">
      <div className="min-h-[85vh] max-w-7xl mx-auto px-6 py-10 sm:py-14 lg:py-0 lg:min-h-[90vh]">
        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-12 h-full">
          {/* Left */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-xs sm:text-sm font-medium text-violet-700">
              <Sparkles className="w-4 h-4" />
              AI-Powered Document Intelligence
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold leading-tight text-slate-900">
              Chat with your PDFs.
              <br />
              <span className="text-violet-600">Learn faster.</span>
            </h1>

            <p className="mt-5 mx-auto lg:mx-0 max-w-lg text-base sm:text-lg text-slate-600 leading-7 sm:leading-8">
              Upload any PDF and ask questions instantly. Get summaries,
              explanations, and accurate answers powered by AI.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-medium text-white transition hover:bg-violet-700">
                <Upload className="w-4 h-4" />
                Upload PDF
              </button>

              <button className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-50">
                Try Demo
              </button>
            </div>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 text-sm text-slate-500">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>🤖 AI Powered</span>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center mt-8 lg:mt-0">
            <img
              src={Robot}
              alt="AI Robot"
              className="w-full max-w-[260px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-md object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;