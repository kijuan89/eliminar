'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Search, X } from 'lucide-react'
import { useTransition } from 'react'
import { STAGE_LABELS } from '@/lib/utils'
import type { LeadStage } from '@/types'

const stages = Object.entries(STAGE_LABELS).map(([v, l]) => ({ value: v, label: l }))
const scores = [{ value: 'high', label: 'Alto' }, { value: 'medium', label: 'Medio' }, { value: 'low', label: 'Bajo' }]
const sources = [
  { value: 'meta_ads', label: 'Meta Ads' }, { value: 'instagram', label: 'Instagram' },
  { value: 'whatsapp', label: 'WhatsApp' }, { value: 'referral', label: 'Referido' },
  { value: 'web', label: 'Web' }, { value: 'manual', label: 'Manual' },
]

export function CRMFilters() {
  const router = useRouter()
  const params = useSearchParams()
  const [, start] = useTransition()

  function update(key: string, val: string) {
    start(() => {
      const sp = new URLSearchParams(params.toString())
      if (val) sp.set(key, val); else sp.delete(key)
      router.push(`/crm?${sp.toString()}`)
    })
  }

  const hasFilters = params.size > 0

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text" placeholder="Buscar lead..." defaultValue={params.get('search') ?? ''}
          onChange={e => update('search', e.target.value)}
          className="pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white w-52 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>
      <select defaultValue={params.get('stage') ?? ''} onChange={e => update('stage', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
        <option value="">Todas las etapas</option>
        {stages.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      <select defaultValue={params.get('score') ?? ''} onChange={e => update('score', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
        <option value="">Todos los scores</option>
        {scores.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      <select defaultValue={params.get('source') ?? ''} onChange={e => update('source', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
        <option value="">Todas las fuentes</option>
        {sources.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={() => router.push('/crm')}>
          <X className="h-3.5 w-3.5" /> Limpiar
        </Button>
      )}
    </div>
  )
}
