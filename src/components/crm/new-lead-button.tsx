'use client'
import { useState, useTransition } from 'react'
import { createLead } from '@/actions/leads'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

interface Props { projects: { id: string; name: string }[]; userId: string; companyId: string }

export function NewLeadButton({ projects }: Props) {
  const [open, setOpen] = useState(false)
  const [pending, start] = useTransition()
  const router = useRouter()

  async function handleSubmit(fd: FormData) {
    start(async () => {
      const r = await createLead(fd)
      if (r.error) toast.error(r.error)
      else {
        toast.success('Lead creado exitosamente')
        setOpen(false)
        router.refresh()
      }
    })
  }

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4" /> Nuevo lead
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Crear nuevo lead" size="lg">
        <form action={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input name="full_name" label="Nombre completo *" placeholder="Ej: María García" required />
            <Input name="phone" label="Teléfono" placeholder="+57 310 555 0000" type="tel" />
            <Input name="email" label="Email" placeholder="cliente@email.com" type="email" />
            <Input name="city" label="Ciudad" placeholder="Cartagena" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select name="source" label="Fuente" options={[
              { value: 'meta_ads', label: 'Meta Ads' }, { value: 'instagram', label: 'Instagram' },
              { value: 'whatsapp', label: 'WhatsApp' }, { value: 'referral', label: 'Referido' },
              { value: 'web', label: 'Web' }, { value: 'manual', label: 'Manual' },
            ]} defaultValue="manual" />
            <Select name="score" label="Score" options={[
              { value: 'high', label: '🟢 Alto' }, { value: 'medium', label: '🟡 Medio' }, { value: 'low', label: '🔴 Bajo' },
            ]} defaultValue="medium" />
            <Select name="project_id" label="Proyecto" placeholder="Seleccionar proyecto"
              options={projects.map(p => ({ value: p.id, label: p.name }))} />
            <Select name="financing_type" label="Tipo de financiación" placeholder="Seleccionar"
              options={[
                { value: 'mortgage', label: 'Crédito hipotecario' }, { value: 'cash', label: 'Contado' },
                { value: 'leasing', label: 'Leasing' }, { value: 'other', label: 'Otro' },
              ]} />
            <Input name="budget_min" label="Presupuesto mínimo (COP)" type="number" placeholder="300000000" />
            <Input name="budget_max" label="Presupuesto máximo (COP)" type="number" placeholder="700000000" />
          </div>
          <Input name="typology_interest" label="Tipología de interés" placeholder="Casa 2 pisos, Lote medianero..." />
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="flex-1">Cancelar</Button>
            <Button type="submit" loading={pending} className="flex-1">Crear lead</Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
