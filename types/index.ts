export interface User {
  address: string
  displayName: string
  joinedAt: string
}

export interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  uploadedAt: string
  blobId?: string
  txHash?: string
  isImage: boolean
  xpEarned: number
}

export interface UploadRecord extends UploadedFile {
  address: string
}

export interface DayStreak {
  date: string
  uploaded: boolean
  filesCount: number
}

export interface GameState {
  streak: number
  bestStreak: number
  lastUploadDate: string | null
  totalFiles: number
  totalXP: number
  level: number
  weeklyUploads: number
  weeklyXP: number
  todayUploads: number
  todayImages: number
  questsCompleted: number
  gardenAge: number
  streakHistory: DayStreak[]
}

export type QuestId = 'daily_upload' | 'image_upload' | 'streak_3' | 'power_upload'

export interface Quest {
  id: QuestId
  icon: string
  iconColor: 'orange' | 'blue' | 'purple' | 'green'
  name: string
  description: string
  xpReward: number
  target: number
  progressKey: keyof GameState
}

export interface QuestProgress {
  questId: QuestId
  completedAt: string
  xpEarned: number
}

export type BadgeId = 'first_seed' | 'on_fire' | 'powered' | 'gardener' | 'champion' | 'diamond_hands' | 'early_adopter' | 'forest'

export interface Badge {
  id: BadgeId
  emoji: string
  name: string
  description: string
  unlockedAt?: string
}

export type PlantType = 'bush' | 'tree' | 'flower'
export type PlantSize = 'small' | 'medium' | 'large'

export interface Plant {
  id: string
  type: PlantType
  size: PlantSize
  x: number
  y: number
  color: string
  isToday: boolean
  uploadedAt: string
  label?: string
}

export interface LeaderboardEntry {
  rank: number
  address: string
  displayName: string
  weeklyUploads: number
  weeklyXP: number
  streak: number
  badge?: string
  isCurrentUser?: boolean
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  timeLabel: string
  type: 'upload' | 'quest' | 'badge' | 'social'
  xpDelta?: number
}

export interface GardenHighlight {
  title: string
  subtitle: string
  rarity: 'common' | 'rare' | 'epic'
}

export interface UserProfileSummary {
  name: string
  handle: string
  title: string
  tagline: string
  joinedAt: string
  region: string
  storageTier: string
}

export interface WeeklyGoal {
  label: string
  progress: number
  total: number
}

export interface UploadState {
  files: UploadedFile[]
  isUploading: boolean
  uploadProgress: number
  error: string | null
}

export interface ShelbyUploadResult {
  blobId: string
  txHash: string
  size: number
  name: string
}

export interface ShelbyConfig {
  rpcUrl: string
  network: 'shelbynet' | 'mainnet'
  aptosNodeUrl: string
}

export interface SessionInfo {
  id: string
  address: string
  walletProvider: string
  mode: 'wallet-signature' | 'demo'
  sessionToken: string
  createdAt: string
  signaturePreview?: string
}

export interface NonceRecord {
  address: string
  nonce: string
  createdAt: string
}

export interface DashboardPayload {
  session: SessionInfo | null
  stats: GameState
  questProgress: QuestProgress[]
  unlockedBadges: Badge[]
  recentUploads: UploadedFile[]
  recentActivity: ActivityItem[]
  leaderboard: LeaderboardEntry[]
  weeklyGoals: WeeklyGoal[]
  gardenHighlights: GardenHighlight[]
}

export interface UploadMutationInput {
  sessionToken: string
  address: string
  files: UploadRecord[]
  totalSizeBytes: number
  hasImage: boolean
}

export interface AuthNonceResponse {
  nonce: string
  message: string
  walletProviderHint: string
}

export interface WalletChallenge {
  nonce: string
  message: string
  requestedAt: string
}

export interface SessionLookupResponse {
  session: SessionInfo | null
}

export type AuthPhase = 'idle' | 'requesting-nonce' | 'awaiting-signature' | 'creating-session' | 'connected' | 'error'
