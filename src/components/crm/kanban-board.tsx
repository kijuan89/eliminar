'use client'
import { useState, useOptimistic } from 'react'
import { DndContext, DragOverlay, closestCenter, type DragStartEvent, type DragEndEvent } from '@dnd-kit/core'
import { updateLeadStage } from '@/actions/leads'
import { KanbanColumn } from './kanban-column'
import { LeadCard } from './lead-card'
import type { Lead, LeadStage } from '@/types'
import { STAGE_LABELS } from '@/lib/utils'
import toast from 'react-hot-toast'

const STAGES: LeadStage[] = ['new','contacted','qualified','visit','proposal','negotiation','reservation','sale','lost']

interface Props { leads: Lead[]; userId: string; userRole: string }

export function KanbanBoard({ leads: initialLeads, userId, userRole }: Props) {
  const [leads, setLeadsOptimistic] = useOptimistic(initialLeads)
  const [activeId, setActiveId] = useState<string | null>(null)

  const activeLead = activeId ? leads.find(l => l.id === activeId) : null

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id as string)
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveId(null)
    const { active, over } = event
    if (!over) return

    const leadId = active.id as string
    const newStage = over.id as LeadStage
    const lead = leads.find(l => l.id === leadId)
    if (!lead || lead.stage === newStage) return

    // Optimistic update
    setLeadsOptimistic(prev => prev.map(l => l.id === leadId ? { ...l, stage: newStage } : l))

    const result = await updateLeadStage(leadId, newStage)
    if (result.error) {
      toast.error(result.error)
      setLeadsOptimistic(initialLeads)
    } else {
      toast.success(`Lead movido a "${STAGE_LABELS[newStage]}"`)
    }
  }

  const byStage = (stage: LeadStage) => leads.filter(l => l.stage === stage)

  return (
    <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ minHeight: '60vh' }}>
        {STAGES.map(stage => (
          <KanbanColumn
            key={stage}
            stage={stage}
            leads={byStage(stage)}
            userId={userId}
            userRole={userRole}
          />
        ))}
      </div>
      <DragOverlay>
        {activeLead && <LeadCard lead={activeLead} isDragging />}
      </DragOverlay>
    </DndContext>
  )
}
