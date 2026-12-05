import projects from '../data/projects.json'

function StatisticsSection() {
  return (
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
  )
}

export default StatisticsSection
