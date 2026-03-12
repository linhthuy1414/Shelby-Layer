import type { DashboardPayload } from '@/types'
import { BADGES } from '@/lib/badges'
import { GARDEN_HIGHLIGHTS, LEADERBOARD, RECENT_ACTIVITY, RECENT_UPLOADS, WEEKLY_GOALS } from '@/lib/mock-data'

export const DEFAULT_DASHBOARD: DashboardPayload = {
  session: null,
  stats: {
    streak: 7,
    bestStreak: 12,
    lastUploadDate: new Date().toISOString(),
    totalFiles: 24,
    totalXP: 640,
    level: 7,
    weeklyUploads: 24,
    weeklyXP: 810,
    todayUploads: 3,
    todayImages: 1,
    questsCompleted: 3,
    gardenAge: 24,
    streakHistory: [
      { date: 'Thu Mar 06 2026', uploaded: true, filesCount: 2 },
      { date: 'Fri Mar 07 2026', uploaded: true, filesCount: 1 },
      { date: 'Sat Mar 08 2026', uploaded: true, filesCount: 3 },
      { date: 'Sun Mar 09 2026', uploaded: true, filesCount: 2 },
      { date: 'Mon Mar 10 2026', uploaded: true, filesCount: 4 },
      { date: 'Tue Mar 11 2026', uploaded: true, filesCount: 1 },
      { date: 'Wed Mar 12 2026', uploaded: true, filesCount: 3 },
    ],
  },
  questProgress: [
    { questId: 'daily_upload', completedAt: new Date().toISOString(), xpEarned: 20 },
    { questId: 'image_upload', completedAt: new Date().toISOString(), xpEarned: 30 },
    { questId: 'streak_3', completedAt: new Date().toISOString(), xpEarned: 50 },
  ],
  unlockedBadges: [
    { ...BADGES.find((b) => b.id === 'early_adopter')!, unlockedAt: '2026-01-11T09:00:00.000Z' },
    { ...BADGES.find((b) => b.id === 'first_seed')!, unlockedAt: '2026-01-11T09:10:00.000Z' },
    { ...BADGES.find((b) => b.id === 'powered')!, unlockedAt: '2026-02-02T09:10:00.000Z' },
    { ...BADGES.find((b) => b.id === 'gardener')!, unlockedAt: '2026-03-01T09:10:00.000Z' },
  ],
  recentUploads: RECENT_UPLOADS,
  recentActivity: RECENT_ACTIVITY,
  leaderboard: LEADERBOARD,
  weeklyGoals: WEEKLY_GOALS,
  gardenHighlights: GARDEN_HIGHLIGHTS,
}
