// pages/HomePage.jsx
import HeroSection from "../components/HeroSection";
import TeamPage from "../components/TeamPage";
import ActivitiesPreview from "../components/ActivitiesPreview";

/**
 * Homepage – All India Patrakar Ekta Sangh
 * Each section owns its own container, spacing and heading,
 * so there is no nested padding and every block lines up.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-white text-gray-800">
      <HeroSection />
      <TeamPage limit={4} />
      <ActivitiesPreview limit={4} />
    </div>
  );
}