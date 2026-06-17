import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { Topbar } from '@/components/layout/topbar'
import { Lead360Header } from '@/components/crm/lead360-header'
import { Lead360Info } from '@/components/crm/lead360-info'
import { ActivityTimeline } from '@/components/crm/activity-timeline'
import { AddActivityForm } from '@/components/crm/add-activity-form'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = { title: 'Lead 360°' }

export default async function Lead360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  if (!profile) redirect('/login')

  const { data: lead } = await supabase
    .from('leads')
    .select('*, project:projects(id,name), assigned_user:users!leads_assigned_to_fkey(id,full_name,email)')
    .eq('id', id)
    .eq('company_id', profile.company_id)
    .single()

  if (!lead) notFound()

  const { data: activities } = await supabase
    .from('lead_activities')
    .select('*, user:users(full_name,avatar_url)')
    .eq('lead_id', id)
    .order('created_at', { ascending: false })

  const { data: documents } = await supabase
    .from('lead_documents')
    .select('*')
    .eq('lead_id', id)
    .order('created_at', { ascending: false })

  const { data: simulations } = await supabase
    .from('simulations')
    .select('*')
    .eq('lead_id', id)
    .order('created_at', { ascending: false })

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Lead 360°" subtitle={lead.full_name}>
        <Link href="/crm">
          <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4" /> Volver al CRM</Button>
        </Link>
      </Topbar>
      <div className="flex-1 p-8 space-y-6">
        <Lead360Header lead={lead} userRole={profile.role} userId={user.id} />
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <AddActivityForm leadId={id} />
            <ActivityTimeline activities={activities ?? []} />
          </div>
          <div className="space-y-4">
            <Lead360Info lead={lead} documents={documents ?? []} simulations={simulations ?? []} />
          </div>
        </div>
      </div>
    </div>
  )
}
