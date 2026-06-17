import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { formatRelativeTime } from '@/lib/utils'
import { Phone, MessageCircle, Mail, MapPin, FileText, Zap } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  call: Phone, whatsapp: MessageCircle, email: Mail,
  visit: MapPin, note: FileText, stage_change: Zap, document: FileText,
}
const colorMap: Record<string, string> = {
  call: 'bg-green-100 text-green-600',
  whatsapp: 'bg-emerald-100 text-emerald-600',
  email: 'bg-blue-100 text-blue-600',
  visit: 'bg-yellow-100 text-yellow-600',
  note: 'bg-slate-100 text-slate-600',
  stage_change: 'bg-teal-100 text-teal-600',
  document: 'bg-purple-100 text-purple-600',
}

interface Props { activities: Array<{ id: string; type: string; subject?: string; body?: string; created_at: string; lead?: { full_name: string } | null; user?: { full_name: string } | null }> }

export function RecentActivity({ activities }: Props) {
  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-bold text-slate-700">Actividad reciente</h3>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">Sin actividad reciente</p>
        ) : (
          <div className="space-y-3">
            {activities.map(a => {
              const Icon = iconMap[a.type] ?? Zap
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorMap[a.type] ?? 'bg-slate-100 text-slate-500'}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 leading-snug">
                      <span className="font-semibold">{a.lead?.full_name ?? 'Lead'}</span>
                      {' — '}{a.subject ?? a.body ?? a.type}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{formatRelativeTime(a.created_at)}</p>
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
