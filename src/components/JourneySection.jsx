import { Award, BriefcaseBusiness, MapPin } from 'lucide-react'
import SectionHeading from './ui/SectionHeading.jsx'

const timeline = [
  { year: '2019', description: 'Didirikan di Bandung', icon: MapPin },
  { year: '2021', description: 'Dubai Expo', icon: Award },
  { year: '2023-2025', description: '106 Project', icon: BriefcaseBusiness },
]

function JourneySection() {
  return (
    <section id="perjalanan" className="bg-background-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Perjalanan"
          title="Perjalanan Makerindo"
          description="Tonggak perjalanan Makerindo."
        />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {timeline.map((item, index) => {
            const Icon = item.icon

            return (
              <li
                key={item.year}
                className="relative rounded-2xl border border-border bg-white p-6 shadow-card"
              >
                {index < timeline.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 top-12 z-10 hidden h-px w-6 bg-teal md:block"
                  />
                )}
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-sm font-semibold text-blue">{item.year}</p>
                <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-navy">
                  {item.description}
                </h3>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default JourneySection
