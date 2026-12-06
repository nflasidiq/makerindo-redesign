import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import FloatingActions from "./FloatingActions.jsx";
import Header from "./Header.jsx";

function SiteLayout() {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-white px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Lewati ke konten utama
      </a>
      <Header />
      <Outlet />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default SiteLayout;
