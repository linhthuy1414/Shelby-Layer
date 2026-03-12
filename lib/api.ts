import type { AuthNonceResponse, DashboardPayload, SessionInfo, SessionLookupResponse, UploadRecord } from '@/types'

async function parseJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'Request failed')
  }
  return response.json() as Promise<T>
}

export async function fetchDashboard(address?: string) {
  const query = address ? `?address=${encodeURIComponent(address)}` : ''
  const response = await fetch(`/api/dashboard${query}`, { cache: 'no-store' })
  return parseJson<DashboardPayload>(response)
}

export async function createNonce(address: string) {
  const response = await fetch('/api/auth/nonce', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address }),
  })
  return parseJson<AuthNonceResponse>(response)
}

export async function createSession(payload: { address: string; walletProvider: string; signature?: string; mode: 'wallet-signature' | 'demo' }) {
  const response = await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseJson<{ session: SessionInfo }>(response)
}

export async function getSession(sessionToken: string) {
  const response = await fetch(`/api/auth/session?sessionToken=${encodeURIComponent(sessionToken)}`, { cache: 'no-store' })
  return parseJson<SessionLookupResponse>(response)
}

export async function deleteSession(sessionToken: string) {
  const response = await fetch('/api/auth/session', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionToken }),
  })
  return parseJson<{ ok: true }>(response)
}

export async function createUpload(payload: {
  sessionToken: string
  address: string
  files: UploadRecord[]
  totalSizeBytes: number
  hasImage: boolean
}) {
  const response = await fetch('/api/uploads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseJson<{ ok: true }>(response)
}
