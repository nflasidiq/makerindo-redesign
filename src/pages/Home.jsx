import { useRef, useState } from 'react'
import {
  Award,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  CircuitBoard,
  Code2,
  Cpu,
  Factory,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  MapPin,
  MessageCircle,
  Monitor,
  Package,
  Radio,
  Settings2,
  Smartphone,
  Sprout,
  Users,
  X,
} from 'lucide-react'
import articles from '../data/articles.json'
import products from '../data/products.json'
import projects from '../data/projects.json'
import services from '../data/services.json'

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

const productIcons = {
  trainer: CircuitBoard,
  agriculture: Sprout,
  farming: Sprout,
}

const processIcons = {
  consultation: MessageCircle,
  research: Lightbulb,
  development: Code2,
  handover: CheckCircle2,
}

const articleVisuals = {
  Manufaktur: { icon: Factory, style: 'bg-blue/5 text-blue' },
  'Digitalisasi Pendidikan': { icon: GraduationCap, style: 'bg-teal/10 text-navy' },
  'Human-Centered Engineering': { icon: Building2, style: 'bg-navy/5 text-blue' },
  'Virtual Reality': { icon: LayoutGrid, style: 'bg-blue/10 text-navy' },
  'Teknologi Chip': { icon: Cpu, style: 'bg-teal/5 text-blue' },
  'Artificial Intelligence': { icon: BrainCircuit, style: 'bg-orange/10 text-navy' },
}

const segments = ['Industri', 'Pemerintah', 'Militer', 'Edukasi', 'UMKM', 'Agrikultur']

const missions = [
  'Membangun sistem IT yang tepat untuk menjadi solusi, memberikan manfaat dan mendukung proses bisnis klien yang berkelanjutan.',
  'Menjadi mitra akademisi melalui kegiatan pengajaran, magang industri, seminar, workshop, perbaikan kurikulum, dan bootcamp.',
  'Membangun ekosistem pendidikan yang berkelanjutan.',
]

const timeline = [
  { year: '2019', description: 'Didirikan di Bandung', icon: MapPin },
  { year: '2021', description: 'Dubai Expo', icon: Award },
  { year: '2023-2025', description: '106 Project', icon: BriefcaseBusiness },
]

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

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-blue">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] text-navy sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-7 text-body">{description}</p>}
      <span className={`mt-5 block h-1 w-12 rounded-full bg-teal ${centered ? 'mx-auto' : ''}`} />
    </div>
  )
}

function formatArticleDate(date) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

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

