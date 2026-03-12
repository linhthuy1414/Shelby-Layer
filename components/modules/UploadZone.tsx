'use client'

import { useCallback, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { CheckCircle2, CloudUpload, Info, LogOut, Shield, Upload, Wallet } from 'lucide-react'
import { createUpload, fetchDashboard } from '@/lib/api'
import { calculateXP, uploadToShelby } from '@/lib/shelby'
import { maskAddress, useWallet } from '@/components/providers/WalletProvider'
import { useGameStore } from '@/store/useGameStore'
import type { UploadedFile } from '@/types'

interface UploadZoneProps {
  onUploadComplete?: (files: UploadedFile[]) => void
}

const phaseLabel: Record<string, string> = {
  idle: 'No active session',
  'requesting-nonce': 'Requesting sign-in challenge...',
  'awaiting-signature': 'Waiting for wallet signature...',
  'creating-session': 'Creating local session...',
  connected: 'Session active',
  error: 'Auth error — try reconnecting',
}

export function UploadZone({ onUploadComplete }: UploadZoneProps) {
  const { account, connected, connect, disconnect, providerLabel, authMode, session, authPhase, challenge } = useWallet()
  const recordUploadOptimistic = useGameStore((s) => s.recordUploadOptimistic)
  const syncFromDashboard = useGameStore((s) => s.syncFromDashboard)

  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentFile, setCurrentFile] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback(
    async (files: File[]) => {
      if (!files.length) return

      if (!connected || !account?.address || !session?.sessionToken) {
        toast('Connect your wallet session before uploading 👛', { icon: '⚠️' })
        return
      }

      setIsUploading(true)
      const uploadedFiles: UploadedFile[] = []
      let totalSize = 0
      let hasImage = false

      try {
        for (const file of files) {
          setCurrentFile(file.name)
          setProgress(0)

          const result = await uploadToShelby(file, String(account.address), setProgress)
          const xp = calculateXP(file.size)
          const isImage = file.type.startsWith('image/')

          uploadedFiles.push({
            id: result.blobId,
            name: file.name,
            size: file.size,
            type: file.type,
            uploadedAt: new Date().toISOString(),
            blobId: result.blobId,
            txHash: result.txHash,
            isImage,
            xpEarned: xp,
          })

          totalSize += file.size
          if (isImage) hasImage = true
        }

        recordUploadOptimistic(uploadedFiles)
        await createUpload({
          sessionToken: session.sessionToken,
          address: account.address,
          files: uploadedFiles.map((file) => ({ ...file, address: account.address })),
          totalSizeBytes: totalSize,
          hasImage,
        })

        const payload = await fetchDashboard(account.address)
        syncFromDashboard(payload)

        onUploadComplete?.(uploadedFiles)
        toast.success(`Uploaded ${files.length === 1 ? files[0].name : `${files.length} files`} · XP earned!`)
      } catch (error) {
        console.error('[UploadZone] Upload failed:', error)
        toast.error('Upload failed — please try again.')
      } finally {
        setIsUploading(false)
        setCurrentFile(null)
        setProgress(0)
      }
    },
    [account, connected, onUploadComplete, recordUploadOptimistic, session, syncFromDashboard]
  )

  return (
    <div className="space-y-3">
      {/* Session status bar */}
      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <Wallet size={15} className="text-orange shrink-0" />
              {connected && account
                ? <span><span className="text-muted">{providerLabel}:</span> {maskAddress(account.address)}</span>
                : <span className="text-muted">{providerLabel} — not connected</span>
              }
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Shield size={12} />
              {authMode === 'wallet-signature' ? 'Wallet signature mode' : 'Demo session mode'}
              <span className="text-muted">·</span>
              <span className={authPhase === 'connected' ? 'text-emerald-400' : 'text-slate-400'}>
                {phaseLabel[authPhase] ?? authPhase}
              </span>
            </div>

            {challenge && (
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-muted">
                  <Info size={10} /> Sign-in challenge
                </div>
                <div className="mt-1 font-mono">Nonce: {challenge.nonce.slice(0, 16)}...</div>
              </div>
            )}

            {session && (
              <div className="flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 size={13} />
                Session active ·{' '}
                {session.mode === 'wallet-signature' ? 'wallet-signed proof' : 'demo proof'}
              </div>
            )}
          </div>

          <div>
            {!connected ? (
              <button
                type="button"
                onClick={() => void connect()}
                className="rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm text-orange transition hover:bg-orange-500/20 active:scale-95"
              >
                Connect wallet
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void disconnect()}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 active:scale-95"
              >
                <LogOut size={13} /> Disconnect
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Drop zone */}
      <div
        className={`relative rounded-[1.75rem] border-2 border-dashed p-10 text-center transition-all duration-200 ${
          isDragging ? 'border-orange bg-orange/5 scale-[1.01]' : 'border-white/10 hover:border-orange/40 hover:bg-orange/[0.02]'
        } ${isUploading ? 'cursor-wait' : 'cursor-pointer'}`}
        onClick={() => !isUploading && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          void handleFiles(Array.from(e.dataTransfer.files))
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            void handleFiles(Array.from(e.target.files ?? []))
            e.target.value = ''
          }}
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="space-y-4">
            <CloudUpload className="mx-auto animate-pulse text-orange" size={40} />
            <div>
              <p className="text-sm font-semibold text-white">Uploading to Shelby...</p>
              {currentFile && <p className="mt-1 mx-auto max-w-[240px] truncate text-xs text-muted">{currentFile}</p>}
            </div>
            <div className="mx-auto max-w-xs">
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange to-[var(--orange2)] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-xs text-muted">{progress}%</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <Upload className="text-muted" size={24} />
            </div>
            <div>
              <p className="text-base font-semibold text-white">Drop files or click to upload</p>
              <p className="mt-1 text-sm text-muted">Any file type · Earns XP, advances quests, updates leaderboard</p>
            </div>
            {!connected && (
              <p className="text-xs text-orange/80">⚠️ Connect your wallet first to enable uploads</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
