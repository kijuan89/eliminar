'use client'
import { useState, useTransition } from 'react'
import { resetPassword } from '@/actions/auth'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Lock } from 'lucide-react'

export default function ResetPasswordPage() {
  const [error, setError] = useState<string>()
  const [pending, start] = useTransition()

  async function handle(fd: FormData) {
    start(async () => {
      const r = await resetPassword(fd)
      if (r?.error) setError(r.error)
    })
  }

  return (
    <div className="w-full max-w-md">
      <h2 className="text-2xl font-bold text-slate-800 font-display mb-1">Nueva contraseña</h2>
      <p className="text-slate-500 text-sm mb-8">Elige una contraseña segura de al menos 6 caracteres.</p>
      <form action={handle} className="space-y-4">
        {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}
        <Input id="password" name="password" type="password" label="Nueva contraseña"
          placeholder="••••••••" icon={<Lock className="h-4 w-4" />} required />
        <Input id="confirm" name="confirm" type="password" label="Confirmar contraseña"
          placeholder="••••••••" icon={<Lock className="h-4 w-4" />} required />
        <Button type="submit" loading={pending} className="w-full py-3">Guardar contraseña</Button>
      </form>
    </div>
  )
}
