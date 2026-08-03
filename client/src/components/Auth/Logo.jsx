import { Bot } from "lucide-react";

function AuthLogo({heading,tagline}) {
  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500">
          <Bot className="h-5 w-5 text-white" />
        </div>

        <h2 className="text-xl font-semibold text-gray-900">DocMind AI</h2>
      </div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          {heading}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Create your account to start using DocMind AI.
        </p>
      </div>
    </>
  );
}

export default AuthLogo;
