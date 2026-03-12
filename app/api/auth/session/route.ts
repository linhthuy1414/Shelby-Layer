import { randomUUID } from 'crypto'
import { NextResponse } from 'next/server'
import { readJsonFile, writeJsonFile } from '@/lib/server-store'
import type { NonceRecord, SessionInfo } from '@/types'

const NONCE_TTL_MS = 10 * 60 * 1000

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sessionToken = searchParams.get('sessionToken')

  if (!sessionToken) {
    return new NextResponse('Missing session token', { status: 400 })
  }

  const sessions = await readJsonFile<SessionInfo[]>('sessions.json', [])
  const session = sessions.find((item) => item.sessionToken === sessionToken) ?? null
  return NextResponse.json({ session })
}

export async function POST(request: Request) {
  const { address, walletProvider, signature, mode } = (await request.json()) as {
    address?: string
    walletProvider?: string
    signature?: string
    mode?: 'wallet-signature' | 'demo'
  }

  if (!address || !walletProvider || !mode) {
    return new NextResponse('Missing auth payload', { status: 400 })
  }

  const nonces = await readJsonFile<NonceRecord[]>('nonces.json', [])
  const nonceRecord = nonces.find((item) => item.address === address)

  if (!nonceRecord) {
    return new NextResponse('No nonce issued for this wallet', { status: 400 })
  }

  if (Date.now() - new Date(nonceRecord.createdAt).getTime() > NONCE_TTL_MS) {
    await writeJsonFile('nonces.json', nonces.filter((item) => item.address !== address))
    return new NextResponse('Nonce expired, please request a fresh sign-in challenge', { status: 400 })
  }

  if (mode === 'wallet-signature' && !signature) {
    return new NextResponse('Signature required for wallet-signature mode', { status: 400 })
  }

  const session: SessionInfo = {
    id: randomUUID(),
    address,
    walletProvider,
    mode,
    sessionToken: randomUUID(),
    createdAt: new Date().toISOString(),
    signaturePreview: signature ? `${String(signature).slice(0, 18)}...` : undefined,
  }

  const sessions = await readJsonFile<SessionInfo[]>('sessions.json', [])
  await writeJsonFile('sessions.json', [...sessions.filter((item) => item.address !== address), session])
  await writeJsonFile('nonces.json', nonces.filter((item) => item.address !== address))

  return NextResponse.json({ session })
}

export async function DELETE(request: Request) {
  const { sessionToken } = (await request.json()) as { sessionToken?: string }
  if (!sessionToken) {
    return new NextResponse('Missing session token', { status: 400 })
  }

  const sessions = await readJsonFile<SessionInfo[]>('sessions.json', [])
  await writeJsonFile('sessions.json', sessions.filter((item) => item.sessionToken !== sessionToken))

  return NextResponse.json({ ok: true })
}
