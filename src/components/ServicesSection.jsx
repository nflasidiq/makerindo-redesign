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
} from 'lucide-react'
import services from '../data/services.json'
import SectionHeading from './ui/SectionHeading.jsx'

const businessIcons = {
  consultant: Lightbulb,
  developer: Cpu,
  learning: GraduationCap,
}

const competencyIcons = {
  code: Code2,
  desktop: Monitor,
  mobile: Smartphone,
  iot: Radio,
  embedded: Cpu,
  design: LayoutGrid,
  product: Package,
  optimization: Settings2,
}

const processIcons = {
  consultation: MessageCircle,
  research: Lightbulb,
  development: Code2,
  handover: CheckCircle2,
}

function ServicesSection() {
  return (
    <section id="layanan" className="bg-background-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Layanan"
          title="Layanan & Kompetensi"
          description="Core Business dan kompetensi utama Makerindo."
        />
        <div className="mt-10">
          <h3 className="font-heading text-xl font-bold text-navy">Core Business</h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.coreBusiness.map((business, index) => {
              const Icon = businessIcons[business.icon]

              return (
                <article
                  key={business.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue">
                    {business.eyebrow}
                  </p>
                  <h4 className="mt-2 font-heading text-lg font-bold leading-snug text-navy sm:text-xl">
                    {business.title}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-body">{business.description}</p>
                </article>
              )
            })}
          </div>
        </div>

        <div id="kompetensi" className="mt-16 border-t border-border pt-12">
          <h3 className="font-heading text-xl font-bold text-navy">8 Kompetensi Utama</h3>
          <p className="mt-2 text-sm leading-6 text-body">Bidang kompetensi Makerindo.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.competencies.map((service) => {
              const Icon = competencyIcons[service.icon]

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
              )
            })}
          </div>

          <div id="proses" className="mt-16 border-t border-border pt-12">
            <SectionHeading eyebrow="Proses Kerja" title="Proses Kerja Makerindo" />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.process.map((step, index) => {
                const Icon = processIcons[step.icon]

                return (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-border bg-white p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-background-light text-blue">
                        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h4 className="mt-5 font-heading text-base font-bold leading-snug text-navy">
                      {step.title}
                    </h4>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
