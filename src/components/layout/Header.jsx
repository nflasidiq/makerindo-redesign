import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import makerindoLogo from "../../assets/images/Makerindo-Logo.png";

const navigation = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Proyek", href: "#proyek" },
  { label: "Produk", href: "#produk" },
  { label: "Layanan", href: "#layanan" },
  { label: "Karir", href: "#karir" },
  { label: "FAQ", href: "#faq" },
  { label: "Artikel", href: "#artikel" },
];

const downloadItems = [
  {
    label: "Portofolio",
    href: "/docs/1778663757_PORTOFOLIO%20PROJECT_compressed.pdf",
    filename: "Portofolio Project Makerindo.pdf",
  },
  {
    label: "Profil Perusahaan",
    href: "/docs/1778663757_COMPRO%20MAKERINDO%20v3%20%281%29_compressed.pdf",
    filename: "Profil Perusahaan Makerindo.pdf",
  },
  {
    label: "Logo",
    href: makerindoLogo,
    filename: "Makerindo-Logo.png",
  },
];

function DownloadLinks({ className, onClick }) {
  return downloadItems.map((item) => (
    <a
      key={item.label}
      href={item.href}
      download={item.filename}
      className={className}
      onClick={onClick}
    >
      {item.label}
    </a>
  ));
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const desktopDownloadRef = useRef(null);
  const mobileDownloadRef = useRef(null);

  useEffect(() => {
    if (!downloadMenuOpen) return undefined;

    function handlePointerDown(event) {
      const target = event.target;
      const isInsideDesktopMenu = desktopDownloadRef.current?.contains(target);
      const isInsideMobileMenu = mobileDownloadRef.current?.contains(target);

      if (!isInsideDesktopMenu && !isInsideMobileMenu) {
        setDownloadMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setDownloadMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [downloadMenuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setDownloadMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 md:px-6">
        <a
          href="#beranda"
          className="flex items-center gap-2.5 text-navy"
          aria-label="Makerindo, ke beranda"
          onClick={closeMenu}
        >
          <img src={makerindoLogo} alt="Makerindo" className="h-10 w-auto" />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navigasi utama"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-body transition hover:text-blue"
            >
              {item.label}
            </a>
          ))}
          <div ref={desktopDownloadRef} className="relative">
            <button
              type="button"
              aria-expanded={downloadMenuOpen}
              aria-controls="desktop-download-menu"
              aria-haspopup="true"
              onClick={() => setDownloadMenuOpen((isOpen) => !isOpen)}
              className="inline-flex items-center gap-1 text-sm font-medium text-body transition hover:text-blue"
            >
              Unduh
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
                  onClick={() => setDownloadMenuOpen(false)}
                />
              </div>
            )}
          </div>
        </nav>

        <a
          href="#kontak"
          className="hidden items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue lg:inline-flex"
        >
          Hubungi Kami
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy transition hover:bg-background-light lg:hidden"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-white px-4 pb-5 pt-3 lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="border-b border-border/70 py-3 text-sm font-medium text-body"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <div ref={mobileDownloadRef} className="border-b border-border/70">
              <button
                type="button"
                aria-expanded={downloadMenuOpen}
                aria-controls="mobile-download-menu"
                aria-haspopup="true"
                onClick={() => setDownloadMenuOpen((isOpen) => !isOpen)}
                className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-body"
              >
                Unduh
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
              Hubungi Kami
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
