import { AppShell } from '@/components/modules/AppShell'
import { GardenPreview } from '@/components/modules/GardenPreview'
import { SectionCard } from '@/components/modules/SectionCard'
import { GARDEN_PLANTS } from '@/lib/mock-data'

export default function GardenPage() {
  return (
    <AppShell>
      <main className="space-y-6 py-2">
        <SectionCard
          eyebrow="Garden"
          title="Your storage garden"
          description="Scaffold riêng cho khu vườn, sẵn sàng thay bằng visual phức tạp hơn khi có dữ liệu blob thật hoặc canvas/WebGL."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">{GARDEN_PLANTS.length}</div><div className="mt-2 text-sm text-slate-300">Visible plants in current preview</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">2</div><div className="mt-2 text-sm text-slate-300">Plants grown from today&apos;s uploads</div></div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="text-3xl font-semibold text-white">68%</div><div className="mt-2 text-sm text-slate-300">Garden density target for this week</div></div>
          </div>
        </SectionCard>
        <GardenPreview />
      </main>
    </AppShell>
  )
}
