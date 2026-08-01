function RobotMascot({ className = "w-40 h-40" }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="body-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f3ff" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <radialGradient id="belly-shadow" cx="50%" cy="80%" r="70%">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* antennae */}
      <line x1="72" y1="38" x2="58" y2="14" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
      <circle cx="56" cy="10" r="7" fill="#a78bfa" />
      <line x1="128" y1="38" x2="142" y2="14" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
      <circle cx="144" cy="10" r="7" fill="#a78bfa" />

      {/* head */}
      <rect x="45" y="35" width="110" height="85" rx="42" fill="url(#body-grad)" stroke="#ddd6fe" strokeWidth="2" />
      {/* face plate */}
      <rect x="62" y="55" width="76" height="48" rx="20" fill="#181229" />
      <circle cx="86" cy="79" r="6" fill="#c4b5fd" />
      <circle cx="114" cy="79" r="6" fill="#c4b5fd" />
      <path d="M92 92 Q100 98 108 92" stroke="#c4b5fd" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* ear */}
      <circle cx="150" cy="78" r="10" fill="#a78bfa" />
      <circle cx="150" cy="78" r="5" fill="#7c3aed" />

      {/* body */}
      <path d="M60 118 Q60 100 100 100 Q140 100 140 118 L140 155 Q100 190 60 155 Z" fill="url(#body-grad)" stroke="#ddd6fe" strokeWidth="2" />
      <ellipse cx="100" cy="168" rx="40" ry="18" fill="url(#belly-shadow)" />

      {/* arms */}
      <path d="M62 122 Q35 108 28 88" stroke="#c4b5fd" strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="26" cy="84" r="11" fill="#e9e4fd" stroke="#a78bfa" strokeWidth="2" />
      <path d="M138 128 Q165 132 172 150" stroke="#c4b5fd" strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="175" cy="153" r="11" fill="#e9e4fd" stroke="#a78bfa" strokeWidth="2" />
    </svg>
  );
}


function CTABanner() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-700 to-purple-700 rounded-2xl px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white text-xl sm:text-2xl font-bold">
            Ready to chat with your documents?
          </h3>
          <p className="text-violet-200 text-sm mt-1">
            Join thousands of users who are learning smarter with DocMind AI.
          </p>
        </div>
        <button className="bg-white text-violet-700 font-medium rounded-xl px-6 py-3 whitespace-nowrap hover:bg-violet-50 transition-colors">
          Get Started for Free
        </button>
        <RobotMascot className="hidden sm:block w-20 h-20 absolute right-8 -bottom-2 opacity-90" />
      </div>
    </section>
  );
}

export default CTABanner;