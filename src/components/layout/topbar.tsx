import { cn } from '@/lib/utils'

interface TopbarProps {
  title: string
  subtitle?: string
  children?: React.ReactNode
  className?: string
}

export function Topbar({ title, subtitle, children, className }: TopbarProps) {
  return (
    <div className={cn('flex items-center justify-between h-16 px-8 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-30', className)}>
      <div>
        <h1 className="text-lg font-bold text-slate-800 font-display">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  )
}
