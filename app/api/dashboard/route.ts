import { NextResponse } from 'next/server'
import { buildDashboardPayload } from '@/lib/game-engine'
import { readJsonFile } from '@/lib/server-store'
import type { ActivityItem, SessionInfo, UploadRecord } from '@/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const address = searchParams.get('address') ?? undefined

  const uploads = await readJsonFile<UploadRecord[]>('uploads.json', [])
  const activity = await readJsonFile<ActivityItem[]>('activity.json', [])
  const sessions = await readJsonFile<SessionInfo[]>('sessions.json', [])

  return NextResponse.json(buildDashboardPayload({ address, uploads, activity, sessions }))
}
