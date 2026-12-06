import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

function FloatingActions() {
  const { t } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem("makerindo-theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
    window.localStorage.setItem(
      "makerindo-theme",
      isDarkMode ? "dark" : "light",
    );
  }, [isDarkMode]);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => setIsDarkMode((isDark) => !isDark)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-soft transition hover:bg-blue focus:outline-none focus:ring-4 focus:ring-teal/25"
        aria-label={t(
          isDarkMode ? "floating.enableLightMode" : "floating.enableDarkMode",
        )}
        aria-pressed={isDarkMode}
      >
        {isDarkMode ? (
          <Sun size={20} aria-hidden="true" />
        ) : (
          <Moon size={20} aria-hidden="true" />
        )}
      </button>
      <a
        href="https://wa.me/628111516865286"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white shadow-soft transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-teal/25"
        aria-label={t("floating.whatsApp")}
      >
        <MessageCircle size={21} aria-hidden="true" />
      </a>
      <a
        href="#beranda"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy shadow-card transition hover:bg-background-light focus:outline-none focus:ring-4 focus:ring-teal/20"
        aria-label={t("floating.backToTop")}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </a>
    </div>
  );
}

export default FloatingActions;
