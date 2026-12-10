// components/HeroSection.jsx
// Editorial "masthead" hero – deep red gradient, newspaper-column texture,
// oversized heading, credentials panel. Uses only the original content.
import { Link } from "react-router-dom";
import { ChevronRight, Phone, ShieldCheck, BadgeCheck, MapPinned } from "lucide-react";

const trustPoints = [
  { icon: ShieldCheck, label: "पंजीकृत संगठन" },
  { icon: BadgeCheck, label: "सरकार द्वारा मान्यता प्राप्त" },
  { icon: MapPinned, label: "पूरे भारत में सक्रिय" },
];

// Fine film-grain texture (inline SVG, no extra file needed)
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Staggered entrance delay helper
const delay = (ms) => ({ animationDelay: `${ms}ms` });

const HeroSection = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#2b0606] text-white">
      {/* Entrance animation – disabled automatically for reduced-motion users */}
      <style>{`
        @keyframes aipes-rise { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        .aipes-rise { opacity: 0; animation: aipes-rise .9s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) { .aipes-rise { opacity: 1; animation: none; } }
      `}</style>

      {/* ---------- BACKGROUND LAYERS ---------- */}
      {/* 1. Base gradient: deep maroon → crimson */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#2b0606] via-red-900 to-red-700" />
      {/* 2. Spotlight from top-right */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(248,113,113,0.40),transparent_55%)]" />
      {/* 3. Dark vignette bottom-left for depth */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.45),transparent_60%)]" />
      {/* 4. Newspaper column lines */}
      <div
        className="absolute inset-0 -z-20 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(to right, white 1px, transparent 1px)",
          backgroundSize: "80px 100%",
        }}
      />
      {/* 5. Film grain */}
      <div className="absolute inset-0 -z-10 opacity-20 mix-blend-overlay" style={{ backgroundImage: NOISE }} />
      {/* 6. Giant outlined watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 right-0 -z-10 select-none text-[30vw] font-black leading-none text-transparent lg:-bottom-8 lg:text-[17rem]"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.09)" }}
      >
        AIPES
      </span>

      {/* ---------- CONTENT ---------- */}
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-6 sm:pb-28 sm:pt-12 lg:flex lg:min-h-[88vh] lg:flex-col lg:justify-center lg:px-8 lg:pb-36 lg:pt-14">
        {/* Masthead rule: badge left, short name right */}
        <div className="aipes-rise flex items-center justify-between gap-3 border-b border-white/15 pb-4" style={delay(0)}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm sm:px-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-300" />
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-white sm:text-sm">
              सत्य, निष्पक्ष, त्वरित
            </span>
          </div>
          <span className="text-[11px] font-bold tracking-[0.35em] text-red-200 sm:text-sm sm:tracking-[0.45em]">
            A.I.P.E.S.
          </span>
        </div>

        <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* ----- Left: heading, description, buttons ----- */}
          <div className="lg:col-span-7">
            {/* Main heading – text unchanged */}
            <h1
              translate="no"
              className="aipes-rise text-[2.5rem] font-extrabold leading-[1.25] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
              style={delay(120)}
            >
              ऑल इंडिया पत्रकार
              <span className="mt-3 block">
                <span className="inline-block -rotate-1 rounded-xl bg-white px-3 pb-1 text-red-700 shadow-2xl shadow-black/30 sm:px-5">
                  एकता संघ
                </span>
              </span>
            </h1>

            {/* Description with red rule */}
            <p
              className="aipes-rise mt-8 max-w-xl border-l-4 border-red-400 pl-4 text-base leading-relaxed text-white/85 sm:text-lg"
              style={delay(260)}
            >
              देश की आवाज़, आपका भरोसा। सटीक, त्वरित और निष्पक्ष पत्रकारिता के लिए प्रतिबद्ध।
            </p>

            {/* Buttons */}
            <div className="aipes-rise mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={delay(380)}>
              <Link
                to="/members"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-red-700 shadow-xl shadow-black/25 transition duration-300 hover:-translate-y-0.5 hover:bg-red-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                हमारे सदस्य देखें
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white transition-transform group-hover:translate-x-1">
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-white hover:bg-white/15 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
              >
                <Phone className="h-4 w-4" />
                संपर्क करें
              </Link>
            </div>
          </div>

          {/* ----- Right: credentials panel ----- */}
          <div className="lg:col-span-5">
            <ul
              className="aipes-rise grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-2xl shadow-black/20 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-1 lg:divide-x-0 lg:divide-y"
              style={delay(520)}
            >
              {trustPoints.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className="group flex items-center gap-4 p-4 transition-colors hover:bg-white/[0.06] sm:flex-col sm:items-start sm:p-5 lg:flex-row lg:items-center lg:p-6"
                >
                  <span className="w-10 shrink-0 text-3xl font-black tabular-nums text-red-300/50 transition-colors group-hover:text-red-200 lg:text-4xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-black/20 ring-1 ring-white/20">
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <span className="text-base font-semibold leading-snug text-white">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Angled cut into the white section below */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-12 bg-white sm:h-16 lg:h-24"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
};

export default HeroSection;