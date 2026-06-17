import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Topbar } from '@/components/layout/topbar'
import { KanbanBoard } from '@/components/crm/kanban-board'
import { CRMFilters } from '@/components/crm/crm-filters'
import { NewLeadButton } from '@/components/crm/new-lead-button'
import type { Lead } from '@/types'

export const metadata: Metadata = { title: 'CRM' }

export default async function CRMPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; stage?: string; score?: string; source?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  if (!profile) redirect('/login')

  let query = supabase
    .from('leads')
    .select('*, project:projects(name), assigned_user:users!leads_assigned_to_fkey(full_name)')
    .eq('company_id', profile.company_id)
    .order('updated_at', { ascending: false })

  if (params.search) query = query.ilike('full_name', `%${params.search}%`)
  if (params.stage) query = query.eq('stage', params.stage)
  if (params.score) query = query.eq('score', params.score)
  if (params.source) query = query.eq('source', params.source)

  // Advisors see only assigned leads
  if (profile.role === 'advisor') query = query.eq('assigned_to', user.id)

  const { data: leads } = await query
  const { data: projects } = await supabase
    .from('projects').select('id,name').eq('company_id', profile.company_id)

  const totalLeads = leads?.length ?? 0

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="CRM" subtitle={`${totalLeads} lead${totalLeads !== 1 ? 's' : ''} en pipeline`}>
        <NewLeadButton projects={projects ?? []} userId={user.id} companyId={profile.company_id} />
      </Topbar>
      <div className="p-6 border-b border-slate-100 bg-white/60">
        <CRMFilters />
      </div>
      <div className="flex-1 p-6">
        <KanbanBoard leads={(leads ?? []) as Lead[]} userId={user.id} userRole={profile.role} />
      </div>
    </div>
  )
}
