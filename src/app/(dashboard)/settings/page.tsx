import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = { title: 'Configuración' }

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  const { data: profile } = await supabase
    .from('users').select('*, company:companies(*)').eq('id', user.id).single()
  if (!profile) redirect('/login')
  const company = profile.company as Record<string, string>

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Configuración" subtitle="Gestión de cuenta y empresa" />
      <div className="flex-1 p-8 max-w-4xl space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-700">Mi perfil</h3>
              <Badge variant="info">{profile.role.replace('_',' ')}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Nombre completo" defaultValue={profile.full_name} readOnly />
              <Input label="Email" defaultValue={profile.email} readOnly />
              <Input label="Teléfono" defaultValue={profile.phone ?? ''} />
            </div>
            <Button className="mt-4">Guardar cambios</Button>
          </CardContent>
        </Card>
        {/* Company (admin only) */}
        {['admin','super_admin'].includes(profile.role) && company && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-700">Empresa</h3>
                <Badge variant="success">{company.plan}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Nombre" defaultValue={company.name} />
                <Input label="Slug" defaultValue={company.slug} readOnly />
                <Input label="Email" defaultValue={company.email ?? ''} />
                <Input label="Teléfono" defaultValue={company.phone ?? ''} />
                <Input label="Ciudad" defaultValue={company.city ?? ''} />
                <Input label="Sitio web" defaultValue={company.website ?? ''} />
              </div>
              <Button className="mt-4">Actualizar empresa</Button>
            </CardContent>
          </Card>
        )}
        {/* Future integrations placeholder */}
        <Card>
          <CardHeader><h3 className="font-bold text-slate-700">Integraciones</h3></CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {['Meta Ads','WhatsApp Business','SendGrid','Wompi','Claude AI','Smart Board'].map(name => (
                <div key={name} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3 py-3">
                  <span className="text-xs font-semibold text-slate-700">{name}</span>
                  <span className="text-[9px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded-full font-bold">PRÓX.</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
