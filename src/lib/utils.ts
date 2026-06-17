import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCOP(cents: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return '—'
  return new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' }).format(new Date(date))
}

export function formatRelativeTime(date: string): string {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `Hace ${mins} min`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `Hace ${hours}h`
  const days = Math.floor(hours / 24)
  return `Hace ${days}d`
}

export const STAGE_LABELS: Record<string, string> = {
  new: 'Nuevo', contacted: 'Contactado', qualified: 'Calificado',
  visit: 'Visita', proposal: 'Propuesta', negotiation: 'Negociación',
  reservation: 'Reserva', sale: 'Venta', lost: 'Perdido',
}

export const STAGE_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-teal-100 text-teal-800',
  qualified: 'bg-green-100 text-green-800',
  visit: 'bg-yellow-100 text-yellow-800',
  proposal: 'bg-orange-100 text-orange-800',
  negotiation: 'bg-purple-100 text-purple-800',
  reservation: 'bg-pink-100 text-pink-800',
  sale: 'bg-emerald-100 text-emerald-800',
  lost: 'bg-red-100 text-red-800',
}

export const SCORE_COLORS: Record<string, string> = {
  high: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-red-100 text-red-800',
}

export const SOURCE_LABELS: Record<string, string> = {
  meta_ads: 'Meta Ads', instagram: 'Instagram', whatsapp: 'WhatsApp',
  referral: 'Referido', web: 'Web', manual: 'Manual', other: 'Otro',
}
