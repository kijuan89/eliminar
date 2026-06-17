'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { logout } from '@/actions/auth'
import type { User } from '@/types'
import {
  LayoutDashboard, Users, Building2, Settings,
  LogOut, ChevronDown, Bell, Layers
} from 'lucide-react'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/crm', icon: Users, label: 'CRM', badge: null },
  { href: '/projects', icon: Building2, label: 'Proyectos' },
  { href: '/settings', icon: Settings, label: 'Configuración' },
]

interface SidebarProps { user: User; companyName: string }

export function Sidebar({ user, companyName }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 flex flex-col z-40"
      style={{ background: 'linear-gradient(180deg,rgb(13,148,136,0.97) 0%,rgb(15,118,110,0.99) 100%)' }}>
      
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
            <Layers className="h-5 w-5 text-teal-600" />
          </div>
          <div>
            <div className="text-white font-bold text-sm font-display tracking-tight">BuilderPlus</div>
            <div className="text-white/60 text-[10px] truncate max-w-[120px]">{companyName}</div>
          </div>
        </div>
      </div>

      {/* Project selector placeholder */}
      <div className="mx-3 mt-3 mb-1 flex items-center justify-between bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 cursor-pointer hover:bg-white/15 transition-colors">
        <span className="text-white text-xs font-semibold">Todos los proyectos</span>
        <ChevronDown className="h-3.5 w-3.5 text-white/60" />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest px-3 py-2">Principal</div>
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={href} href={href} className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
              active ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
            )}>
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {badge && <span className="bg-amber-400 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/15">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {user.full_name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-xs font-semibold truncate">{user.full_name}</div>
            <div className="text-white/50 text-[10px] capitalize">{user.role.replace('_', ' ')}</div>
          </div>
          <Bell className="h-4 w-4 text-white/50 hover:text-white cursor-pointer flex-shrink-0" />
        </div>
        <form action={logout}>
          <button type="submit" className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all text-xs font-medium">
            <LogOut className="h-3.5 w-3.5" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  )
}
