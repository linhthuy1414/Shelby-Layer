import type { AuthNonceResponse, SessionInfo, WalletChallenge } from '@/types'

export type WalletProviderId = 'petra' | 'aptos-compatible' | 'demo'

export interface WalletAccountInfo {
  address: string
  publicKey?: string
}

export interface WalletAdapterStatus {
  ready: boolean
  providerId: WalletProviderId
  providerLabel: string
  supportsSignMessage: boolean
  isDemo: boolean
}

export interface BrowserAptosProvider {
  isPetra?: boolean
  account?: () => Promise<{ address: string; publicKey?: string }>
  connect?: () => Promise<{ address: string; publicKey?: string }>
  signMessage?: (input: { message: string; nonce?: string }) => Promise<{ signature?: string; fullMessage?: string }>
}

export interface WalletAdapter {
  status: WalletAdapterStatus
  connect: () => Promise<WalletAccountInfo>
  signIn: (challenge: WalletChallenge) => Promise<{ signature?: string; mode: SessionInfo['mode'] }>
}

function getBrowserProvider(): BrowserAptosProvider | null {
  if (typeof window === 'undefined') return null
  return ((window as Window & { aptos?: BrowserAptosProvider }).aptos ?? null)
}

export function getWalletReadiness(): WalletAdapterStatus {
  const maybeProvider = getBrowserProvider()
  if (maybeProvider) {
    return {
      ready: true,
      providerId: maybeProvider.isPetra ? 'petra' : 'aptos-compatible',
      providerLabel: maybeProvider.isPetra ? 'Petra' : 'Aptos-compatible wallet',
      supportsSignMessage: typeof maybeProvider.signMessage === 'function',
      isDemo: false,
    }
  }

  return {
    ready: false,
    providerId: 'demo',
    providerLabel: 'Demo wallet',
    supportsSignMessage: false,
    isDemo: true,
  }
}

export function createSignInMessage(params: { address: string; nonce: string; appName?: string }) {
  const appName = params.appName ?? 'Shelby Grow'
  return `${appName} sign-in\nAddress: ${params.address}\nNonce: ${params.nonce}\nPurpose: Create a local session for storage streak, XP, quests, uploads and leaderboard sync.\nNote: Demo-safe flow. Signature verification can be swapped in later.`
}

export function maskAddress(address: string) {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

function createDemoAddress() {
  const seed = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID().replace(/-/g, '') : `${Date.now()}`
  return `0x${seed.slice(0, 16).padEnd(16, '7')}`
}

export function createWalletAdapter(): WalletAdapter {
  const provider = getBrowserProvider()
  const status = getWalletReadiness()

  if (provider && (provider.connect || provider.account)) {
    return {
      status,
      connect: async () => {
        const account = provider.account ? await provider.account().catch(() => null) : null
        if (account?.address) return { address: account.address, publicKey: account.publicKey }
        if (!provider.connect) throw new Error('Wallet found but connect() is unavailable')
        const connected = await provider.connect()
        if (!connected?.address) throw new Error('Wallet did not return an address')
        return { address: connected.address, publicKey: connected.publicKey }
      },
      signIn: async (challenge) => {
        if (provider.signMessage) {
          const signed = await provider.signMessage({ message: challenge.message, nonce: challenge.nonce })
          return {
            signature: signed.signature ?? signed.fullMessage ?? 'wallet-signature-collected',
            mode: 'wallet-signature',
          }
        }

        return { signature: undefined, mode: 'demo' }
      },
    }
  }

  return {
    status,
    connect: async () => ({ address: createDemoAddress() }),
    signIn: async () => ({ signature: 'demo-session-proof', mode: 'demo' }),
  }
}

export function createRequestedChallenge(response: AuthNonceResponse): WalletChallenge {
  return {
    nonce: response.nonce,
    message: response.message,
    requestedAt: new Date().toISOString(),
  }
}
