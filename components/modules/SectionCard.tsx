interface SectionCardProps {
  eyebrow?: string
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function SectionCard({ eyebrow, title, description, children, className = '' }: SectionCardProps) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange mb-2">{eyebrow}</p>
      )}
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-muted leading-relaxed">{description}</p>
      )}
      <div className="mt-5">{children}</div>
    </div>
  )
}
