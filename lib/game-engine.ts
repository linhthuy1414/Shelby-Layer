import { formatDistanceToNowStrict, isSameDay, parseISO, startOfDay, subDays } from 'date-fns'
import { BADGES } from '@/lib/badges'
import { DEFAULT_DASHBOARD } from '@/lib/default-dashboard'
import { GARDEN_HIGHLIGHTS, LEADERBOARD as BASE_LEADERBOARD, PROFILE } from '@/lib/mock-data'
import { QUESTS } from '@/lib/quests'
import type { ActivityItem, DashboardPayload, DayStreak, GardenHighlight, LeaderboardEntry, QuestProgress, SessionInfo, UploadRecord, WeeklyGoal } from '@/types'

function calculateLevel(totalXP: number) {
  return Math.max(1, Math.floor(totalXP / 100) + 1)
}

function formatActivityTimeLabel(dateIso: string) {
  return formatDistanceToNowStrict(parseISO(dateIso), { addSuffix: true })
}

function buildStreakHistory(addressUploads: UploadRecord[]): DayStreak[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = subDays(startOfDay(new Date()), 6 - index)
    const filesForDay = addressUploads.filter((item) => isSameDay(parseISO(item.uploadedAt), date))
    return {
      date: date.toDateString(),
      uploaded: filesForDay.length > 0,
      filesCount: filesForDay.length,
    }
  })
}

function calculateStreak(history: DayStreak[]) {
  let streak = 0
  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (!history[index].uploaded) break
    streak += 1
  }
  return streak
}

function buildQuestProgress(stats: DashboardPayload['stats']): QuestProgress[] {
  return QUESTS.filter((quest) => {
    const currentValue = stats[quest.progressKey] as number
    return currentValue >= quest.target
  }).map((quest) => ({
    questId: quest.id,
    completedAt: new Date().toISOString(),
    xpEarned: quest.xpReward,
  }))
}

function buildWeeklyGoals(stats: DashboardPayload['stats']): WeeklyGoal[] {
  return [
    { label: 'Hold a 7-day streak', progress: Math.min(stats.streak, 7), total: 7 },
    { label: 'Upload 10 files this week', progress: Math.min(stats.weeklyUploads, 10), total: 10 },
    { label: 'Earn 900 XP this week', progress: Math.min(stats.weeklyXP, 900), total: 900 },
  ]
}

function buildGardenHighlights(stats: DashboardPayload['stats']): GardenHighlight[] {
  const dynamic: GardenHighlight[] = []
  if (stats.todayUploads > 0) dynamic.push({ title: 'New sprouts today', subtitle: `${stats.todayUploads} file${stats.todayUploads > 1 ? 's' : ''} just added to your garden`, rarity: 'rare' })
  if (stats.todayImages > 0) dynamic.push({ title: 'Image bloom', subtitle: `${stats.todayImages} image${stats.todayImages > 1 ? 's' : ''} creating a new color patch in your garden`, rarity: 'common' })
  if (stats.totalFiles >= 10) dynamic.push({ title: 'Archive canopy', subtitle: 'Garden is dense enough to see your full storage history', rarity: 'epic' })
  if (stats.streak >= 7) dynamic.push({ title: 'Week warrior', subtitle: '7-day streak — your garden is thriving', rarity: 'epic' })
  if (stats.totalXP >= 500) dynamic.push({ title: 'XP forest', subtitle: `${stats.totalXP} XP total — deep roots in Shelby`, rarity: 'rare' })
  return [...dynamic, ...GARDEN_HIGHLIGHTS].slice(0, 3)
}

function buildLeaderboard(allUploads: UploadRecord[], address?: string): LeaderboardEntry[] {
  const aggregated = new Map<string, { uploads: number; xp: number; streak: number }>()

  for (const upload of allUploads) {
    const current = aggregated.get(upload.address) ?? { uploads: 0, xp: 0, streak: 1 }
    current.uploads += 1
    current.xp += upload.xpEarned
    current.streak = Math.max(current.streak, Math.min(30, current.uploads))
    aggregated.set(upload.address, current)
  }

  const dynamic = Array.from(aggregated.entries()).map(([wallet, value], index) => ({
    rank: index + 1,
    address: `${wallet.slice(0, 6)}...${wallet.slice(-4)}`,
    displayName: wallet === address ? PROFILE.name : `Grower ${wallet.slice(-4)}`,
    weeklyUploads: value.uploads,
    weeklyXP: value.xp,
    streak: value.streak,
    badge: value.xp > 1000 ? '👑' : value.xp > 500 ? '⚡' : '🌱',
    isCurrentUser: wallet === address,
  }))

  const merged = [...dynamic, ...BASE_LEADERBOARD.filter((entry) => !dynamic.some((item) => item.address === entry.address))]
    .sort((a, b) => b.weeklyXP - a.weeklyXP || b.weeklyUploads - a.weeklyUploads)
    .slice(0, 5)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))

  return merged.map((entry) => ({
    ...entry,
    isCurrentUser: address ? entry.isCurrentUser || entry.displayName === PROFILE.name : entry.isCurrentUser,
  }))
}

