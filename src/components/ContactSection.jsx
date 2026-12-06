import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./ui/SectionHeading.jsx";

function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="kontak" className="bg-background-light py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-teal/20" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                {t("contact.eyebrow")}
              </p>
              <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-3xl">
                {t("contact.title")}
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/628111516865286"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy transition hover:brightness-95"
              >
                {t("contact.whatsAppButton")}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                href="mailto:makerdotindo@gmail.com"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {t("contact.emailButton")}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
            <SectionHeading
              eyebrow={t("contact.formEyebrow")}
              title={t("contact.formTitle")}
              description={t("contact.formDescription")}
            />
            <form
              className="mt-7 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const name = formData.get("name");
                const email = formData.get("email");
                const company =
                  formData.get("company") || t("contact.companyMissing");
                const need = formData.get("need");
                const message = formData.get("message");
                const subject = t("contact.emailSubject", { need, name });
                const body = [
                  `${t("contact.name")}: ${name}`,
                  `${t("contact.email")}: ${email}`,
                  `${t("contact.emailCompany")}: ${company}`,
                  `${t("contact.emailNeed")}: ${need}`,
                  "",
                  `${t("contact.emailMessage")}:`,
                  message,
                ].join("\n");

                window.location.href = `mailto:makerdotindo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              }}
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {t("contact.name")}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {t("contact.email")}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {t("contact.company")}{" "}
                  <span className="font-normal text-muted">
                    {t("contact.optional")}
                  </span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-need"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {t("contact.need")}
                </label>
                <select
                  id="contact-need"
                  name="need"
                  defaultValue=""
                  required
                  className="min-h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-navy outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/10"
                >
                  <option value="" disabled>
                    {t("contact.needPlaceholder")}
                  </option>
                  <option>{t("contact.needs.consultant")}</option>
                  <option>{t("contact.needs.developer")}</option>
                  <option>{t("contact.needs.learning")}</option>
                  <option>{t("contact.needs.other")}</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {t("contact.message")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  minLength="10"
                  required
                  className="w-full resize-y rounded-xl border border-border px-4 py-3 text-sm leading-6 text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                />
              </div>
              <p className="text-xs leading-5 text-muted">
                {t("contact.emailNote")}
              </p>
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue sm:w-auto"
              >
                {t("contact.submit")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </form>
          </div>

          <aside className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
            <h3 className="font-heading text-xl font-bold text-navy">
              {t("contact.contactInfo")}
            </h3>
            <div className="mt-6 space-y-5 text-sm leading-6">
              <div>
                <h4 className="font-semibold text-navy">
                  {t("contact.address")}
                </h4>
                <address className="mt-1 not-italic text-body">
                  Pesona Ciganitri Blk. A39 Cipagalo, Bojongsoang, Kabupaten
                  Bandung
                </address>
              </div>
              <div>
                <h4 className="font-semibold text-navy">
                  {t("contact.email")}
                </h4>
                <a
                  href="mailto:makerdotindo@gmail.com"
                  className="mt-1 inline-block text-blue hover:underline"
                >
                  makerdotindo@gmail.com
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-navy">WhatsApp</h4>
                <a
                  href="https://wa.me/628111516865286"
                  className="mt-1 inline-block text-blue hover:underline"
                >
                  +62 811-151-686-5286
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-navy">
                  {t("contact.website")}
                </h4>
                <a
                  href="https://www.makerindo.co.id/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-blue hover:underline"
                >
                  makerindo.co.id
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-navy">
                  {t("contact.media")}
                </h4>
                <p className="mt-1 text-body">
                  {t("contact.mediaText")}
                </p>
              </div>
            </div>
            <iframe
              title={t("contact.mapTitle")}
              src="https://www.google.com/maps?q=Pesona+Ciganitri+Blk.+A39+Cipagalo,+Bojongsoang,+Kabupaten+Bandung&output=embed"
              className="mt-7 h-56 w-full rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
