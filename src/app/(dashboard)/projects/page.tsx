import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent } from '@/components/ui/card'
import { Building2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Proyectos' }

export default async function ProjectsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
  if (!profile) redirect('/login')

  const { data: projects } = await supabase
    .from('projects').select('*, units(status)')
    .eq('company_id', profile.company_id)
    .order('created_at', { ascending: false })

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Proyectos" subtitle={`${projects?.length ?? 0} proyectos`}>
        {['admin','manager','super_admin'].includes(profile.role) && (
          <Button size="sm"><Plus className="h-4 w-4" /> Nuevo proyecto</Button>
        )}
      </Topbar>
      <div className="flex-1 p-8">
        {!projects?.length ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <Building2 className="h-12 w-12 text-slate-300" />
            <p className="text-slate-500 text-sm">No hay proyectos todavía</p>
            <Button size="sm"><Plus className="h-4 w-4" /> Crear primer proyecto</Button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {projects.map(p => {
              const units = (p.units as Array<{ status: string }>) ?? []
              const available = units.filter(u => u.status === 'available').length
              const sold = units.filter(u => u.status === 'sold').length
              return (
                <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-32 bg-gradient-to-br from-teal-400 to-teal-700 flex items-center justify-center">
                    {p.cover_url ? <img src={p.cover_url} alt={p.name} className="w-full h-full object-cover" /> :
                      <Building2 className="h-12 w-12 text-white/50" />}
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-bold text-slate-800 mb-1">{p.name}</h3>
                    <p className="text-xs text-slate-500 mb-3">{p.city ?? p.address}</p>
                    <div className="flex gap-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-teal-600">{units.length}</div>
                        <div className="text-[10px] text-slate-400">Total</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">{available}</div>
                        <div className="text-[10px] text-slate-400">Disponibles</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">{sold}</div>
                        <div className="text-[10px] text-slate-400">Vendidas</div>
                      </div>
                    </div>
                    <div className={`mt-3 inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${p.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                      {p.status}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
