import { formatRelativeTime } from '@/lib/utils'
import { Phone, MessageCircle, Mail, MapPin, FileText, Zap } from 'lucide-react'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import type { LeadActivity } from '@/types'

const iconMap: Record<string, React.ElementType> = {
  call: Phone, whatsapp: MessageCircle, email: Mail,
  visit: MapPin, note: FileText, stage_change: Zap, document: FileText,
}
const colorMap: Record<string, string> = {
  call: 'bg-green-100 text-green-600', whatsapp: 'bg-emerald-100 text-emerald-600',
  email: 'bg-blue-100 text-blue-600', visit: 'bg-yellow-100 text-yellow-600',
  note: 'bg-slate-100 text-slate-600', stage_change: 'bg-teal-100 text-teal-600',
  document: 'bg-purple-100 text-purple-600',
}
const typeLabel: Record<string, string> = {
  call: 'Llamada', whatsapp: 'WhatsApp', email: 'Email',
  visit: 'Visita', note: 'Nota', stage_change: 'Cambio etapa', document: 'Documento',
}

interface Props { activities: Array<LeadActivity & { user?: { full_name: string; avatar_url?: string } | null }> }

export function ActivityTimeline({ activities }: Props) {
  return (
    <Card>
      <CardHeader><h3 className="text-sm font-bold text-slate-700">Actividades ({activities.length})</h3></CardHeader>
      <CardContent>
        {activities.length === 0 ? <p className="text-sm text-slate-400 py-4 text-center">Sin actividades registradas</p> : (
          <div className="space-y-4">
            {activities.map((a, i) => {
              const Icon = iconMap[a.type] ?? Zap
              return (
                <div key={a.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorMap[a.type] ?? 'bg-slate-100 text-slate-500'}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    {i < activities.length - 1 && <div className="w-px flex-1 bg-slate-100 mt-2" />}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700">{typeLabel[a.type]}</span>
                      <span className="text-[10px] text-slate-400 flex-shrink-0">{formatRelativeTime(a.created_at)}</span>
                    </div>
                    {a.subject && <p className="text-xs font-semibold text-slate-600 mt-0.5">{a.subject}</p>}
                    {a.body && <p className="text-xs text-slate-500 mt-1 leading-relaxed">{a.body}</p>}
                    {a.user && <p className="text-[10px] text-slate-400 mt-1">por {a.user.full_name}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