function buildUnlockedBadges(stats: DashboardPayload['stats']) {
  return BADGES.filter((badge) => badge.condition(stats)).map((badge) => ({
    ...badge,
    unlockedAt: new Date().toISOString(),
  }))
}

function buildRecentActivity(activity: ActivityItem[], addressUploads: UploadRecord[]) {
  const uploadActivity = addressUploads.slice(0, 3).map((upload) => ({
    id: `activity-upload-${upload.id}`,
    title: `Uploaded ${upload.name}`,
    description: `${Math.round(upload.size / 1024)} KB synced into the Shelby loop`,
    timeLabel: formatActivityTimeLabel(upload.uploadedAt),
    type: 'upload' as const,
    xpDelta: upload.xpEarned,
  }))

  return [...activity, ...uploadActivity]
    .sort((a, b) => a.id < b.id ? 1 : -1)
    .slice(0, 8)
}

export function buildDashboardPayload(params: {
  address?: string
  uploads: UploadRecord[]
  activity: ActivityItem[]
  sessions: SessionInfo[]
}): DashboardPayload {
  const { address, uploads, activity, sessions } = params
  const session = address ? sessions.find((item) => item.address === address) ?? null : null
  const addressUploads = address ? uploads.filter((item) => item.address === address) : []

  if (!address || addressUploads.length === 0) {
    return {
      ...DEFAULT_DASHBOARD,
      session,
      leaderboard: buildLeaderboard(uploads, address),
      weeklyGoals: DEFAULT_DASHBOARD.weeklyGoals,
      gardenHighlights: DEFAULT_DASHBOARD.gardenHighlights,
    }
  }

  const now = new Date()
  const todayUploadsList = addressUploads.filter((item) => isSameDay(parseISO(item.uploadedAt), now))
  const sevenDaysAgo = subDays(now, 6)
  const weeklyUploadsList = addressUploads.filter((item) => parseISO(item.uploadedAt) >= sevenDaysAgo)
  const streakHistory = buildStreakHistory(addressUploads)
  const streak = Math.max(1, calculateStreak(streakHistory))
  const totalXP = addressUploads.reduce((sum, item) => sum + item.xpEarned, 0)

  const stats: DashboardPayload['stats'] = {
    streak,
    bestStreak: Math.max(DEFAULT_DASHBOARD.stats.bestStreak, streak),
    lastUploadDate: addressUploads[0]?.uploadedAt ?? null,
    totalFiles: addressUploads.length,
    totalXP,
    level: calculateLevel(totalXP),
    weeklyUploads: weeklyUploadsList.length,
    weeklyXP: weeklyUploadsList.reduce((sum, item) => sum + item.xpEarned, 0),
    todayUploads: todayUploadsList.length,
    todayImages: todayUploadsList.filter((item) => item.isImage).length,
    questsCompleted: 0,
    gardenAge: addressUploads.length,
    streakHistory,
  }

  const questProgress = buildQuestProgress(stats)
  stats.questsCompleted = questProgress.length

  const leaderboard = buildLeaderboard(uploads, address)
  const topRank = leaderboard.find((entry) => entry.isCurrentUser)?.rank
  const socialActivity: ActivityItem[] = topRank
    ? [{ id: `social-rank-${topRank}`, title: `Holding rank #${topRank} on Storage Wars`, description: 'XP, uploads and streak are feeding directly into the local leaderboard.', timeLabel: 'just now', type: 'social', xpDelta: 0 }]
    : []

  return {
    session,
    stats,
    questProgress,
    unlockedBadges: buildUnlockedBadges(stats),
    recentUploads: addressUploads.slice(0, 8),
    recentActivity: [...socialActivity, ...buildRecentActivity(activity, addressUploads)].slice(0, 8),
    leaderboard,
    weeklyGoals: buildWeeklyGoals(stats),
    gardenHighlights: buildGardenHighlights(stats),
  }
}
