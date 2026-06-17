'use client'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Link from 'next/link'
import { cn, SCORE_COLORS, SOURCE_LABELS, formatRelativeTime } from '@/lib/utils'
import type { Lead } from '@/types'
import { Phone, User, Calendar } from 'lucide-react'

interface Props { lead: Lead; userId?: string; userRole?: string; isDragging?: boolean }

export function LeadCard({ lead, isDragging = false }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging: sortableDragging } =
    useSortable({ id: lead.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: sortableDragging ? 0.4 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}
      className={cn(
        'bg-white rounded-xl border border-slate-100 p-3 cursor-grab active:cursor-grabbing',
        'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200',
        isDragging && 'shadow-2xl rotate-1 scale-105'
      )}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <Link href={`/crm/${lead.id}`} className="text-xs font-bold text-slate-800 hover:text-teal-600 transition-colors leading-tight line-clamp-1 flex-1"
          onClick={e => e.stopPropagation()}>
          {lead.full_name}
        </Link>
        <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', SCORE_COLORS[lead.score])}>
          {lead.score.toUpperCase()}
        </span>
      </div>
      {lead.phone && (
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mb-1">
          <Phone className="h-3 w-3" /> {lead.phone}
        </div>
      )}
      {lead.project && (
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mb-1">
          <User className="h-3 w-3" /> {lead.project.name}
        </div>
      )}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
        <span className="text-[9px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
          {SOURCE_LABELS[lead.source]}
        </span>
        <div className="flex items-center gap-1 text-[9px] text-slate-400">
          <Calendar className="h-2.5 w-2.5" />
          {formatRelativeTime(lead.updated_at)}
        </div>
      </div>
    </div>
  )
}
