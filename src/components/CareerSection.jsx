import { ArrowUpRight, Code2, Cpu, Lightbulb } from "lucide-react";
import { useTranslation } from "react-i18next";
import useLocalizedData from "../hooks/useLocalizedData.js";
import SectionHeading from "./ui/SectionHeading.jsx";

const careerIcons = {
  software: Code2,
  iot: Cpu,
  product: Lightbulb,
};

function CareerSection() {
  const { t } = useTranslation();
  const { services } = useLocalizedData();
  const competencyByIcon = new Map(
    services.competencies.map((competency) => [competency.icon, competency]),
  );
  const careerPaths = t("career.cards", { returnObjects: true });

  return (
    <section id="karir" className="bg-white py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={t("career.eyebrow")}
          title={t("career.title")}
          description={t("career.description")}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {careerPaths.map((career) => {
            const Icon = careerIcons[career.id];

            return (
              <article
                key={career.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-background-light p-6 shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue">
                  {t("career.examplePosition")}
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                  {career.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {career.description}
                </p>
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label={t("career.competenciesLabel", {
                    title: career.title,
                  })}
                >
                  {career.competencies.map((icon) => {
                    const competency = competencyByIcon.get(icon);

                    return (
                      <li
                        key={competency.title}
                        className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-body"
                      >
                        {competency.title}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto pt-6">
                  <a
                    href={`mailto:makerdotindo@gmail.com?subject=${encodeURIComponent(
                      t("career.emailSubject", { title: career.title }),
                    )}`}
                    aria-label={t("career.applyAria", {
                      title: career.title,
                    })}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue"
                  >
                    {t("career.apply")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <figure className="mt-10 rounded-2xl border border-border bg-background-light px-6 py-8 text-center sm:px-10">
          <figcaption className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            {t("career.quoteTitle")}
          </figcaption>
          <blockquote className="mx-auto mt-4 max-w-3xl font-heading text-lg font-bold leading-relaxed text-navy sm:text-xl">
            {t("career.quoteText")}
          </blockquote>
          <figcaption className="mt-3 font-mono text-sm font-medium text-navy/70">
            — {t("career.quoteAuthor")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default CareerSection;
