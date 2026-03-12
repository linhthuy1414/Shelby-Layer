import type { Quest } from '@/types'

export const QUESTS: Quest[] = [
  {
    id: 'daily_upload',
    icon: '📁',
    iconColor: 'orange',
    name: 'First Upload',
    description: 'Upload any file today to keep the loop alive',
    xpReward: 20,
    target: 1,
    progressKey: 'todayUploads',
  },
  {
    id: 'image_upload',
    icon: '📸',
    iconColor: 'blue',
    name: 'Image Keeper',
    description: 'Upload at least one image file today',
    xpReward: 30,
    target: 1,
    progressKey: 'todayImages',
  },
  {
    id: 'streak_3',
    icon: '🔥',
    iconColor: 'purple',
    name: 'Streak Keeper',
    description: 'Maintain a 3-day upload streak',
    xpReward: 50,
    target: 3,
    progressKey: 'streak',
  },
  {
    id: 'power_upload',
    icon: '⚡',
    iconColor: 'green',
    name: 'Power Stasher',
    description: 'Upload 3 or more files in a single day',
    xpReward: 40,
    target: 3,
    progressKey: 'todayUploads',
  },
]
