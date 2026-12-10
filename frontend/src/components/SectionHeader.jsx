// components/SectionHeader.jsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Shared section heading so every block on the site looks the same */
export const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
    {eyebrow && (
      <span className="mb-3 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold tracking-wide text-red-600 ring-1 ring-red-100">
        {eyebrow}
      </span>
    )}
    <h2 className="text-2xl font-bold leading-snug text-gray-900 sm:text-3xl md:text-4xl">
      {title}
    </h2>
    <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-red-600" />
    {subtitle && (
      <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
        {subtitle}
      </p>
    )}
  </div>
);

/** Shared "view all" button used under each preview grid */
export const ViewAllLink = ({ to, children }) => (
  <div className="mt-10 text-center md:mt-12">
    <Link
      to={to}
      className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-red-600 px-8 py-3 font-semibold text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200 sm:w-auto"
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  </div>
);