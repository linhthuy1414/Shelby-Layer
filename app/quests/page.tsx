import { AppShell } from '@/components/modules/AppShell'
import { QuestBoard } from '@/components/modules/QuestBoard'
import { SectionCard } from '@/components/modules/SectionCard'

export default function QuestsPage() {
  return (
    <AppShell>
      <main className="space-y-6 py-2">
        <SectionCard
          eyebrow="Quests"
          title="Mission control"
          description="Trang này tách riêng quest loop để sau này cắm thêm daily reset, reward history và seasonal challenge mà không phá dashboard chính."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">4</div><div className="mt-2 text-sm text-slate-300">Daily quests in current rotation</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">2</div><div className="mt-2 text-sm text-slate-300">Already completed today</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">140 XP</div><div className="mt-2 text-sm text-slate-300">Available from remaining missions</div></div>
          </div>
        </SectionCard>
        <QuestBoard />
      </main>
    </AppShell>
  )
}
