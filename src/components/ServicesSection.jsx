import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  MessageCircle,
  Monitor,
  Package,
  Radio,
  Settings2,
  Smartphone,
  BrainCircuit,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import useLocalizedData from "../hooks/useLocalizedData.js";
import SectionHeading from "./ui/SectionHeading.jsx";

const businessIcons = {
  consultant: Lightbulb,
  developer: Code2,
  learning: GraduationCap,
  research: BrainCircuit,
};

const competencyIcons = {
  code: Code2,
  desktop: Monitor,
  mobile: Smartphone,
  iot: Radio,
  embedded: Cpu,
  design: LayoutGrid,
  product: Package,
  optimization: Settings2,
};

const processIcons = {
  consultation: MessageCircle,
  research: Lightbulb,
  development: Code2,
  handover: CheckCircle2,
};

function ServicesSection() {
  const { t } = useTranslation();
  const { services } = useLocalizedData();

  return (
    <section id="layanan" className="bg-background-light py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          description={t("services.description")}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <h3 className="font-heading text-xl font-bold text-navy">
              {t("services.coreBusiness")}
            </h3>
            <div className="mt-5 grid gap-5">
              {services.coreBusiness.map((business, index) => {
                const Icon = businessIcons[business.icon];

                return (
                  <article
                    key={business.title}
                    className="rounded-2xl border border-border bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                        <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue">
                          {business.eyebrow}
                        </p>
                        <h4 className="mt-1 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                          {business.title}
                        </h4>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-muted">
                        0{index + 1}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div
            id="kompetensi"
            className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <h3 className="font-heading text-xl font-bold text-navy">
              {t("services.competenciesTitle")}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {services.competencies.map((service) => {
                const Icon = competencyIcons[service.icon];

                return (
                  <article
                    key={service.title}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft sm:p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-blue">
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h4 className="font-heading text-base font-bold leading-snug text-navy">
                      {service.title}
                    </h4>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
