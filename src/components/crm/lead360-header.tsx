'use client'
import { useState, useTransition } from 'react'
import { updateLeadStage, updateLeadScore, deleteLead } from '@/actions/leads'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn, STAGE_LABELS, STAGE_COLORS, SCORE_COLORS, SOURCE_LABELS } from '@/lib/utils'
import type { Lead, LeadStage, LeadScore } from '@/types'
import { Trash2, Phone, Mail, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

const STAGES: LeadStage[] = ['new','contacted','qualified','visit','proposal','negotiation','reservation','sale','lost']

interface Props { lead: Lead; userRole: string; userId: string }

export function Lead360Header({ lead, userRole }: Props) {
  const [stage, setStage] = useState(lead.stage)
  const [score, setScore] = useState(lead.score)
  const [, start] = useTransition()
  const router = useRouter()

  async function handleStage(s: LeadStage) {
    setStage(s)
    start(async () => {
      const r = await updateLeadStage(lead.id, s)
      if (r.error) { toast.error(r.error); setStage(lead.stage) }
      else toast.success(`Etapa: ${STAGE_LABELS[s]}`)
    })
  }

  async function handleDelete() {
    if (!confirm('¿Eliminar este lead? Esta acción no se puede deshacer.')) return
    start(async () => {
      const r = await deleteLead(lead.id)
      if (r.error) toast.error(r.error)
      else { toast.success('Lead eliminado'); router.push('/crm') }
    })
  }

  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/70 rounded-2xl p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-xl">
            {lead.full_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 font-display">{lead.full_name}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              {lead.phone && <span className="flex items-center gap-1 text-xs text-slate-500"><Phone className="h-3 w-3" />{lead.phone}</span>}
              {lead.email && <span className="flex items-center gap-1 text-xs text-slate-500"><Mail className="h-3 w-3" />{lead.email}</span>}
              {lead.city && <span className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3 w-3" />{lead.city}</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <select value={score} onChange={e => { setScore(e.target.value as LeadScore); start(async () => { const r = await updateLeadScore(lead.id, e.target.value as LeadScore); if (r.error) toast.error(r.error) }) }}
            className={cn('text-xs font-bold px-2 py-1 rounded-lg border-0 cursor-pointer', SCORE_COLORS[score])}>
            <option value="high">🟢 Alto</option>
            <option value="medium">🟡 Medio</option>
            <option value="low">🔴 Bajo</option>
          </select>
          <Badge className={cn('text-xs', STAGE_COLORS[stage])}>{STAGE_LABELS[stage]}</Badge>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">{SOURCE_LABELS[lead.source]}</span>
          {['admin','super_admin'].includes(userRole) && (
            <Button variant="danger" size="sm" onClick={handleDelete}><Trash2 className="h-3.5 w-3.5" /></Button>
          )}
        </div>
      </div>
      {/* Stage pipeline bar */}
      <div className="flex gap-1 overflow-x-auto scrollbar-hide">
        {STAGES.filter(s => s !== 'lost').map(s => (
          <button key={s} onClick={() => handleStage(s)}
            className={cn(
              'flex-1 min-w-0 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap',
              stage === s ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-teal-50 hover:text-teal-700'
            )}>
            {STAGE_LABELS[s]}
          </button>
        ))}
        <button onClick={() => handleStage('lost')}
          className={cn('px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all',
            stage === 'lost' ? 'bg-red-500 text-white' : 'bg-red-50 text-red-400 hover:bg-red-100')}>
          Perdido
        </button>
      </div>
    </div>
  )
}
