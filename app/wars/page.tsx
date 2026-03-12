import { AppShell } from '@/components/modules/AppShell'
import { LeaderboardPreview } from '@/components/modules/LeaderboardPreview'
import { SectionCard } from '@/components/modules/SectionCard'

export default function WarsPage() {
  return (
    <AppShell>
      <main className="space-y-6 py-2">
        <SectionCard
          eyebrow="Wars"
          title="Storage Wars"
          description="Scaffold cho leaderboard theo tuần. Hiện tại là preview mock data để thể hiện competitive layer, chưa nối Supabase hay event stream thật."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">#4</div><div className="mt-2 text-sm text-slate-300">Current standing in the preview board</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">150 XP</div><div className="mt-2 text-sm text-slate-300">Needed to challenge top 3</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">Mon 00:00</div><div className="mt-2 text-sm text-slate-300">Weekly reset target</div></div>
          </div>
        </SectionCard>
        <LeaderboardPreview />
      </main>
    </AppShell>
  )
}
