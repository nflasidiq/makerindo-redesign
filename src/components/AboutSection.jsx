import { BookOpen, Building2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading.jsx";

const missions = [
  "Membangun sistem IT yang tepat untuk menjadi solusi, memberikan manfaat dan mendukung proses bisnis klien yang berkelanjutan.",
  "Menjadi mitra akademisi melalui kegiatan pengajaran, magang industri, seminar, workshop, perbaikan kurikulum, dan bootcamp.",
  "Membangun ekosistem pendidikan yang berkelanjutan.",
];

function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-16 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Tentang Makerindo"
              title="Build Solution Without Exception"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-8 text-body">
              Makerindo adalah perusahaan IT yang berfokus pada R&amp;D,
              pengembangan produk, dan integrasi sistem. Makerindo didirikan
              pada 6 Juni 2019 di Bandung.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-background-light p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
              <Building2 size={23} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-heading text-2xl font-extrabold text-navy">
              Visi
            </h3>
            <p className="mt-4 text-base leading-7 text-body">
              Menjadi perusahaan IT profesional yang mampu memberikan solusi
              tepat, pelayanan prima, kemitraan kuat dan kontribusi
              berkelanjutan.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-background-light p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
              <BookOpen size={23} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-heading text-2xl font-extrabold text-navy">
              Misi
            </h3>
            <ul className="mt-4 space-y-4">
              {missions.map((mission, index) => (
                <li
                  key={mission}
                  className="flex gap-3 text-sm leading-7 text-body"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/10 font-mono text-[10px] font-semibold text-navy">
                    0{index + 1}
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
