import { ArrowUpRight, CircuitBoard, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import useLocalizedData from "../../hooks/useLocalizedData.js";

const footerLinks = [
  { key: "about", href: "#tentang" },
  { key: "services", href: "#layanan" },
  { key: "products", href: "#produk" },
  { key: "projects", href: "#proyek" },
  { key: "articles", href: "#artikel" },
];

function Footer() {
  const { t } = useTranslation();
  const { services } = useLocalizedData();
  const serviceLinks = services.competencies.slice(0, 5);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4 lg:gap-8 lg:py-16">
        <div>
          <a href="#beranda" className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal">
              <CircuitBoard size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-[-0.04em]">
              MAKERINDO
            </span>
          </a>
          <p className="mt-5 max-w-xs font-heading text-sm font-semibold text-white">
            {t("footer.tagline")}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-7 text-white/65">
            {t("footer.companyDescription")}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-bold">
            {t("footer.services")}
          </h2>
          <ul className="mt-4 space-y-3">
            {serviceLinks.map((service) => (
              <li key={service.icon}>
                <a
                  href="#layanan"
                  className="text-sm text-white/65 transition hover:text-teal"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-bold">
            {t("footer.links")}
          </h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1 text-sm text-white/65 transition hover:text-teal"
                >
                  {t(`footer.linksList.${link.key}`)}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-bold">
            {t("footer.contact")}
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
            <li className="flex gap-3">
              <MapPin
                className="mt-1 shrink-0 text-teal"
                size={16}
                aria-hidden="true"
              />
              <span>
                Pesona Ciganitri Blk. A39 Cipagalo, Bojongsoang, Kabupaten
                Bandung
              </span>
            </li>
            <li>
              <a
                href="mailto:makerdotindo@gmail.com"
                className="flex items-center gap-3 transition hover:text-teal"
              >
                <Mail
                  className="shrink-0 text-teal"
                  size={16}
                  aria-hidden="true"
                />
                makerdotindo@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/628111516865286"
                className="flex items-center gap-3 transition hover:text-teal"
              >
                <Phone
                  className="shrink-0 text-teal"
                  size={16}
                  aria-hidden="true"
                />
                +62 811-151-686-5286
              </a>
            </li>
            <li className="pl-7">
              <a
                href="https://www.makerindo.co.id/"
                className="transition hover:text-teal"
              >
                makerindo.co.id
              </a>
            </li>
            <li className="pl-7">LinkedIn: Makerindo Prima Solusi</li>
            <li className="pl-7">Instagram: @makerdotindo</li>
            <li className="pl-7">YouTube: Makerindo</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="text-center mx-auto max-w-7xl px-4 py-5 text-xs text-white/50 md:px-6">
          Copyright © {currentYear} PT Makerindo Prima Solusi
        </div>
      </div>
    </footer>
  );
}

export default Footer;
