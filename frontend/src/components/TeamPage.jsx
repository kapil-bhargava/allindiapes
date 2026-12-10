// components/TeamPage.jsx  (homepage preview)
import { teamMembers } from "../data/teamData";
import { SectionHeader, ViewAllLink } from "./SectionHeader";
import TeamCard from "./TeamCard";
import Reveal from "./Reveal";

export default function TeamPage({ limit = 4 }) {
  return (
    <section id="team" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="हमारी टीम"
            title="राष्ट्रीय पदाधिकारी व सदस्य"
            subtitle="जानिए हमारे सभी राष्ट्रीय पदाधिकारियों और सक्रिय सदस्यों के बारे में"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.slice(0, limit).map((member, i) => (
            <Reveal key={member.id} delay={(i % 4) * 100} className="h-full">
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          📱 सीधे कॉल करने के लिए नंबर पर टैप करें
        </p>

        <ViewAllLink to="/members">सभी सदस्य देखें</ViewAllLink>
      </div>
    </section>
  );
}