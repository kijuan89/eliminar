'use client'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { LeadCard } from './lead-card'
import type { Lead, LeadStage } from '@/types'
import { STAGE_LABELS } from '@/lib/utils'
import { cn } from '@/lib/utils'

const STAGE_ACCENT: Record<LeadStage, string> = {
  new: '#3B82F6', contacted: '#0D9488', qualified: '#22C55E', visit: '#EAB308',
  proposal: '#F97316', negotiation: '#A855F7', reservation: '#EC4899', sale: '#10B981', lost: '#EF4444',
}

interface Props { stage: LeadStage; leads: Lead[]; userId: string; userRole: string }

export function KanbanColumn({ stage, leads, userId, userRole }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: stage })
  const accent = STAGE_ACCENT[stage]

  return (
    <div ref={setNodeRef} className={cn(
      'flex-shrink-0 w-64 flex flex-col rounded-2xl transition-all duration-200',
      isOver ? 'ring-2 ring-offset-2 ring-teal-400 bg-teal-50/60' : 'bg-slate-100/70'
    )}>
      {/* Column header */}
      <div className="px-3 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
          <span className="text-xs font-bold text-slate-700">{STAGE_LABELS[stage]}</span>
        </div>
        <span className="text-[10px] font-bold bg-white text-slate-500 px-1.5 py-0.5 rounded-full border border-slate-200">
          {leads.length}
        </span>
      </div>
      {/* Cards */}
      <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 px-2 pb-3 space-y-2 overflow-y-auto scrollbar-hide min-h-[80px]">
          {leads.map(lead => (
            <LeadCard key={lead.id} lead={lead} userId={userId} userRole={userRole} />
          ))}
          {leads.length === 0 && (
            <div className="h-20 flex items-center justify-center">
              <p className="text-[10px] text-slate-400 text-center">Arrastra leads aquí</p>
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  )
}
