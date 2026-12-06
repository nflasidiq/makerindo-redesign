import { useState } from "react";
import { ArrowUpRight, CircuitBoard, Menu, X } from "lucide-react";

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

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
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
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-teal">
            <CircuitBoard size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-[-0.04em]">
            MAKERINDO
          </span>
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
