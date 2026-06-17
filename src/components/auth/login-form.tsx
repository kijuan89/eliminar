'use client'
import { useState, useTransition } from 'react'
import { login } from '@/actions/auth'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

export function LoginForm() {
  const [error, setError] = useState<string>()
  const [showPw, setShowPw] = useState(false)
  const [pending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    setError(undefined)
    startTransition(async () => {
      const result = await login(formData)
      if (result?.error) setError(result.error)
    })
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>
      )}
      <Input id="email" name="email" type="email" label="Email" placeholder="tu@empresa.com"
        icon={<Mail className="h-4 w-4" />} autoComplete="email" required />
      <div>
        <Input id="password" name="password" type={showPw ? 'text' : 'password'} label="Contraseña"
          placeholder="••••••••" icon={<Lock className="h-4 w-4" />} autoComplete="current-password" required />
        <button type="button" onClick={() => setShowPw(!showPw)}
          className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600">
          {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <div className="flex justify-end">
        <Link href="/forgot-password" className="text-xs text-teal-600 hover:underline">¿Olvidaste tu contraseña?</Link>
      </div>
      <Button type="submit" loading={pending} className="w-full py-3">Iniciar sesión</Button>
      <p className="text-center text-xs text-slate-500 mt-4">
        ¿Problemas para ingresar? Contacta a tu administrador.
      </p>
    </form>
  )
}
