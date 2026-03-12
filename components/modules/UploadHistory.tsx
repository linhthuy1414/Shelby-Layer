'use client'

import { formatDistanceToNow } from 'date-fns'
import { FolderOpen } from 'lucide-react'
import { getFileIcon, formatFileSize } from '@/lib/shelby'
import { SectionCard } from '@/components/modules/SectionCard'
import { useGameStore } from '@/store/useGameStore'

export function UploadHistory() {
  const uploads = useGameStore((s) => s.recentUploads)
  const totalXP = uploads.reduce((sum, f) => sum + f.xpEarned, 0)

  return (
    <SectionCard
      eyebrow="Upload History"
      title="Recent storage sessions"
      description={uploads.length > 0 ? `${uploads.length} file${uploads.length !== 1 ? 's' : ''} · ${totalXP} XP earned` : undefined}
    >
      {uploads.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center text-muted">
          <FolderOpen size={28} className="opacity-40" />
          <p className="text-sm">No uploads yet. Drop a file in the upload zone to begin.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {uploads.map((file, index) => (
            <div
              key={file.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-black/15 p-4 transition-all hover:bg-black/25"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/8 text-lg">
                  {getFileIcon(file.type)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white">{file.name}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                    <span>{formatFileSize(file.size)}</span>
                    <span>·</span>
                    <span>{formatDistanceToNow(new Date(file.uploadedAt), { addSuffix: true })}</span>
                    {file.isImage && <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] text-blue-300">Image</span>}
                  </div>
                </div>
              </div>
              <div className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                +{file.xpEarned} XP
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  )
}
