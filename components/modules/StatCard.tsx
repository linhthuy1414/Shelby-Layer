interface StatCardProps {
  label: string
  value: string
  hint: string
  accent?: 'orange' | 'blue' | 'green' | 'purple'
  delta?: string
}

const accentMap = {
  orange: { border: 'border-orange-400/20', glow: 'bg-orange-500/8', text: 'text-orange', bar: 'from-orange-400 to-orange-600', dot: 'bg-orange-400' },
  blue: { border: 'border-blue-400/20', glow: 'bg-blue-500/8', text: 'text-blue-400', bar: 'from-blue-400 to-blue-600', dot: 'bg-blue-400' },
  green: { border: 'border-emerald-400/20', glow: 'bg-emerald-500/8', text: 'text-emerald-400', bar: 'from-emerald-400 to-emerald-600', dot: 'bg-emerald-400' },
  purple: { border: 'border-purple-400/20', glow: 'bg-purple-500/8', text: 'text-purple-400', bar: 'from-purple-400 to-purple-600', dot: 'bg-purple-400' },
}

export function StatCard({ label, value, hint, accent = 'orange', delta }: StatCardProps) {
  const colors = accentMap[accent]
  return (
    <div className={`relative overflow-hidden rounded-3xl border p-5 backdrop-blur transition-all hover:scale-[1.02] ${colors.border} ${colors.glow}`}>
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/3 to-transparent" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
          {delta && (
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${colors.text} bg-current/10`}>
              {delta}
            </span>
          )}
        </div>
        <div className={`mt-3 text-3xl font-bold tracking-tight ${colors.text}`}>{value}</div>
        <p className="mt-2 text-xs leading-relaxed text-muted">{hint}</p>
        <div className={`mt-4 h-0.5 w-8 rounded-full ${colors.dot}`} />
      </div>
    </div>
  )
}
