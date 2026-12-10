// components/Footer2.jsx
import { Link } from "react-router-dom";
import { FaUser, FaXTwitter } from "react-icons/fa6";
import {
  FaFacebook,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
  FaCode,
  FaGooglePlay,
  FaChevronRight,
} from "react-icons/fa";
import { MdHelpOutline, MdBusinessCenter } from "react-icons/md";
import Logo from "./Logo";

// Same links as the navbar, so both stay in sync
const menuItems = [
  { id: "home", label: "होम", path: "/" },
  { id: "sadasya", label: "सदस्य", path: "/members" },
  { id: "sampark", label: "संपर्क", path: "/contact" },
  { id: "about", label: "हमारे बारे में", path: "/about" },
  { id: "activities", label: "गतिविधियां", path: "/activities" },
];

const socialLinks = [
  { icon: FaFacebook, url: "https://www.facebook.com/share/14bg9jjCJHv/", label: "Facebook" },
  { icon: FaXTwitter, url: "https://x.com/Kdsingh19569040", label: "X (Twitter)" },
  { icon: FaInstagram, url: "https://instagram.com/allindiapes", label: "Instagram" },
  { icon: FaYoutube, url: "https://www.youtube.com/@kdsingh4433", label: "YouTube" },
];

const developer = {
  name: "कपिल भार्गव",
  nameEn: "Kapil Bhargava",
  mobile: "+919565017342",
  mobileDisplay: "9565017342",
  role: "डेवलपर",
  portfolio: "https://kapilkb.vercel.app/",
};

const usefulLinks = [
  { name: "हमारे बारे में", icon: MdBusinessCenter, path: "/about" },
  { name: "सहायता केंद्र", icon: MdHelpOutline, path: "/help" },
];

const contactInfo = [
  { icon: FaPhone, text: "+91-522-7118207", link: "tel:+915227118207" },
  { icon: FaEnvelope, text: "allindiapes14@gmail.com", link: "mailto:allindiapes14@gmail.com" },
  {
    icon: FaMapMarkerAlt,
    text: "सेक्टर 8/24, जानकीपुरम विस्तार, लखनऊ",
    link: "https://www.google.com/maps/place/24,+Sector+8,+Jankipuram+Vistar,+Khargapur+Jagir,+Lucknow,+Uttar+Pradesh+226031/@26.9384486,80.9320013,1005m/data=!3m1!1e3!4m6!3m5!1s0x399956fae26c0679:0x6621dab0ce8e05b6!8m2!3d26.9384438!4d80.9345762!16s%2Fg%2F11qmpm8s04?entry=ttu&g_ep=EgoyMDI2MDQxOS4wIKXMDSoASAFQAw%3D%3D",
    external: true,
  },
];

const whatsappText = `नमस्ते ${developer.nameEn}, मैं आपसे ऑल इंडिया पत्रकार एकता संघ वेबसाइट के बारे में बात करना चाहता/चाहती हूँ।`;

// Column heading with red underline
const FooterHeading = ({ children }) => (
  <h3 className="mb-5 text-base font-semibold text-white md:text-lg">
    {children}
    <span className="mt-2 block h-0.5 w-10 rounded-full bg-red-600" />
  </h3>
);

