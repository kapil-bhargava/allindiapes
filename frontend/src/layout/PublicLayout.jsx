// layouts/PublicLayout.jsx
import { Outlet } from "react-router-dom";
import Navbar2 from "../components/Navbar2";
import Footer2 from "../components/Footer2";

const PublicLayout = () => {
  return (
    // Font + base colors set once here, so every page matches
    <div className="flex min-h-screen flex-col bg-white font-['Noto_Sans_Devanagari','Inter',sans-serif] text-gray-800 antialiased">
      <Navbar2 />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer2 />
    </div>
  );
};

export default PublicLayout;