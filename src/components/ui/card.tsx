import { cn } from '@/lib/utils'

interface CardProps { children: React.ReactNode; className?: string; onClick?: () => void }

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div onClick={onClick} className={cn(
      'bg-white/80 backdrop-blur-md border border-white/70 rounded-2xl shadow-sm',
      onClick && 'cursor-pointer hover:-translate-y-0.5 transition-transform',
      className
    )}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4 border-b border-slate-100', className)}>{children}</div>
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4', className)}>{children}</div>
}
