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

export default SectionHeading