const Footer2 = () => {
  return (
    <footer className="relative overflow-hidden bg-[#140606] text-gray-400">
      {/* Red top line + soft glow, matching the hero */}
      <div className="h-1 bg-gradient-to-r from-red-800 via-red-600 to-red-800" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-red-700/20 blur-3xl sm:w-[36rem]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-x-10">
          {/* About + social */}
          <div className="col-span-2 lg:col-span-4">
            <div className="mb-5 inline-block rounded-xl bg-white px-3 py-2">
              <Logo />
            </div>
            <p className="max-w-sm text-sm leading-relaxed md:text-base">
              ऑल इंडिया पत्रकार एकता संघ देशभर के पत्रकारों की एकता, सुरक्षा और अधिकारों के लिए समर्पित एक संगठन है।
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-300 ring-1 ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white hover:ring-red-600"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-span-1 lg:col-span-2">
            <FooterHeading>त्वरित लिंक</FooterHeading>
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-sm transition hover:text-white md:text-base"
                  >
                    <FaChevronRight size={9} className="text-red-500 transition-transform group-hover:translate-x-0.5" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful links */}
          <div className="col-span-1 lg:col-span-2">
            <FooterHeading>उपयोगी लिंक</FooterHeading>
            <ul className="space-y-3">
              {usefulLinks.map(({ name, icon: Icon, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="inline-flex items-center gap-2 text-sm transition hover:text-white md:text-base"
                  >
                    <Icon size={15} className="text-red-500" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-4">
            <FooterHeading>संपर्क सूत्र</FooterHeading>
            <ul className="space-y-4">
              {contactInfo.map(({ icon: Icon, text, link, external }) => (
                <li key={text}>
                  <a
                    href={link}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-3 text-sm transition hover:text-white md:text-base"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-500 ring-1 ring-red-500/20 transition group-hover:bg-red-600 group-hover:text-white">
                      <Icon size={14} />
                    </span>
                    <span className="min-w-0 break-words pt-1.5">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ================= APP + DEVELOPER ================= */}
        <div className="grid gap-4 border-b border-white/10 py-8 sm:grid-cols-2">
          {/* Download app */}
          <a
            href="https://play.google.com/store/apps/details?id=com.kutumb.android"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl bg-gradient-to-br from-red-700 to-red-900 p-4 text-white ring-1 ring-red-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-900/40 sm:p-5"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <FaGooglePlay size={22} />
            </span>
            <span className="flex-1">
              <span className="block text-xs text-red-100/80">डाउनलोड ऐप • Google Play</span>
              <span className="block text-base font-semibold">ऐप डाउनलोड करें</span>
            </span>
            <FaChevronRight size={12} className="transition-transform group-hover:translate-x-1" />
          </a>

          {/* Developer */}
          <div className="flex flex-col gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600/15 text-red-500 ring-1 ring-red-500/20">
                <FaCode size={18} />
              </span>
              <div>
                <p className="text-xs text-gray-500">{developer.role}</p>
                <p className="font-semibold text-white">{developer.name}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${developer.mobile}?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-green-500 ring-1 ring-white/10 transition hover:bg-green-600 hover:text-white"
              >
                <FaWhatsapp size={17} />
              </a>
              <a
                href={`tel:${developer.mobile}`}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-white/5 px-3 text-sm text-gray-300 ring-1 ring-white/10 transition hover:bg-red-600 hover:text-white"
              >
                <FaPhone className="-scale-x-100" size={11} />
                {developer.mobileDisplay}
              </a>
              {developer.portfolio && (
                <a
                  href={developer.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-white/5 px-3 text-sm text-gray-300 ring-1 ring-white/10 transition hover:bg-red-600 hover:text-white"
                >
                  <FaUser size={11} />
                  Portfolio
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="flex flex-col items-center gap-4 py-6 text-center text-xs sm:text-sm md:flex-row md:justify-between md:text-left">
          <div className="space-y-1 text-gray-500">
            <p>© {new Date().getFullYear()} ऑल इंडिया पत्रकार एकता संघ | सर्वाधिकार सुरक्षित</p>
            <p>भारतीय ट्रस्ट अधिनियम 1882 के अंतर्गत पंजीकृत | पंजीकरण संख्या: 4/70-179/226/20/25</p>
          </div>
          <p className="flex shrink-0 items-center gap-1.5 text-gray-500">
            Developed with
            <FaHeart size={12} className="animate-pulse text-red-500" />
            by
            <a href={`tel:${developer.mobile}`} className="font-medium text-gray-300 transition hover:text-red-500">
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;