import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { formatCOP, formatDate } from '@/lib/utils'
import type { Lead, LeadDocument, Simulation } from '@/types'
import { FileText, Calculator, Building2, Banknote } from 'lucide-react'

interface Props { lead: Lead; documents: LeadDocument[]; simulations: Simulation[] }

export function Lead360Info({ lead, documents, simulations }: Props) {
  return (
    <div className="space-y-4">
      {/* Personal info */}
      <Card>
        <CardHeader><h3 className="text-sm font-bold text-slate-700">Información personal</h3></CardHeader>
        <CardContent className="space-y-2.5">
          {[
            { label: 'Documento', value: lead.document_id ? `${lead.document_type}: ${lead.document_id}` : '—' },
            { label: 'Ciudad', value: lead.city ?? '—' },
            { label: 'Estado civil', value: lead.marital_status ?? '—' },
            { label: 'Financiación', value: lead.financing_type ?? '—' },
            { label: 'Presupuesto', value: lead.budget_min ? `${formatCOP(lead.budget_min)} - ${formatCOP(lead.budget_max ?? 0)}` : '—' },
            { label: 'Tipología', value: lead.typology_interest ?? '—' },
            { label: 'Creado', value: formatDate(lead.created_at) },
            { label: 'Último contacto', value: lead.last_contact ? formatDate(lead.last_contact) : '—' },
            { label: 'Próximo seguimiento', value: lead.next_followup ? formatDate(lead.next_followup) : '—' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-2">
              <span className="text-xs text-slate-400">{label}</span>
              <span className="text-xs font-medium text-slate-700 text-right capitalize">{value}</span>
            </div>
          ))}
        </CardContent>
      </Card>
      {/* Project */}
      {lead.project && (
        <Card>
          <CardHeader><h3 className="text-sm font-bold text-slate-700 flex items-center gap-1.5"><Building2 className="h-4 w-4 text-teal-500" /> Proyecto</h3></CardHeader>
          <CardContent>
            <p className="text-sm font-semibold text-slate-700">{lead.project.name}</p>
          </CardContent>
        </Card>
      )}
      {/* Documents */}
      <Card>
        <CardHeader><h3 className="text-sm font-bold text-slate-700 flex items-center gap-1.5"><FileText className="h-4 w-4 text-blue-500" /> Documentos ({documents.length})</h3></CardHeader>
        <CardContent>
          {documents.length === 0 ? <p className="text-xs text-slate-400">Sin documentos</p> : (
            <div className="space-y-2">
              {documents.map(d => (
                <a key={d.id} href={d.file_url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-teal-600 hover:underline">
                  <FileText className="h-3 w-3" /> {d.name}
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      {/* Simulations */}
      <Card>
        <CardHeader><h3 className="text-sm font-bold text-slate-700 flex items-center gap-1.5"><Calculator className="h-4 w-4 text-purple-500" /> Simulaciones ({simulations.length})</h3></CardHeader>
        <CardContent>
          {simulations.length === 0 ? <p className="text-xs text-slate-400">Sin simulaciones</p> : (
            <div className="space-y-2">
              {simulations.map(s => (
                <div key={s.id} className="bg-teal-50 border border-teal-100 rounded-lg p-2.5">
                  <div className="flex items-center gap-1 text-xs text-slate-500 mb-1"><Banknote className="h-3 w-3" />{formatCOP(s.price)}</div>
                  <div className="text-base font-bold text-teal-700">{formatCOP(s.monthly_fee)}<span className="text-xs font-normal text-slate-500">/mes</span></div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{s.term_months} meses · {s.interest_rate}% EA · {s.down_payment_pct}% inicial</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
