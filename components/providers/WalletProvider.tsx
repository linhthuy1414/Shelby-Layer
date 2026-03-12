'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createNonce, createSession, deleteSession, getSession } from '@/lib/api'
import { createRequestedChallenge, createWalletAdapter, maskAddress } from '@/lib/wallet-auth'
import type { AuthPhase, SessionInfo, WalletChallenge } from '@/types'

interface WalletContextValue {
  connected: boolean
  account: { address: string } | null
  providerLabel: string
  authMode: 'wallet-signature' | 'demo'
  session: SessionInfo | null
  authPhase: AuthPhase
  challenge: WalletChallenge | null
  connect: () => Promise<void>
  disconnect: () => Promise<void>
}

const WalletContext = createContext<WalletContextValue | null>(null)
const SESSION_STORAGE_KEY = 'shelby-grow-session'

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const adapter = useMemo(() => createWalletAdapter(), [])
  const [session, setSession] = useState<SessionInfo | null>(null)
  const [challenge, setChallenge] = useState<WalletChallenge | null>(null)
  const [authPhase, setAuthPhase] = useState<AuthPhase>('idle')

  useEffect(() => {
    let active = true
    const restore = async () => {
      const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
      if (!raw) return

      try {
        const cached = JSON.parse(raw) as SessionInfo
        const result = await getSession(cached.sessionToken)
        if (!active) return

        if (result.session) {
          setSession(result.session)
          setAuthPhase('connected')
        } else {
          window.localStorage.removeItem(SESSION_STORAGE_KEY)
        }
      } catch {
        window.localStorage.removeItem(SESSION_STORAGE_KEY)
      }
    }

    void restore()
    return () => {
      active = false
    }
  }, [])

  const value = useMemo<WalletContextValue>(() => ({
    connected: Boolean(session),
    account: session ? { address: session.address } : null,
    providerLabel: adapter.status.providerLabel,
    authMode: session?.mode ?? (adapter.status.ready && adapter.status.supportsSignMessage ? 'wallet-signature' : 'demo'),
    session,
    authPhase,
    challenge,
    connect: async () => {
      try {
        setAuthPhase('requesting-nonce')
        const account = await adapter.connect()
        const nonceResponse = await createNonce(account.address)
        const nextChallenge = createRequestedChallenge(nonceResponse)
        setChallenge(nextChallenge)

        setAuthPhase('awaiting-signature')
        const proof = await adapter.signIn(nextChallenge)

        setAuthPhase('creating-session')
        const response = await createSession({
          address: account.address,
          walletProvider: adapter.status.providerLabel,
          mode: proof.mode,
          signature: proof.signature,
        })

        setSession(response.session)
        setAuthPhase('connected')
        setChallenge(nextChallenge)
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(response.session))
      } catch (error) {
        console.error('[WalletProvider] connect failed', error)
        setAuthPhase('error')
      }
    },
    disconnect: async () => {
      if (session?.sessionToken) {
        await deleteSession(session.sessionToken)
      }
      setSession(null)
      setChallenge(null)
      setAuthPhase('idle')
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
    },
  }), [adapter, authPhase, challenge, session])

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider')
  }
  return context
}

export { maskAddress }
