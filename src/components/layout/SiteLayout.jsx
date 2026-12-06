import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import FloatingActions from "./FloatingActions.jsx";
import Header from "./Header.jsx";

function SiteLayout() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const language = i18n.resolvedLanguage ?? "id";
    document.documentElement.lang = language;
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
  }, [i18n.resolvedLanguage, t]);

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-white px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("common.skipToContent")}
      </a>
      <Header />
      <Outlet />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default SiteLayout;
