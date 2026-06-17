'use client'
import { useState, useTransition } from 'react'
import { addActivity } from '@/actions/leads'
import { Button } from '@/components/ui/button'
import { Phone, MessageCircle, Mail, MapPin, FileText } from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

const TYPES = [
  { value: 'call', label: 'Llamada', icon: Phone, color: 'bg-green-100 text-green-700 border-green-200' },
  { value: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 'email', label: 'Email', icon: Mail, color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'visit', label: 'Visita', icon: MapPin, color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { value: 'note', label: 'Nota', icon: FileText, color: 'bg-slate-100 text-slate-700 border-slate-200' },
]

export function AddActivityForm({ leadId }: { leadId: string }) {
  const [type, setType] = useState('note')
  const [pending, start] = useTransition()

  async function handle(fd: FormData) {
    const subject = fd.get('subject') as string
    const body = fd.get('body') as string
    if (!body.trim()) return toast.error('Escribe el detalle de la actividad')
    start(async () => {
      const r = await addActivity(leadId, type, subject, body)
      if (r.error) toast.error(r.error)
      else { toast.success('Actividad registrada'); (document.getElementById('actForm') as HTMLFormElement)?.reset() }
    })
  }

  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/70 rounded-2xl p-5 shadow-sm">
      <h3 className="text-sm font-bold text-slate-700 mb-3">Registrar actividad</h3>
      <div className="flex gap-2 mb-4 flex-wrap">
        {TYPES.map(t => {
          const Icon = t.icon
          return (
            <button key={t.value} type="button" onClick={() => setType(t.value)}
              className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all',
                type === t.value ? t.color : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100')}>
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          )
        })}
      </div>
      <form id="actForm" action={handle} className="space-y-3">
        <input name="subject" placeholder="Asunto (opcional)"
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
        <textarea name="body" rows={3} placeholder="Describe el resultado de la actividad..."
          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" required />
        <Button type="submit" loading={pending} size="sm">Guardar actividad</Button>
      </form>
    </div>
  )
}
