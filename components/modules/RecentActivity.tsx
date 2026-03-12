'use client'

import { Activity, Badge, Flame, Upload, Users } from 'lucide-react'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

const typeConfig = {
  upload: { icon: Upload, color: 'text-blue-400', bg: 'bg-blue-500/15 border-blue-400/20', label: 'Upload' },
  quest: { icon: Flame, color: 'text-orange', bg: 'bg-orange-500/15 border-orange-400/20', label: 'Quest' },
  badge: { icon: Badge, color: 'text-purple-400', bg: 'bg-purple-500/15 border-purple-400/20', label: 'Badge' },
  social: { icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-400/20', label: 'Social' },
}

export function RecentActivity() {
  const recentActivity = useGameStore((s) => s.recentActivity)

  return (
    <SectionCard
      eyebrow="Activity"
      title="Recent events"
      description="Everything that's happened in your storage loop — uploads, quests, badges and rank changes."
    >
      {recentActivity.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center text-muted">
          <Activity size={28} className="opacity-40" />
          <p className="text-sm">No activity yet. Start by uploading a file.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {recentActivity.map((item, index) => {
            const config = typeConfig[item.type]
            const Icon = config.icon
            return (
              <div
                key={item.id}
                className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/15 p-4 transition-all hover:bg-black/25"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${config.bg}`}>
                  <Icon size={14} className={config.color} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm font-medium text-white">{item.title}</p>
                    {item.xpDelta !== undefined && item.xpDelta > 0 && (
                      <span className="shrink-0 rounded-full bg-orange-500/15 px-2 py-0.5 text-xs font-mono text-orange">
                        +{item.xpDelta} XP
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted line-clamp-2">{item.description}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${config.bg} ${config.color}`}>
                      {config.label}
                    </span>
                    <span>·</span>
                    <span>{item.timeLabel}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </SectionCard>
  )
}
