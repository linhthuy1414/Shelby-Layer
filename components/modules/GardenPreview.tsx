'use client'

import { Leaf, Sparkles } from 'lucide-react'
import { GARDEN_PLANTS } from '@/lib/mock-data'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

const sizeMap = {
  small: 'h-8 w-8 text-base',
  medium: 'h-12 w-12 text-xl',
  large: 'h-16 w-16 text-2xl',
}

const typeGlyph = {
  flower: '✿',
  bush: '⬢',
  tree: '✦',
}

const rarityConfig = {
  common: { card: 'border-white/10 bg-white/5 text-slate-200', dot: 'bg-slate-400', label: 'Common' },
  rare: { card: 'border-blue-400/30 bg-blue-400/8 text-blue-100', dot: 'bg-blue-400', label: 'Rare' },
  epic: { card: 'border-violet-400/30 bg-violet-400/8 text-violet-100', dot: 'bg-violet-400', label: 'Epic' },
}

export function GardenPreview() {
  const gardenHighlights = useGameStore((s) => s.gardenHighlights)
  const totalFiles = useGameStore((s) => s.totalFiles)
  const todayUploads = useGameStore((s) => s.todayUploads)
  const density = Math.min(100, Math.round((totalFiles / 30) * 100))

  return (
    <SectionCard
      eyebrow="Garden"
      title="Your storage garden is growing"
      description="Every file you upload plants something new. Watch your garden evolve with each upload loop."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr,0.6fr]">
        {/* Garden canvas */}
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(79,138,255,0.1),rgba(11,14,20,0.1)_35%,rgba(0,232,122,0.06))]">
          {/* Sky gradient */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-950/30 to-transparent" />
          {/* Ground gradient */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-950/80 to-transparent" />

          {/* Plants */}
          {GARDEN_PLANTS.map((plant) => (
            <div
              key={plant.id}
              className={`absolute flex items-center justify-center rounded-full border border-white/15 shadow-lg backdrop-blur-sm transition-transform hover:scale-110 ${sizeMap[plant.size]} ${plant.isToday ? 'ring-2 ring-orange/40' : ''}`}
              style={{
                left: `${plant.x}%`,
                top: `${plant.y}%`,
                color: plant.color,
                background: `${plant.color}18`,
                transform: 'translate(-50%, -50%)',
              }}
              title={plant.label}
            >
              {typeGlyph[plant.type]}
            </div>
          ))}

          {/* Today badge */}
          {todayUploads > 0 && (
            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1.5 text-xs text-orange backdrop-blur">
              <Sparkles size={11} />
              {todayUploads} new today
            </div>
          )}

          {/* Density meter */}
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur">
            <div className="flex items-center justify-between text-xs text-slate-200">
              <span className="flex items-center gap-1.5"><Leaf size={11} className="text-emerald-400" /> Garden density</span>
              <span className="font-mono text-orange">{density}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-orange-400 transition-all duration-700"
                style={{ width: `${density}%` }}
              />
            </div>
            <p className="mt-1.5 text-[10px] text-muted">{totalFiles} / 30 plants to reach full density</p>
          </div>
        </div>

        {/* Highlights */}
        <div className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">Highlights</p>
          {gardenHighlights.map((item) => {
            const config = rarityConfig[item.rarity]
            return (
              <div key={item.title} className={`rounded-2xl border p-4 ${config.card}`}>
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${config.dot}`} />
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">{config.label}</span>
                </div>
                <div className="mt-2 text-sm font-semibold">{item.title}</div>
                <div className="mt-1 text-xs opacity-75">{item.subtitle}</div>
              </div>
            )
          })}

          {gardenHighlights.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4 text-center text-sm text-muted">
              Upload files to unlock garden highlights
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  )
}
