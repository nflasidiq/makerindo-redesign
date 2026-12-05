import { Award } from 'lucide-react'
import SectionHeading from './ui/SectionHeading.jsx'

const achievements = [
  'Top 10 Cultivhacktion',
  'Top 10 Start-Up Innovation Challenge',
  'Top 5 Innovation - Dubai Expo 2021',
  'Youth Economic Leadership Representative National',
  '1st Place - JR Program (YELP) - BI Institut',
  '2023 - Pupuk Indonesia Rovation 2022 (Persero)',
  'Seleksi Start-Up Program - IPB-STP IPB dan Kemenkop UKM',
  'Top 20 Start-Up 4 Industry - Inkubasi bisnis 2024 - Institut Pertanian Bogor 2024 - Kementerian Industri',
  'Program Startup4Industry 4.0 - Kementerian Industri',
  'Increasing Potential Business Towards Global Market',
]

function AchievementsSection() {
  return (
    <section id="prestasi" className="bg-background-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow="Prestasi" title="Prestasi Makerindo" />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <li
              key={achievement}
              className="flex items-start gap-3 rounded-2xl border border-border bg-white p-5 shadow-card"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-blue">
                <Award size={18} aria-hidden="true" />
              </span>
              <span className="pt-1 text-sm font-medium leading-6 text-navy">{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AchievementsSection
