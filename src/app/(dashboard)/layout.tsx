import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/layout/sidebar'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) redirect('/login')

  const { data: profile } = await supabase
    .from('users').select('*, company:companies(name)').eq('id', authUser.id).single()
  if (!profile) redirect('/login')

  const companyName = (profile.company as unknown as { name: string })?.name ?? 'BuilderPlus'

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg,#F0FAFA 0%,#E8F4F0 50%,#F5F9FF 100%)' }}>
      <Sidebar user={profile} companyName={companyName} />
      <div className="ml-60 flex flex-col min-h-screen">
        {children}
      </div>
    </div>
  )
}
