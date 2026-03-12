import type { Badge, GameState } from '@/types'

interface BadgeDefinition extends Omit<Badge, 'unlockedAt'> {
  condition: (state: GameState) => boolean
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_seed',
    emoji: '🌱',
    name: 'First Seed',
    description: 'Upload your very first file to Shelby',
    condition: (s) => s.totalFiles >= 1,
  },
  {
    id: 'on_fire',
    emoji: '🔥',
    name: 'On Fire',
    description: 'Maintain a 3-day upload streak',
    condition: (s) => s.streak >= 3,
  },
  {
    id: 'powered',
    emoji: '⚡',
    name: 'Powered',
    description: 'Accumulate 100 total XP',
    condition: (s) => s.totalXP >= 100,
  },
  {
    id: 'gardener',
    emoji: '🌿',
    name: 'Gardener',
    description: 'Plant 10 files in your garden',
    condition: (s) => s.totalFiles >= 10,
  },
  {
    id: 'champion',
    emoji: '🏆',
    name: 'Champion',
    description: 'Reach the top 3 in Storage Wars',
    condition: () => false,
  },
  {
    id: 'diamond_hands',
    emoji: '💎',
    name: 'Diamond Hands',
    description: 'Hold a 30-day upload streak',
    condition: (s) => s.streak >= 30,
  },
  {
    id: 'early_adopter',
    emoji: '🚀',
    name: 'Early Adopter',
    description: 'Joined Shelby Grow during early access',
    condition: () => true,
  },
  {
    id: 'forest',
    emoji: '🌳',
    name: 'Forest',
    description: 'Upload 50 files to build a full forest',
    condition: (s) => s.totalFiles >= 50,
  },
]
