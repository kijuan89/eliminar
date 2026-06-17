import { Card, CardHeader, CardContent } from '@/components/ui/card'
import type { FunnelData } from '@/types'

interface Props { funnel: FunnelData }

export function SalesFunnel({ funnel }: Props) {
  const rows = [
    { label: 'Leads', value: funnel.leads, color: 'rgba(13,148,136,0.45)' },
    { label: 'Calificados', value: funnel.qualified, color: 'rgba(13,148,136,0.58)' },
    { label: 'Visitas', value: funnel.visits, color: 'rgba(13,148,136,0.70)' },
    { label: 'Propuestas', value: funnel.proposals, color: 'rgba(13,148,136,0.82)' },
    { label: 'Cierres', value: funnel.closings, color: '#0D9488' },
  ]
  const max = funnel.leads || 1

  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-bold text-slate-700">Embudo de ventas</h3>
      </CardHeader>
      <CardContent className="space-y-2">
        {rows.map(({ label, value, color }) => {
          const pct = Math.round((value / max) * 100)
          return (
            <div key={label} className="flex items-center gap-3">
              <span className="text-xs text-slate-500 w-20 flex-shrink-0">{label}</span>
              <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                <div className="h-full rounded-full flex items-center px-2 transition-all duration-500"
                  style={{ width: `${Math.max(pct, 8)}%`, background: color }}>
                  <span className="text-[10px] font-bold text-white">{value}</span>
                </div>
              </div>
              <span className="text-xs text-slate-400 w-8 text-right">{pct}%</span>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
