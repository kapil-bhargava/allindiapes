// components/TeamCard.jsx
// One card design shared by the homepage preview and the full members page.
import { Phone, MapPin } from "lucide-react";

export default function TeamCard({ member }) {
  // Member 10's photo was blurred in the original page – kept as is.
  // You can also set `blurImage: true` on any member in teamData instead.
  const blurPhoto = member.blurImage ?? member.id === 10;

  return (
    <article className="group mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-red-900/10 hover:ring-red-200 sm:max-w-none">
      {/* Portrait photo */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className={`h-full w-full object-cover object-top transition duration-700 group-hover:scale-105 ${
            blurPhoto ? "scale-110 blur-xl" : ""
          }`}
        />
        <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-red-600 transition-transform duration-500 group-hover:scale-x-100" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-20">
          <span className="mb-2 inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow">
            {member.role}
          </span>
          <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">{member.name}</h3>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        {member.location && (
          <p className="flex items-start gap-2 text-sm leading-relaxed text-gray-600">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{member.location}</span>
          </p>
        )}

        {/* Whole row is the tap target */}
        <a
          href={`tel:${member.phone}`}
          aria-label={`${member.name} को कॉल करें`}
          className="mt-auto flex items-center justify-between gap-3 rounded-xl bg-red-50 px-3 py-2.5 transition hover:bg-red-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
        >
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-gray-800">
            <Phone className="h-4 w-4 shrink-0 text-red-600" />
            <span className="truncate">{member.phoneDisplay}</span>
          </span>
          <span className="relative shrink-0 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            <span className="absolute inset-0 rounded-lg bg-red-500 opacity-0 group-hover:animate-ping group-hover:opacity-40" />
            <span className="relative">कॉल करें</span>
          </span>
        </a>
      </div>
    </article>
  );
}
