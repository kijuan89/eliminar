'use client'
import { useState, useTransition } from 'react'
import { forgotPassword } from '@/actions/auth'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [msg, setMsg] = useState<{ type: 'error'|'success'; text: string }>()
  const [pending, start] = useTransition()

  async function handle(fd: FormData) {
    start(async () => {
      const r = await forgotPassword(fd)
      if (r.error) setMsg({ type: 'error', text: r.error })
      else setMsg({ type: 'success', text: r.success! })
    })
  }

  return (
    <div className="w-full max-w-md">
      <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-teal-600 mb-8">
        <ArrowLeft className="h-4 w-4" /> Volver al inicio de sesión
      </Link>
      <h2 className="text-2xl font-bold text-slate-800 font-display mb-1">Recuperar contraseña</h2>
      <p className="text-slate-500 text-sm mb-8">Te enviaremos un enlace para restablecer tu contraseña.</p>
      {msg?.type === 'success' ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <CheckCircle2 className="h-12 w-12 text-teal-500" />
          <p className="text-slate-700 text-center">{msg.text}</p>
        </div>
      ) : (
        <form action={handle} className="space-y-4">
          {msg?.type === 'error' && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{msg.text}</div>
          )}
          <Input id="email" name="email" type="email" label="Email" placeholder="tu@empresa.com"
            icon={<Mail className="h-4 w-4" />} required />
          <Button type="submit" loading={pending} className="w-full py-3">Enviar enlace</Button>
        </form>
      )}
    </div>
  )
}
