import { NextResponse } from 'next/server'
import { buildDashboardPayload } from '@/lib/game-engine'
import { readJsonFile, writeJsonFile } from '@/lib/server-store'
import type { ActivityItem, SessionInfo, UploadMutationInput, UploadRecord } from '@/types'

export async function POST(request: Request) {
  const payload = (await request.json()) as UploadMutationInput
  if (!payload.sessionToken || !payload.address || !Array.isArray(payload.files) || payload.files.length === 0) {
    return new NextResponse('Invalid upload payload', { status: 400 })
  }

  const sessions = await readJsonFile<SessionInfo[]>('sessions.json', [])
  const session = sessions.find((item) => item.sessionToken === payload.sessionToken && item.address === payload.address)
  if (!session) {
    return new NextResponse('Invalid session', { status: 401 })
  }

  const uploads = await readJsonFile<UploadRecord[]>('uploads.json', [])
  const activity = await readJsonFile<ActivityItem[]>('activity.json', [])

  const stampedFiles = payload.files.map((file) => ({ ...file, address: payload.address }))
  const nextUploads = [...stampedFiles, ...uploads].slice(0, 200)

  const xpGained = payload.files.reduce((sum, item) => sum + item.xpEarned, 0)
  const newActivity: ActivityItem[] = [
    {
      id: `upload-${Date.now()}`,
      title: `Uploaded ${payload.files.length === 1 ? payload.files[0].name : `${payload.files.length} files`}`,
      description: `${Math.round(payload.totalSizeBytes / 1024)} KB synced through local API storage`,
      timeLabel: 'just now',
      type: 'upload',
      xpDelta: xpGained,
    },
  ]

  const nextActivity = [...newActivity, ...activity]
  const nextDashboard = buildDashboardPayload({ address: payload.address, uploads: nextUploads, activity: nextActivity, sessions })
  const completedQuestIds = new Set(nextDashboard.questProgress.map((item) => item.questId))
  const existingBadgeIds = new Set(activity.filter((item) => item.type === 'badge').map((item) => item.title))

  for (const quest of nextDashboard.questProgress) {
    newActivity.push({
      id: `quest-${quest.questId}-${Date.now()}`,
      title: `Completed ${quest.questId}`,
      description: `Quest reward added into today's XP loop (+${quest.xpEarned} XP).`,
      timeLabel: 'just now',
      type: 'quest',
      xpDelta: quest.xpEarned,
    })
  }

  for (const badge of nextDashboard.unlockedBadges) {
    const badgeTitle = `Unlocked ${badge.name}`
    if (existingBadgeIds.has(badgeTitle)) continue
    newActivity.push({
      id: `badge-${badge.id}-${Date.now()}`,
      title: badgeTitle,
      description: `${badge.description} — now feeding social proof inside the product loop.`,
      timeLabel: 'just now',
      type: 'badge',
      xpDelta: 0,
    })
  }

  const currentRank = nextDashboard.leaderboard.find((entry) => entry.isCurrentUser)?.rank
  if (currentRank) {
    newActivity.push({
      id: `social-${currentRank}-${Date.now()}`,
      title: `Leaderboard updated: #${currentRank}`,
      description: `Uploads, quests and XP just moved this wallet inside the local Storage Wars board.`,
      timeLabel: 'just now',
      type: 'social',
      xpDelta: completedQuestIds.size > 0 ? 0 : undefined,
    })
  }

  await writeJsonFile('uploads.json', nextUploads)
  await writeJsonFile('activity.json', [...newActivity, ...activity].slice(0, 100))

  return NextResponse.json({ ok: true, dashboard: nextDashboard })
}
