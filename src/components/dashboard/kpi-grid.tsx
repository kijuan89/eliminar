import { Card, CardContent } from '@/components/ui/card'
import { Building2, CheckCircle, Handshake, Trophy } from 'lucide-react'
import type { DashboardKPIs } from '@/types'

const config = [
  { key: 'total_units', label: 'Unidades Totales', icon: Building2, color: 'teal', accent: '#0D9488' },
  { key: 'available', label: 'Disponibles', icon: CheckCircle, color: 'green', accent: '#22C55E' },
  { key: 'negotiation', label: 'En Negociación', icon: Handshake, color: 'orange', accent: '#F97316' },
  { key: 'sold', label: 'Vendidas', icon: Trophy, color: 'purple', accent: '#A855F7' },
] as const

interface KPIGridProps { kpis: DashboardKPIs }

export function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {config.map(({ key, label, icon: Icon, accent }) => (
        <Card key={key} className="relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: accent }} />
          <CardContent className="pt-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
                <p className="text-3xl font-bold text-slate-800 font-display">{kpis[key]}</p>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center opacity-10 text-4xl">
                <Icon style={{ color: accent }} className="h-6 w-6 opacity-100" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
