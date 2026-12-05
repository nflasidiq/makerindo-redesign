import { Users } from 'lucide-react'
import SectionHeading from './ui/SectionHeading.jsx'

const teamComposition = [
  { role: 'Web Developer', percentage: '31.8%' },
  { role: 'Embedded System', percentage: '27.3%' },
  { role: 'Mobile Developer', percentage: '13.6%' },
  { role: 'Admin', percentage: '4.5%' },
  { role: 'CEO', percentage: '4.5%' },
  { role: 'Data Scientist', percentage: '4.5%' },
  { role: 'Technical Writer', percentage: '4.5%' },
  { role: 'GA', percentage: '4.5%' },
]

const education = [
  { level: 'S3', count: '2 Orang' },
  { level: 'S2', count: '2 Orang' },
  { level: 'S1', count: '16 Orang' },
]

function TeamSection() {
  return (
    <section id="tim" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Tim Makerindo"
          title="Tim Makerindo"
          description="Komposisi tim dan pendidikan."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <article className="rounded-2xl border border-border bg-background-light p-6 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-blue">
                <Users size={21} aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-3xl font-extrabold leading-none text-navy">20</p>
                <p className="mt-1 text-sm font-medium text-muted">Orang</p>
              </div>
            </div>
            <p className="mt-5 border-t border-border pt-4 font-mono text-[11px] text-muted">
              Update 01-05-2026
            </p>
            <h3 className="mt-7 font-heading text-base font-bold text-navy">Pendidikan Tim</h3>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {education.map((item) => (
                <li key={item.level} className="rounded-xl bg-white px-3 py-3 text-center">
                  <span className="block font-heading text-lg font-bold text-navy">
                    {item.level}
                  </span>
                  <span className="mt-1 block text-xs text-muted">{item.count}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-border bg-background-light p-6 lg:col-span-8">
            <h3 className="font-heading text-base font-bold text-navy">Komposisi Tim</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {teamComposition.map((item) => (
                <li key={item.role}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="text-body">{item.role}</span>
                    <span className="font-semibold text-navy">{item.percentage}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white">
                    <span
                      className="block h-full rounded-full bg-teal"
                      style={{ width: item.percentage }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default TeamSection
