import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import makerindoLogo from "../../assets/images/Makerindo-Logo.png";

const navigation = [
  { key: "home", href: "#beranda" },
  { key: "about", href: "#tentang" },
  { key: "projects", href: "#proyek" },
  { key: "products", href: "#produk" },
  { key: "services", href: "#layanan" },
  { key: "career", href: "#karir" },
  { key: "faq", href: "#faq" },
  { key: "articles", href: "#artikel" },
];

const downloadItems = [
  {
    key: "portfolio",
    href: "/docs/1778663757_PORTOFOLIO%20PROJECT_compressed.pdf",
    filenameKey: "portfolio",
  },
  {
    key: "companyProfile",
    href: "/docs/1778663757_COMPRO%20MAKERINDO%20v3%20%281%29_compressed.pdf",
    filenameKey: "companyProfile",
  },
  {
    key: "logo",
    href: makerindoLogo,
    filenameKey: "logo",
  },
];

function DownloadLinks({ className, onClick }) {
  const { t } = useTranslation();

  return downloadItems.map((item) => (
    <a
      key={item.key}
      href={item.href}
      download={t(`header.downloadFilenames.${item.filenameKey}`)}
      className={className}
      onClick={onClick}
    >
      {t(`header.downloads.${item.key}`)}
    </a>
  ));
}

function Header() {
  const { i18n, t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const desktopDownloadRef = useRef(null);
  const mobileDownloadRef = useRef(null);
  const desktopLanguageRef = useRef(null);
  const mobileLanguageRef = useRef(null);
  const downloadMenuOpen = openDropdown === "downloads";
  const languageMenuOpen = openDropdown === "language";

  useEffect(() => {
    if (!openDropdown) return undefined;

    function handlePointerDown(event) {
      const target = event.target;
      const menuRefs = [
        desktopDownloadRef,
        mobileDownloadRef,
        desktopLanguageRef,
        mobileLanguageRef,
      ];
      const isInsideMenu = menuRefs.some((menuRef) =>
        menuRef.current?.contains(target),
      );

      if (!isInsideMenu) setOpenDropdown(null);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpenDropdown(null);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function changeLanguage(language) {
    window.localStorage.setItem("makerindo-language", language);
    i18n.changeLanguage(language);
    setOpenDropdown(null);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 md:px-6">
        <a
          href="#beranda"
          className="flex items-center gap-2.5 text-navy"
          aria-label={t("common.homeLink")}
          onClick={closeMenu}
        >
          <img src={makerindoLogo} alt="Makerindo" className="h-10 w-auto" />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={t("header.mainNavigation")}
        >
          {navigation.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-body transition hover:text-blue"
            >
              {t(`header.nav.${item.key}`)}
            </a>
          ))}
          <div ref={desktopDownloadRef} className="relative">
            <button
              type="button"
              aria-expanded={downloadMenuOpen}
              aria-controls="desktop-download-menu"
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((current) =>
                  current === "downloads" ? null : "downloads",
                )
              }
              className="inline-flex items-center gap-1 text-sm font-medium text-body transition hover:text-blue"
            >
              {t("header.download")}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  downloadMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {downloadMenuOpen && (
              <div
                id="desktop-download-menu"
                className="absolute left-0 top-full z-50 mt-3 min-w-52 rounded-xl border border-border bg-white p-2 shadow-soft"
              >
                <DownloadLinks
                  className="block rounded-lg px-3 py-2 text-sm text-body transition hover:bg-background-light hover:text-blue"
                  onClick={() => setOpenDropdown(null)}
                />
              </div>
            )}
          </div>
          <div ref={desktopLanguageRef} className="relative">
            <button
              type="button"
              aria-label={t("header.language")}
              aria-expanded={languageMenuOpen}
              aria-controls="desktop-language-menu"
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((current) =>
                  current === "language" ? null : "language",
                )
              }
              className="inline-flex items-center gap-1 text-sm font-medium text-body transition hover:text-blue"
            >
              {(i18n.resolvedLanguage ?? "id").toUpperCase()}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  languageMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {languageMenuOpen && (
              <div
                id="desktop-language-menu"
                className="absolute left-0 top-full z-50 mt-3 min-w-20 rounded-xl border border-border bg-white p-2 shadow-soft"
              >
                {["id", "en"].map((language) => (
                  <button
                    key={language}
                    type="button"
                    aria-pressed={i18n.resolvedLanguage === language}
                    onClick={() => changeLanguage(language)}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium uppercase text-body transition hover:bg-background-light hover:text-blue"
                  >
                    {language}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <a
          href="#kontak"
          className="hidden items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue lg:inline-flex"
        >
          {t("common.contact")}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <div className="flex items-center gap-2 lg:hidden">
          <div ref={mobileLanguageRef} className="relative">
            <button
              type="button"
              aria-label={t("header.language")}
              aria-expanded={languageMenuOpen}
              aria-controls="mobile-language-menu"
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown((current) =>
                  current === "language" ? null : "language",
                )
              }
              className="inline-flex h-11 items-center gap-1 rounded-full border border-border px-3 text-sm font-medium text-body transition hover:bg-background-light hover:text-blue"
            >
              {(i18n.resolvedLanguage ?? "id").toUpperCase()}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  languageMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {languageMenuOpen && (
              <div
                id="mobile-language-menu"
                className="absolute right-0 top-full z-50 mt-2 min-w-20 rounded-xl border border-border bg-white p-2 shadow-soft"
              >
                {["id", "en"].map((language) => (
                  <button
                    key={language}
                    type="button"
                    aria-pressed={i18n.resolvedLanguage === language}
                    onClick={() => changeLanguage(language)}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium uppercase text-body transition hover:bg-background-light hover:text-blue"
                  >
                    {language}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy transition hover:bg-background-light"
            aria-label={
              menuOpen ? t("header.closeMenu") : t("header.openMenu")
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-white px-4 pb-5 pt-3 lg:hidden"
          aria-label={t("header.mobileNavigation")}
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="border-b border-border/70 py-3 text-sm font-medium text-body"
                onClick={closeMenu}
              >
                {t(`header.nav.${item.key}`)}
              </a>
            ))}
            <div ref={mobileDownloadRef} className="border-b border-border/70">
              <button
                type="button"
                aria-expanded={downloadMenuOpen}
                aria-controls="mobile-download-menu"
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((current) =>
                    current === "downloads" ? null : "downloads",
                  )
                }
                className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-body"
              >
                {t("header.download")}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    downloadMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {downloadMenuOpen && (
                <div id="mobile-download-menu" className="pb-2 pl-4">
                  <DownloadLinks
                    className="block rounded-lg py-2 text-sm text-body transition hover:text-blue"
                    onClick={closeMenu}
                  />
                </div>
              )}
            </div>
            <a
              href="#kontak"
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
              onClick={closeMenu}
            >
              {t("common.contact")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
