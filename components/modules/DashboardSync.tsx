'use client'

import { useEffect } from 'react'
import { fetchDashboard } from '@/lib/api'
import { useWallet } from '@/components/providers/WalletProvider'
import { useGameStore } from '@/store/useGameStore'

export function DashboardSync() {
  const { account } = useWallet()
  const syncFromDashboard = useGameStore((s) => s.syncFromDashboard)

  useEffect(() => {
    let active = true
    const run = async () => {
      try {
        const payload = await fetchDashboard(account?.address)
        if (active) syncFromDashboard(payload)
      } catch (error) {
        console.error('[DashboardSync] Failed to fetch dashboard', error)
      }
    }

    void run()
    return () => {
      active = false
    }
  }, [account?.address, syncFromDashboard])

  return null
}
