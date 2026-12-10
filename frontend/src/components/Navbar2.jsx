// components/Navbar2.jsx
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const menuItems = [
  { id: "home", label: "होम", path: "/" },
  { id: "sadasya", label: "सदस्य", path: "/members" },
  { id: "sampark", label: "संपर्क", path: "/contact" },
  { id: "about", label: "हमारे बारे में", path: "/about" },
  { id: "activities", label: "गतिविधियां", path: "/activities" },
];

const Navbar2 = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Stronger shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // "/" matches only home; other items also stay active on sub-pages (e.g. /activities/3)
  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? "border-gray-200 shadow-md" : "border-transparent shadow-sm"
      }`}
    >
      {/* Thin red brand line */}
      <div className="h-1 bg-gradient-to-r from-red-800 via-red-600 to-red-800" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" aria-label="होम">
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="मुख्य मेनू">
            {menuItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-[15px] font-medium transition-colors duration-200 lg:px-4 ${
                    active
                      ? "text-red-600"
                      : "text-gray-700 hover:bg-red-50 hover:text-red-600"
                  }`}
                >
                  {item.label}
                  {/* Active underline */}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-red-600 transition-transform duration-300 lg:inset-x-4 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "मेनू बंद करें" : "मेनू खोलें"}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-100 md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu – smooth open/close */}
      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="space-y-1 border-t border-gray-100 px-4 pb-4 pt-3" aria-label="मोबाइल मेनू">
            {menuItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 font-medium transition ${
                    active
                      ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                      : "text-gray-700 hover:bg-red-50 hover:text-red-600"
                  }`}
                >
                  {item.label}
                  {active && <span className="h-2 w-2 rounded-full bg-white" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar2;