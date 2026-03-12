'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Flower2, Home, Shield, Swords, UserCircle2 } from 'lucide-react'
import { PROFILE } from '@/lib/mock-data'

const nav = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/garden', label: 'Garden', icon: Flower2 },
  { href: '/quests', label: 'Quests', icon: Shield },
  { href: '/wars', label: 'Wars', icon: Swords },
  { href: '/profile', label: 'Profile', icon: UserCircle2 },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(79,138,255,0.12),_transparent_25%),radial-gradient(circle_at_right,_rgba(255,106,0,0.12),_transparent_30%),var(--bg)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl gap-6 px-4 py-4 md:px-6 lg:px-8">
        <aside className="hidden w-72 shrink-0 xl:flex xl:flex-col">
          <div className="sticky top-4 flex flex-col gap-4">
            {/* Logo */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="mb-1 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-blue-500 text-xl font-bold text-white shadow-lg shadow-orange-500/25">
                SG
              </div>
              <h1 className="mt-3 text-xl font-semibold text-white">Shelby Grow</h1>
              <p className="mt-1 text-sm text-muted">Gamified storage cockpit on Shelby.</p>
            </div>

            {/* Nav */}
            <nav className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              {nav.map(({ href, label, icon: Icon }) => {
                const active = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-all ${
                      active
                        ? 'bg-orange-500/15 text-orange font-medium'
                        : 'text-slate-300 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <Icon size={18} className={active ? 'text-orange' : 'text-slate-400'} />
                    <span>{label}</span>
                    {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-orange" />}
                  </Link>
                )
              })}
            </nav>

            {/* Profile card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.25em] text-muted">Active pilot</p>
              <p className="mt-2 text-lg font-semibold text-white">{PROFILE.name}</p>
              <p className="text-sm text-muted">{PROFILE.title}</p>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-slate-300">
                <BarChart3 size={13} className="text-blue-400 shrink-0" />
                Local API-backed prototype. No fake on-chain claims.
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile top bar */}
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-white/10 bg-[#0c0e14]/90 px-2 py-3 backdrop-blur xl:hidden">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link key={href} href={href} className={`flex flex-col items-center gap-1 text-[10px] ${active ? 'text-orange' : 'text-slate-400'}`}>
                <Icon size={20} />
                <span>{label}</span>
              </Link>
            )
          })}
        </div>

        <div className="flex-1 pb-20 xl:pb-0">{children}</div>
      </div>
    </div>
  )
}
