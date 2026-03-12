import type {
  ActivityItem,
  GardenHighlight,
  LeaderboardEntry,
  Plant,
  UploadedFile,
  UserProfileSummary,
} from '@/types'

export const PROFILE: UserProfileSummary = {
  name: 'Nora Vale',
  handle: '@seedkeeper',
  title: 'Level 8 Archive Ranger',
  tagline: 'Turning file storage into a daily ritual on Shelby.',
  joinedAt: '2026-01-11',
  region: 'Shelbynet Early Access',
  storageTier: 'Explorer Tier',
}

export const RECENT_UPLOADS: UploadedFile[] = [
  { id: 'upl-1', name: 'brand-assets-q1.zip', size: 42 * 1024 * 1024, type: 'application/zip', uploadedAt: '2026-03-12T18:10:00.000Z', blobId: '0xf91ab34ce8d1a1', txHash: '0x81ab34ce8d1a119ffac2', isImage: false, xpEarned: 430 },
  { id: 'upl-2', name: 'pitch-cover.png', size: 2_480_000, type: 'image/png', uploadedAt: '2026-03-12T12:24:00.000Z', blobId: '0x7bf2d08adcc921', txHash: '0x72f2d08adcc921ff0ab2', isImage: true, xpEarned: 34 },
  { id: 'upl-3', name: 'ops-notes.md', size: 86_400, type: 'text/markdown', uploadedAt: '2026-03-11T20:30:00.000Z', blobId: '0x2cd9911bbca8f2', txHash: '0x30d9911bbca8f2e8bd41', isImage: false, xpEarned: 10 },
  { id: 'upl-4', name: 'demo-recording.mov', size: 128 * 1024 * 1024, type: 'video/quicktime', uploadedAt: '2026-03-10T09:12:00.000Z', blobId: '0x5aa7820f4bd1c0', txHash: '0x99a7820f4bd1c0a317ff', isImage: false, xpEarned: 1320 },
]

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, address: '0x18a9...91e2', displayName: 'Blobzilla', weeklyUploads: 41, weeklyXP: 1420, streak: 15, badge: '👑' },
  { rank: 2, address: '0x08cd...44fa', displayName: 'Shelfmage', weeklyUploads: 33, weeklyXP: 1180, streak: 12, badge: '⚔️' },
  { rank: 3, address: '0x91ca...e801', displayName: 'TreeHash', weeklyUploads: 29, weeklyXP: 960, streak: 9, badge: '🌲' },
  { rank: 4, address: '0x72dd...db29', displayName: 'Nora Vale', weeklyUploads: 24, weeklyXP: 810, streak: 7, badge: '🌱', isCurrentUser: true },
  { rank: 5, address: '0x3ab4...a781', displayName: 'ColdVault', weeklyUploads: 20, weeklyXP: 730, streak: 5, badge: '🧊' },
]

export const GARDEN_PLANTS: Plant[] = [
  { id: 'p1', type: 'flower', size: 'small', x: 10, y: 72, color: '#ff9a3c', isToday: true, uploadedAt: '2026-03-12T18:10:00.000Z', label: 'Quest Bloom' },
  { id: 'p2', type: 'bush', size: 'medium', x: 24, y: 58, color: '#00e87a', isToday: true, uploadedAt: '2026-03-12T12:24:00.000Z', label: 'Screenshot Bush' },
  { id: 'p3', type: 'tree', size: 'large', x: 43, y: 42, color: '#4f8aff', isToday: false, uploadedAt: '2026-03-10T09:12:00.000Z', label: 'Archive Oak' },
  { id: 'p4', type: 'flower', size: 'small', x: 61, y: 67, color: '#a855f7', isToday: false, uploadedAt: '2026-03-09T14:00:00.000Z', label: 'Badge Iris' },
  { id: 'p5', type: 'bush', size: 'medium', x: 78, y: 55, color: '#00e87a', isToday: false, uploadedAt: '2026-03-08T11:20:00.000Z', label: 'Starter Grove' },
]

export const GARDEN_HIGHLIGHTS: GardenHighlight[] = [
  { title: 'Archive Oak', subtitle: 'Grown from a file over 100MB', rarity: 'epic' },
  { title: 'Quest Bloom', subtitle: 'Sprouted after completing a daily quest', rarity: 'rare' },
  { title: 'Starter Grove', subtitle: 'Your first cluster of the week', rarity: 'common' },
]

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: 'a1', title: 'Uploaded brand-assets-q1.zip', description: '42 MB package synced to Shelbynet prototype', timeLabel: '12 minutes ago', type: 'upload', xpDelta: 430 },
  { id: 'a2', title: 'Completed Power Stasher', description: '3 files uploaded today — bonus XP claimed', timeLabel: '18 minutes ago', type: 'quest', xpDelta: 40 },
  { id: 'a3', title: 'Unlocked Powered badge', description: 'Total XP crossed 100 — new tier opened', timeLabel: 'Today', type: 'badge', xpDelta: 0 },
  { id: 'a4', title: 'Climbed to #4 on Storage Wars', description: '150 XP away from top 3 this week', timeLabel: 'This morning', type: 'social', xpDelta: 0 },
]

export const WEEKLY_GOALS = [
  { label: 'Hold a 7-day streak', progress: 5, total: 7 },
  { label: 'Upload 10 files this week', progress: 6, total: 10 },
  { label: 'Earn 900 XP this week', progress: 640, total: 900 },
]
