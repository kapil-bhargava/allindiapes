// components/ActivitiesPreview.jsx
import { Calendar, MapPin } from "lucide-react";
import activitiesData from "../data/activitiesData";
import { SectionHeader, ViewAllLink } from "./SectionHeader";

const ActivityCard = ({ activity }) => (
  <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-red-200">
    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
      <img
        src={activity.image}
        alt={activity.title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      {activity.category && (
        <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
          {activity.category}
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col gap-2 p-4">
      <h3 className="line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-red-700">
        {activity.title}
      </h3>

      {(activity.date || activity.location) && (
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-xs text-gray-500">
          {activity.date && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-red-600" />
              {activity.date}
            </span>
          )}
          {activity.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-red-600" />
              {activity.location}
            </span>
          )}
        </div>
      )}
    </div>
  </article>
);

const ActivitiesPreview = ({ limit = 4 }) => {
  return (
    <section id="activities" className="bg-red-50/50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="गतिविधियाँ"
          title="हाल की गतिविधियाँ"
          subtitle="हमारी नवीनतम गतिविधियों और आयोजनों के बारे में जानें"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activitiesData.slice(0, limit).map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>

        <ViewAllLink to="/activities">सभी गतिविधियाँ देखें</ViewAllLink>
      </div>
    </section>
  );
};

export default ActivitiesPreview;