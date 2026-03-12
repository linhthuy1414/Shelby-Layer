'use client'

import { useGameStore } from '@/store/useGameStore'
import { isSameDay, subDays, format } from 'date-fns'
import { Zap } from 'lucide-react'

export function StreakCard() {
  const { streak, bestStreak, streakHistory, totalXP, level } = useGameStore()

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const dateStr = date.toDateString()
    const history = streakHistory.find((h) => h.date === dateStr)
    const isToday = isSameDay(date, new Date())
    return {
      label: format(date, 'EEE')[0],
      fullLabel: format(date, 'EEE'),
      uploaded: history?.uploaded ?? false,
      filesCount: history?.filesCount ?? 0,
      isToday,
    }
  })

  const xpToNextLevel = (level * 100) - totalXP
  const levelProgress = Math.min(100, Math.round(((totalXP % 100) / 100) * 100))

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Daily Streak</p>
        <div className="flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs text-orange">
          <Zap size={11} /> Active
        </div>
      </div>

      {/* Streak number */}
      <div className="mb-6 flex items-end gap-4">
        <div>
          <div className="text-6xl font-bold leading-none text-orange">{streak}</div>
          <p className="mt-2 text-sm text-muted">days in a row</p>
        </div>
        <div className="mb-1 ml-auto text-right">
          <div className="text-2xl font-bold text-white">Lvl {level}</div>
          <p className="mt-1 text-xs text-muted">{xpToNextLevel > 0 ? `${xpToNextLevel} XP to next` : 'Max level!'}</p>
        </div>
      </div>

      {/* Level progress bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs text-muted">
          <span>Level progress</span>
          <span className="font-mono text-slate-300">{levelProgress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-400 transition-all duration-700"
            style={{ width: `${levelProgress}%` }}
          />
        </div>
      </div>

      {/* 7-day dots */}
      <div className="flex justify-between gap-1">
        {last7Days.map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              title={`${day.fullLabel}: ${day.filesCount} file${day.filesCount !== 1 ? 's' : ''}`}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                day.uploaded
                  ? 'bg-orange text-black shadow-[0_0_12px_rgba(255,106,0,0.5)]'
                  : day.isToday
                    ? 'border-2 border-orange text-orange'
                    : 'bg-white/8 text-muted'
              }`}
            >
              {day.uploaded ? '✓' : day.label}
            </div>
            <span className={`text-[9px] ${day.isToday ? 'text-orange' : 'text-muted'}`}>
              {day.isToday ? 'Today' : day.fullLabel}
            </span>
          </div>
        ))}
      </div>

      {/* Best streak */}
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
        <span className="text-xs text-muted">Personal best</span>
        <span className="font-mono text-sm font-bold text-white">🏅 {bestStreak} days</span>
      </div>

      <p className="mt-4 text-center text-xs text-muted">
        {streak === 0 ? '👋 Upload a file to start your streak!' : '🔥 Keep it going — upload something today!'}
      </p>
    </div>
  )
}
