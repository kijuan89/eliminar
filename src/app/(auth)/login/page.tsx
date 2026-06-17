import type { Metadata } from 'next'
import { LoginForm } from '@/components/auth/login-form'
export const metadata: Metadata = { title: 'Iniciar sesión' }
export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 font-display mb-1">Bienvenido de nuevo</h2>
        <p className="text-slate-500 text-sm">Ingresa tus credenciales para continuar</p>
      </div>
      <LoginForm />
    </div>
  )
}