function ArticleArtwork({ article }) {
  const visual = articleVisuals[article.category]
  const Icon = visual.icon

  return (
    <div
      className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden ${visual.style}`}
      role="img"
      aria-label={`Ilustrasi artikel: ${article.category}`}
    >
      <div className="absolute -right-7 -top-10 h-40 w-40 rounded-full border border-current/10" />
      <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-current/10" />
      <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">
        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
        Makerindo
      </div>
      <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/80 shadow-card sm:h-24 sm:w-24">
        <Icon size={38} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="absolute bottom-5 right-5 h-2 w-14 rounded-full bg-current/10" />
      <div className="absolute bottom-5 right-[5.25rem] h-2 w-5 rounded-full bg-teal/70" />
    </div>
  )
}

function Home() {
  const [activeArticleCategory, setActiveArticleCategory] = useState('Semua')
  const [selectedArticle, setSelectedArticle] = useState(null)
  const articleDialogRef = useRef(null)
  const articleCategories = ['Semua', ...new Set(articles.map((article) => article.category))]
  const filteredArticles =
    activeArticleCategory === 'Semua'
      ? articles
      : articles.filter((article) => article.category === activeArticleCategory)

  function openArticle(article) {
    setSelectedArticle(article)
    const dialog = articleDialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

  function closeArticle() {
    const dialog = articleDialogRef.current
    if (dialog && dialog.open) dialog.close()
  }

  return (
    <main id="main-content">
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
                { value: '106', label: 'Project' },
                { value: '64', label: 'Client' },
                { value: '11', label: 'Partner' },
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

      <section id="tentang" className="bg-white py-16 md:py-24">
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
                Makerindo adalah perusahaan IT yang berfokus pada R&amp;D, pengembangan dan produk,
                integrasi sistem. Makerindo didirikan pada 6 Juni 2019 di Bandung.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-border bg-background-light p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                <Building2 size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-heading text-2xl font-extrabold text-navy">Visi</h3>
              <p className="mt-4 text-base leading-7 text-body">
                Menjadi perusahaan IT profesional yang mampu memberikan solusi tepat, pelayanan
                prima, kemitraan kuat dan kontribusi berkelanjutan
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-background-light p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-blue">
                <BookOpen size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-heading text-2xl font-extrabold text-navy">Misi</h3>
              <ul className="mt-4 space-y-4">
                {missions.map((mission, index) => (
                  <li key={mission} className="flex gap-3 text-sm leading-7 text-body">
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
                  <li
                    key={item.level}
                    className="rounded-xl bg-white px-3 py-3 text-center"
                  >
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

      <section id="produk" className="bg-background-light py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Produk Unggulan"
              title="Produk Makerindo"
              description="Produk unggulan Makerindo."
            />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const Icon = productIcons[product.icon]

              return (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-2xl border border-border bg-white shadow-card"
                >
                  <div className="flex aspect-[4/3] items-center justify-center bg-blue/5">
                    <span className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white text-blue shadow-card">
                      <Icon size={42} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-bold leading-snug text-navy">
                        {product.name}
                      </h3>
                      {product.year && (
                        <span className="shrink-0 rounded-full bg-teal/10 px-3 py-1 font-mono text-[10px] font-semibold text-navy">
                          {product.year}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-body">{product.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-teal/10 px-3 py-1 text-[11px] font-semibold text-navy"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="proyek" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Proyek"
            title="Proyek berdasarkan segmen"
            description="Jumlah project Makerindo untuk setiap segmen."
          />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li
                key={project.label}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background-light p-5 shadow-card sm:p-6"
              >
                <h3 className="font-heading text-base font-bold text-navy">{project.label}</h3>
                <p className="shrink-0 font-heading text-2xl font-extrabold text-blue">
                  {project.count}
                  <span className="ml-1 text-xs font-semibold text-muted">project</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="statistik" className="overflow-hidden bg-navy py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                Angka Makerindo
              </p>
              <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] sm:text-3xl">
                Pengalaman dalam angka
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/65">
                Total project periode 2019–2025.
              </p>
              <p className="mt-6 text-sm leading-6 text-white/70">
                <span className="font-semibold text-white">95% Nasional</span>
                <span className="mx-2 text-white/35">/</span>
                <span className="font-semibold text-white">5% Internasional</span>
                <span className="mt-1 block text-xs text-white/50">Vietnam &amp; Korea Selatan</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
              {[
                { value: '106', label: 'Project 2019–2025' },
                { value: '95%', label: 'Nasional' },
                { value: '64', label: 'Client' },
                { value: '11', label: 'Partner' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-7"
                >
                  <p className="font-heading text-3xl font-extrabold tracking-tight text-teal sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium text-white/65 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-12">
              <h3 className="font-heading text-base font-bold">Rincian project</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                {projects.map((item) => (
                  <li key={item.label}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="text-white/70">{item.label}</span>
                      <span className="font-semibold text-white">{item.count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-teal"
                        style={{ width: `${(item.count / 47) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="artikel" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Artikel Terbaru"
            title="Wawasan teknologi"
            description="Artikel terbaru Makerindo."
          />
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori artikel"
          >
            {articleCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeArticleCategory === category}
                onClick={() => setActiveArticleCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeArticleCategory === category
                    ? 'border-navy bg-navy text-white'
                    : 'border-border bg-white text-body hover:border-blue hover:text-blue'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="overflow-hidden rounded-2xl border border-border bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft"
              >
                <ArticleArtwork article={article} />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal/10 px-3 py-1 text-[10px] font-semibold text-navy">
                      {article.category}
                    </span>
                    <time
                      dateTime={article.date}
                      className="font-mono text-[10px] font-medium text-muted"
                    >
                      {formatArticleDate(article.date)}
                    </time>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                    {article.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-body">{article.excerpt}</p>
                  <button
                    type="button"
                    onClick={() => openArticle(article)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue transition hover:text-navy"
                    aria-label={`Baca selengkapnya: ${article.title}`}
                  >
                    Baca Selengkapnya
                    <BookOpen size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
        <dialog
          ref={articleDialogRef}
          aria-labelledby="article-dialog-title"
          aria-describedby="article-dialog-content"
          onClose={() => setSelectedArticle(null)}
          onCancel={(event) => {
            event.preventDefault()
            closeArticle()
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              closeArticle()
            }
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
          className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-transparent p-0 shadow-soft backdrop:bg-navy/70"
        >
          {selectedArticle && (
            <div className="flex max-h-[85vh] flex-col bg-white">
              <div className="flex items-start justify-between gap-5 border-b border-border p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal/10 px-3 py-1 text-[10px] font-semibold text-navy">
                      {selectedArticle.category}
                    </span>
                    <time
                      dateTime={selectedArticle.date}
                      className="font-mono text-[10px] font-medium text-muted"
                    >
                      {formatArticleDate(selectedArticle.date)}
                    </time>
                    <span className="font-mono text-[10px] font-medium text-muted">
                      {selectedArticle.author}
                    </span>
                  </div>
                  <h2
                    id="article-dialog-title"
                    className="mt-4 font-heading text-xl font-extrabold leading-snug text-navy sm:text-2xl"
                  >
                    {selectedArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeArticle}
                  aria-label="Tutup artikel"
                  autoFocus
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-navy transition hover:bg-background-light focus:outline-none focus:ring-4 focus:ring-teal/20"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <div
                id="article-dialog-content"
                className="min-h-0 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8"
              >
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p
                    key={index}
                    className="mb-5 text-sm leading-7 text-body last:mb-0 sm:text-base sm:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}
        </dialog>
      </section>

      <section id="kontak" className="bg-background-light py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-teal/20" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                  Hubungi Makerindo
                </p>
                <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-3xl">
                  Punya ide produk? Bangun bersama Makerindo
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/628111516865286"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy transition hover:brightness-95"
                >
                  Hubungi via WhatsApp
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  href="mailto:makerdotindo@gmail.com"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Kirim Email
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
              <SectionHeading
                eyebrow="Form Kontak"
                title="Ceritakan kebutuhan Anda"
                description="Isi formulir berikut untuk menyiapkan pesan melalui email."
              />
              <form
                className="mt-7 space-y-5"
                onSubmit={(event) => {
                  event.preventDefault()
                  const formData = new FormData(event.currentTarget)
                  const name = formData.get('name')
                  const email = formData.get('email')
                  const company = formData.get('company') || '-'
                  const need = formData.get('need')
                  const message = formData.get('message')
                  const subject = `Kebutuhan ${need} - ${name}`
                  const body = [
                    `Nama: ${name}`,
                    `Email: ${email}`,
                    `Perusahaan: ${company}`,
                    `Jenis Kebutuhan: ${need}`,
                    '',
                    'Pesan:',
                    message,
                  ].join('\n')

                  window.location.href = `mailto:makerdotindo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
                }}
              >
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-navy">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-navy">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="mb-2 block text-sm font-semibold text-navy">
                    Perusahaan <span className="font-normal text-muted">(opsional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className="min-h-12 w-full rounded-xl border border-border px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                  />
                </div>
                <div>
                  <label htmlFor="contact-need" className="mb-2 block text-sm font-semibold text-navy">
                    Jenis Kebutuhan
                  </label>
                  <select
                    id="contact-need"
                    name="need"
                    defaultValue=""
                    required
                    className="min-h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-navy outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/10"
                  >
                    <option value="" disabled>
                      Pilih jenis kebutuhan
                    </option>
                    <option>IT Consultant</option>
                    <option>IT Developer</option>
                    <option>Learning Partner</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-navy">
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    minLength="10"
                    required
                    className="w-full resize-y rounded-xl border border-border px-4 py-3 text-sm leading-6 text-navy outline-none transition placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/10"
                  />
                </div>
                <p className="text-xs leading-5 text-muted">
                  Tombol ini membuka aplikasi email Anda. Pesan belum terkirim sampai Anda
                  mengirimkannya dari aplikasi tersebut.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue sm:w-auto"
                >
                  Lanjutkan ke email
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </form>
            </div>

            <aside className="rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-heading text-xl font-bold text-navy">Informasi Kontak</h3>
              <div className="mt-6 space-y-5 text-sm leading-6">
                <div>
                  <h4 className="font-semibold text-navy">Alamat</h4>
                  <address className="mt-1 not-italic text-body">
                    Pesona Ciganitri Blk. A39 Cipagalo, Bojongsoang, Kabupaten Bandung
                  </address>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Email</h4>
                  <a
                    href="mailto:makerdotindo@gmail.com"
                    className="mt-1 inline-block text-blue hover:underline"
                  >
                    makerdotindo@gmail.com
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">WhatsApp</h4>
                  <a
                    href="https://wa.me/628111516865286"
                    className="mt-1 inline-block text-blue hover:underline"
                  >
                    +62 811-151-686-5286
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Website</h4>
                  <a
                    href="https://www.makerindo.co.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-blue hover:underline"
                  >
                    makerindo.co.id
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Media dan Marketplace</h4>
                  <p className="mt-1 text-body">
                    LinkedIn: Makerindo Prima Solusi · Instagram: @makerdotindo · YouTube:
                    Makerindo · Tokopedia: Toko Makerindo Online
                  </p>
                </div>
              </div>
              <iframe
                title="Peta Makerindo di Cipagalo, Bojongsoang, Kabupaten Bandung"
                src="https://www.google.com/maps?q=Pesona+Ciganitri+Blk.+A39+Cipagalo,+Bojongsoang,+Kabupaten+Bandung&output=embed"
                className="mt-7 h-56 w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
