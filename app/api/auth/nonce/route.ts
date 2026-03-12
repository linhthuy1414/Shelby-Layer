import { randomUUID } from 'crypto'
import { NextResponse } from 'next/server'
import { createSignInMessage } from '@/lib/wallet-auth'
import { readJsonFile, writeJsonFile } from '@/lib/server-store'
import type { NonceRecord } from '@/types'

export async function POST(request: Request) {
  const { address } = (await request.json()) as { address?: string }

  if (!address) {
    return new NextResponse('Missing wallet address', { status: 400 })
  }

  const nonce = randomUUID()
  const nonces = await readJsonFile<NonceRecord[]>('nonces.json', [])
  const next = [
    ...nonces.filter((item) => item.address !== address),
    { address, nonce, createdAt: new Date().toISOString() },
  ]

  await writeJsonFile('nonces.json', next)

  return NextResponse.json({
    nonce,
    message: createSignInMessage({ address, nonce }),
    walletProviderHint: 'Petra / Aptos-compatible / demo-safe fallback',
  })
}
