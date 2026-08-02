import { useState } from "react";
import { Search, Bell, Pencil, Calendar } from "lucide-react";

export default function ProfilePage() {
  const [fullName, setFullName] = useState("Gauri Shankar");
  const [email, setEmail] = useState("gauri.shankar@example.com");
  const [bio, setBio] = useState(
    "AI enthusiast and tech explorer. I love turning documents into insights."
  );
  const bioLimit = 160;

  const handleSave = (e) => {
    e.preventDefault();
    
    console.log({ fullName, email, bio });
  };

  return (
    <div className="h-screen w-full bg-gray-50 flex flex-col overflow-hidden">

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-8xl mx-auto px-6 sm:px-10 py-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            Profile
          </h1>
          <p className="text-sm text-violet-500 mb-6">
            Manage your account information
          </p>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            {/* Avatar + identity */}
            <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
              <div className="relative shrink-0">
                <img
                  src="https://i.pravatar.cc/128?img=47"
                  alt="Profile avatar"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <button
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-50 transition"
                  aria-label="Change avatar"
                >
                  <Pencil className="w-3 h-3 text-gray-500" />
                </button>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Gauri Shankar
                </h2>
                <p className="text-sm text-violet-500">
                  gauri.shankar@example.com
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  Member since May 2024
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="pt-6 space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Bio
                </label>
                <div className="relative">
                  <textarea
                    id="bio"
                    rows={3}
                    maxLength={bioLimit}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
                  />
                  <span className="absolute bottom-2.5 right-3.5 text-xs text-gray-400">
                    {bio.length}/{bioLimit}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-700 hover:to-indigo-700 transition"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}