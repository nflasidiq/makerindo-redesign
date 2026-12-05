import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

function HeroIllustration() {
  return (
    <div
      className="mx-auto flex aspect-[1/0.88] w-full max-w-[560px] items-center justify-center"
      role="img"
      aria-label="Makerindo"
    >
      <span className="rounded-lg border border-blue/40 px-6 py-3 font-heading text-4xl font-extrabold tracking-[-0.05em] text-navy sm:text-5xl">
        MAKERINDO
      </span>
    </div>
  )
}

function HeroSection() {
  return (
    <>
      <section id="beranda" className="overflow-hidden bg-background-light">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 md:px-6 md:pb-20 md:pt-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
          <div className="relative z-10">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-blue shadow-card">
              <span className="h-2 w-2 rounded-full bg-teal" />
              Sejak 2019 · Bandung
            </p>
            <h1 className="max-w-[620px] font-heading text-[32px] font-extrabold leading-[1.1] tracking-[-0.04em] text-navy sm:text-5xl">
              Build Solution
              <span className="block text-blue">Without Exception</span>
            </h1>
            <p className="mt-6 max-w-[610px] text-base leading-7 text-body">
              We deliver top-notch services to all customer segments, ensuring that products meet
              the agreed specifications in the domains of Embedded Systems, Websites, Desktop,
              Mobile Apps, and IoT. Additionally, we offer partnership opportunities for seminars
              and workshops.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#layanan"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-base font-semibold text-white transition hover:bg-blue"
              >
                Lihat Layanan
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#kontak"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-base font-semibold text-navy transition hover:border-blue hover:text-blue"
              >
                Hubungi Kami
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { value: '81+', label: 'Project' },
                { value: '63+', label: 'Client' },
                { value: '9+', label: 'Partner' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-extrabold tracking-tight text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>

      <section
        id="segmen"
        className="border-y border-border bg-white"
        aria-label="Segmen yang dilayani"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-sm font-semibold text-navy">
            Dipercaya oleh berbagai segmen
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {['Industri', 'Pemerintah', 'Militer', 'Edukasi', 'UMKM', 'Agrikultur'].map(
              (segment) => (
                <li
                  key={segment}
                  className="rounded-full bg-background-light px-4 py-2 text-xs font-semibold text-body"
                >
                  {segment}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>
    </>
  )
}

export default HeroSection
