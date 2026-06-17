'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import type { LeadStage, LeadScore } from '@/types'

const LeadSchema = z.object({
  full_name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  source: z.string().default('manual'),
  stage: z.string().default('new'),
  score: z.string().default('medium'),
  project_id: z.string().optional(),
  budget_min: z.coerce.number().optional(),
  budget_max: z.coerce.number().optional(),
  typology_interest: z.string().optional(),
  city: z.string().optional(),
  financing_type: z.string().optional(),
})

async function getCurrentUser(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('No autorizado')
  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  if (!profile) throw new Error('Perfil no encontrado')
  return profile
}

export async function createLead(formData: FormData) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)

  const parsed = LeadSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  const { data, error } = await supabase.from('leads').insert({
    ...parsed.data,
    company_id: profile.company_id,
    assigned_to: profile.id,
    email: parsed.data.email || null,
  }).select().single()

  if (error) return { error: error.message }

  // Log activity
  await supabase.from('lead_activities').insert({
    lead_id: data.id,
    user_id: profile.id,
    type: 'note',
    subject: 'Lead creado',
    body: `Lead creado desde ${parsed.data.source}`,
  })

  revalidatePath('/crm')
  return { success: true, id: data.id }
}

export async function updateLeadStage(leadId: string, stage: LeadStage) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)

  const { error } = await supabase.from('leads')
    .update({ stage, updated_at: new Date().toISOString() })
    .eq('id', leadId)
    .eq('company_id', profile.company_id)

  if (error) return { error: error.message }

  await supabase.from('lead_activities').insert({
    lead_id: leadId,
    user_id: profile.id,
    type: 'stage_change',
    subject: 'Cambio de etapa',
    body: `Movido a etapa: ${stage}`,
  })

  revalidatePath('/crm')
  revalidatePath(`/crm/${leadId}`)
  return { success: true }
}

export async function updateLead(leadId: string, formData: FormData) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)
  const parsed = LeadSchema.partial().safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  const { error } = await supabase.from('leads')
    .update({ ...parsed.data, email: parsed.data.email || null })
    .eq('id', leadId).eq('company_id', profile.company_id)

  if (error) return { error: error.message }
  revalidatePath('/crm')
  revalidatePath(`/crm/${leadId}`)
  return { success: true }
}

export async function deleteLead(leadId: string) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)
  if (!['admin', 'super_admin'].includes(profile.role)) return { error: 'Sin permisos' }

  const { error } = await supabase.from('leads')
    .delete().eq('id', leadId).eq('company_id', profile.company_id)

  if (error) return { error: error.message }
  revalidatePath('/crm')
  return { success: true }
}

export async function addActivity(
  leadId: string,
  type: string,
  subject: string,
  body: string
) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)

  const { error } = await supabase.from('lead_activities').insert({
    lead_id: leadId,
    user_id: profile.id,
    type,
    subject,
    body,
  })

  if (error) return { error: error.message }

  await supabase.from('leads').update({
    last_contact: new Date().toISOString()
  }).eq('id', leadId)

  revalidatePath(`/crm/${leadId}`)
  return { success: true }
}

export async function updateLeadScore(leadId: string, score: LeadScore) {
  const supabase = await createClient()
  const profile = await getCurrentUser(supabase)
  const { error } = await supabase.from('leads')
    .update({ score }).eq('id', leadId).eq('company_id', profile.company_id)
  if (error) return { error: error.message }
  revalidatePath(`/crm/${leadId}`)
  return { success: true }
}
