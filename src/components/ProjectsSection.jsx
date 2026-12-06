import { useTranslation } from "react-i18next";
import useLocalizedData from "../hooks/useLocalizedData.js";
import SectionHeading from "./ui/SectionHeading.jsx";

function ProjectsSection() {
  const { t } = useTranslation();
  const { projects } = useLocalizedData();
  const stats = [
    { value: "81+", label: t("projects.stats.projects") },
    { value: "63+", label: t("projects.stats.clients") },
    { value: "9+", label: t("projects.stats.partners") },
  ];

  return (
    <section id="proyek" className="bg-white py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            eyebrow={t("projects.eyebrow")}
            title={t("projects.title")}
            description={t("projects.description")}
          />
          <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-4 border-t border-border pt-6 text-center lg:mx-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl font-extrabold tracking-tight text-navy">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li
              key={project.label}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background-light p-5 shadow-card sm:p-6"
            >
              <h3 className="font-heading text-base font-bold text-navy">
                {project.label}
              </h3>
              <p className="shrink-0 font-heading text-2xl font-extrabold text-blue">
                {project.count}
                <span className="ml-1 text-xs font-semibold text-muted">
                  {t("projects.projectUnit")}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ProjectsSection;
