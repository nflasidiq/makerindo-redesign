import { ArrowUpRight, Code2, Cpu, Lightbulb } from "lucide-react";
import services from "../data/services.json";
import SectionHeading from "./ui/SectionHeading.jsx";

const competencyByTitle = new Map(
  services.competencies.map((competency) => [competency.title, competency]),
);

const careerPaths = [
  {
    title: "Software Developer",
    description:
      "Mengembangkan solusi aplikasi web, desktop, atau mobile sesuai kebutuhan pengguna.",
    icon: Code2,
    competencies: [
      "Web Programming",
      "Desktop Programming",
      "Mobile Programming",
    ],
  },
  {
    title: "IoT & Embedded Systems Engineer",
    description:
      "Merancang solusi yang menghubungkan perangkat embedded dengan sistem Internet of Things.",
    icon: Cpu,
    competencies: ["Internet of Things (IoT)", "Embedded System"],
  },
  {
    title: "Product & UI/UX Designer",
    description:
      "Merancang produk digital dengan memperhatikan kebutuhan pengguna dan tujuan bisnis.",
    icon: Lightbulb,
    competencies: ["UI/UX Design", "Product Design", "Business Optimization"],
  },
];

function CareerSection() {
  return (
    <section id="karir" className="bg-white py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Karir"
          title="Tumbuh Bersama Teknologi"
          description="Saat ini belum ada lowongan aktif. Tiga posisi berikut adalah contoh jalur karier berdasarkan kompetensi Makerindo, bukan informasi rekrutmen."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {careerPaths.map((career) => {
            const Icon = career.icon;

            return (
              <article
                key={career.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-background-light p-6 shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue">
                  Contoh Posisi
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                  {career.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {career.description}
                </p>
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label={`Kompetensi untuk ${career.title}`}
                >
                  {career.competencies.map((title) => {
                    const competency = competencyByTitle.get(title);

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
                    href={`mailto:makerdotindo@gmail.com?subject=${encodeURIComponent(`Minat Karir - ${career.title}`)}`}
                    aria-label={`Lamar posisi contoh ${career.title} melalui email`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue"
                  >
                    Lamar Posisi
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <figure className="mt-10 rounded-2xl border border-border bg-background-light px-6 py-8 text-center sm:px-10">
          <figcaption className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            Quotes of the Day
          </figcaption>
          <blockquote className="mx-auto mt-4 max-w-3xl font-heading text-lg font-bold leading-relaxed text-navy sm:text-xl">
            “The only thing worth writing about is the human heart in conflict
            with itself.”
          </blockquote>
          <figcaption className="mt-3 font-mono text-sm font-medium text-navy/70">
            — William Faulkner
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default CareerSection;
