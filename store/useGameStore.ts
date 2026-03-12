'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Badge, DashboardPayload, GameState, GardenHighlight, LeaderboardEntry, QuestProgress, UploadedFile, WeeklyGoal } from '@/types'
import { DEFAULT_DASHBOARD } from '@/lib/default-dashboard'

interface GameStore extends GameState {
  todayQuestProgress: QuestProgress[]
  unlockedBadges: Badge[]
  recentUploads: UploadedFile[]
  recentActivity: DashboardPayload['recentActivity']
  leaderboard: LeaderboardEntry[]
  weeklyGoals: WeeklyGoal[]
  gardenHighlights: GardenHighlight[]
  syncFromDashboard: (payload: DashboardPayload) => void
  recordUploadOptimistic: (files: UploadedFile[]) => void
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...DEFAULT_DASHBOARD.stats,
      todayQuestProgress: DEFAULT_DASHBOARD.questProgress,
      unlockedBadges: DEFAULT_DASHBOARD.unlockedBadges,
      recentUploads: DEFAULT_DASHBOARD.recentUploads,
      recentActivity: DEFAULT_DASHBOARD.recentActivity,
      leaderboard: DEFAULT_DASHBOARD.leaderboard,
      weeklyGoals: DEFAULT_DASHBOARD.weeklyGoals,
      gardenHighlights: DEFAULT_DASHBOARD.gardenHighlights,
      syncFromDashboard: (payload) => {
        set({
          ...payload.stats,
          todayQuestProgress: payload.questProgress,
          unlockedBadges: payload.unlockedBadges,
          recentUploads: payload.recentUploads,
          recentActivity: payload.recentActivity,
          leaderboard: payload.leaderboard,
          weeklyGoals: payload.weeklyGoals,
          gardenHighlights: payload.gardenHighlights,
        })
      },
      recordUploadOptimistic: (files) => {
        const xp = files.reduce((sum, item) => sum + item.xpEarned, 0)
        const current = get()
        set({
          recentUploads: [...files, ...current.recentUploads].slice(0, 8),
          totalFiles: current.totalFiles + files.length,
          totalXP: current.totalXP + xp,
          weeklyUploads: current.weeklyUploads + files.length,
          weeklyXP: current.weeklyXP + xp,
          todayUploads: current.todayUploads + files.length,
          todayImages: current.todayImages + files.filter((item) => item.isImage).length,
          lastUploadDate: files[0]?.uploadedAt ?? current.lastUploadDate,
        })
      },
    }),
    {
      name: 'shelby-grow-game',
      partialize: (state) => ({
        streak: state.streak,
        bestStreak: state.bestStreak,
        lastUploadDate: state.lastUploadDate,
        totalFiles: state.totalFiles,
        totalXP: state.totalXP,
        level: state.level,
        weeklyUploads: state.weeklyUploads,
        weeklyXP: state.weeklyXP,
        todayUploads: state.todayUploads,
        todayImages: state.todayImages,
        questsCompleted: state.questsCompleted,
        gardenAge: state.gardenAge,
        streakHistory: state.streakHistory,
        todayQuestProgress: state.todayQuestProgress,
        unlockedBadges: state.unlockedBadges,
        recentUploads: state.recentUploads,
        recentActivity: state.recentActivity,
        leaderboard: state.leaderboard,
        weeklyGoals: state.weeklyGoals,
        gardenHighlights: state.gardenHighlights,
      }),
    }
  )
)
