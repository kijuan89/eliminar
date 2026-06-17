'use client'
import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Lead } from '@/types'

export function useLeads(companyId: string) {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(false)

  const fetch = useCallback(async (filters?: { stage?: string; search?: string }) => {
    setLoading(true)
    const supabase = createClient()
    let q = supabase.from('leads').select('*, project:projects(name)')
      .eq('company_id', companyId).order('updated_at', { ascending: false })
    if (filters?.stage) q = q.eq('stage', filters.stage)
    if (filters?.search) q = q.ilike('full_name', `%${filters.search}%`)
    const { data } = await q
    setLeads((data ?? []) as Lead[])
    setLoading(false)
  }, [companyId])

  return { leads, loading, fetch }
}
