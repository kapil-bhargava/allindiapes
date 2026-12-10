// pages/FullTeamPage.jsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Search, X, UserX } from "lucide-react";
import { teamMembers } from "../data/teamData";
import TeamCard from "../components/TeamCard";
import Reveal from "../components/Reveal";

export default function FullTeamPage() {
  const [query, setQuery] = useState("");

  // Search by name, role or location
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teamMembers;
    return teamMembers.filter((m) =>
      [m.name, m.role, m.location].some((field) => field?.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Entrance animation for the header */}
      <style>{`
        @keyframes aipes-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .aipes-rise { opacity: 0; animation: aipes-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) { .aipes-rise { opacity: 1; animation: none; } }
      `}</style>

      {/* ================= PAGE HEADER (matches the home hero) ================= */}
      <section className="relative isolate overflow-hidden bg-[#2b0606] text-white">
        <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#2b0606] via-red-900 to-red-700" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(248,113,113,0.40),transparent_55%)]" />
        <div
          className="absolute inset-0 -z-20 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(to right, white 1px, transparent 1px)",
            backgroundSize: "80px 100%",
          }}
        />

        <div className="mx-auto max-w-7xl px-5 pb-28 pt-8 sm:px-6 sm:pb-32 sm:pt-10 lg:px-8 lg:pb-36">
          {/* Breadcrumb */}
          <nav className="aipes-rise flex items-center gap-1.5 text-sm text-red-100/80" aria-label="Breadcrumb">
            <Link to="/" className="transition hover:text-white">होम</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-white">सदस्य</span>
          </nav>

          <div className="mt-8 max-w-3xl md:mt-12">
            <h1
              className="aipes-rise text-3xl font-extrabold leading-[1.3] tracking-tight sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "100ms" }}
            >
              राष्ट्रीय पदाधिकारी
              <span className="mt-2 block">
                <span className="inline-block -rotate-1 rounded-xl bg-white px-3 pb-1 text-red-700 shadow-2xl shadow-black/30 sm:px-4">
                  व सदस्य
                </span>
              </span>
            </h1>
            <p
              className="aipes-rise mt-6 max-w-xl border-l-4 border-red-400 pl-4 text-base leading-relaxed text-white/85 sm:text-lg"
              style={{ animationDelay: "220ms" }}
            >
              ऑल इंडिया पत्रकार एकता संघ के सभी पदाधिकारी एवं सदस्य
            </p>
          </div>
        </div>

        {/* Angled cut */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-12 bg-gray-50 sm:h-16 lg:h-20"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* ================= SEARCH BAR (overlaps the header) ================= */}
      <div className=" hidden relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:-mt-20 sm:px-6 lg:px-8">
        <div
          className="aipes-rise flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl shadow-red-950/10 ring-1 ring-gray-200 sm:flex-row sm:items-center sm:p-4"
          style={{ animationDelay: "340ms" }}
        >
          <label className="relative flex-1">
            <span className="sr-only">सदस्य खोजें</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="नाम, पद या स्थान से खोजें…"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-11 text-base text-gray-800 placeholder:text-gray-400 transition focus:border-red-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="खोज साफ़ करें"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <p className="shrink-0 px-2 text-center text-sm text-gray-500 sm:text-right">
            📱 कॉल करने के लिए नंबर पर टैप करें
          </p>
        </div>
      </div>

      {/* ================= TEAM GRID ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 md:pb-20 lg:px-8">
        {query && (
          <p className="mb-6 text-sm text-gray-600" aria-live="polite">
            <span className="font-semibold text-red-600">{filtered.length}</span> परिणाम “{query}” के लिए
          </p>
        )}

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((member, i) => (
              <Reveal key={member.id} delay={(i % 4) * 90} className="h-full">
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-10 text-center ring-1 ring-gray-200">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <UserX className="h-7 w-7" />
            </span>
            <p className="font-semibold text-gray-900">कोई सदस्य नहीं मिला</p>
            <p className="mt-1 text-sm text-gray-500">कृपया कोई दूसरा नाम या स्थान खोजें।</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-5 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              सभी सदस्य दिखाएं
            </button>
          </div>
        )}

        {/* Back to home */}
        <div className="mt-12 text-center md:mt-16">
          <Link
            to="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-red-600 px-8 py-3 font-semibold text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            होम पेज पर वापस जाएं
          </Link>
        </div>
      </section>
    </div>
  );
}