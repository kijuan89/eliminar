import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Topbar } from '@/components/layout/topbar'
import { KPIGrid } from '@/components/dashboard/kpi-grid'
import { SalesFunnel } from '@/components/dashboard/sales-funnel'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { MonthlyChart } from '@/components/dashboard/monthly-chart'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  if (!profile) redirect('/login')

  const companyId = profile.company_id

  // Fetch KPIs
  const { data: units } = await supabase
    .from('units')
    .select('status, project:projects!inner(company_id)')
    .eq('project.company_id', companyId)

  const kpis = {
    total_units: units?.length ?? 0,
    available: units?.filter(u => u.status === 'available').length ?? 0,
    negotiation: units?.filter(u => u.status === 'negotiation').length ?? 0,
    sold: units?.filter(u => u.status === 'sold').length ?? 0,
    reserved: units?.filter(u => u.status === 'reserved').length ?? 0,
  }

  // Funnel from leads
  const { data: leads } = await supabase
    .from('leads').select('stage').eq('company_id', companyId)

  const funnel = {
    leads: leads?.length ?? 0,
    qualified: leads?.filter(l => ['qualified','visit','proposal','negotiation','reservation','sale'].includes(l.stage)).length ?? 0,
    visits: leads?.filter(l => ['visit','proposal','negotiation','reservation','sale'].includes(l.stage)).length ?? 0,
    proposals: leads?.filter(l => ['proposal','negotiation','reservation','sale'].includes(l.stage)).length ?? 0,
    closings: leads?.filter(l => l.stage === 'sale').length ?? 0,
  }

  // Recent activities
  const { data: activities } = await supabase
    .from('lead_activities')
    .select('*, lead:leads!inner(full_name,company_id), user:users(full_name)')
    .eq('lead.company_id', companyId)
    .order('created_at', { ascending: false })
    .limit(8)

  const today = new Date()
  const greeting = today.getHours() < 12 ? 'Buenos días' : today.getHours() < 18 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar
        title={`${greeting}, ${profile.full_name.split(' ')[0]} 👋`}
        subtitle={`${new Intl.DateTimeFormat('es-CO', { dateStyle: 'full' }).format(today)}`}
      >
        <Button size="sm" onClick={() => {}}>
          <Plus className="h-4 w-4" /> Nuevo lead
        </Button>
      </Topbar>

      <div className="flex-1 p-8 space-y-6">
        <KPIGrid kpis={kpis} />
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2"><MonthlyChart companyId={companyId} /></div>
          <SalesFunnel funnel={funnel} />
        </div>
        <RecentActivity activities={activities ?? []} />
      </div>
    </div>
  )
}
