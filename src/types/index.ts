// ================================================================
// BuilderPlus · Global TypeScript Types
// ================================================================

export type UserRole = 'super_admin' | 'admin' | 'manager' | 'advisor'
export type CompanyPlan = 'starter' | 'pro' | 'enterprise'
export type UnitStatus = 'available' | 'reserved' | 'negotiation' | 'sold' | 'unavailable'
export type LeadStage =
  | 'new' | 'contacted' | 'qualified' | 'visit'
  | 'proposal' | 'negotiation' | 'reservation' | 'sale' | 'lost'
export type LeadScore = 'high' | 'medium' | 'low'
export type LeadSource = 'meta_ads' | 'instagram' | 'whatsapp' | 'referral' | 'web' | 'manual' | 'other'
export type ActivityType = 'call' | 'whatsapp' | 'email' | 'visit' | 'note' | 'stage_change' | 'document'

export interface Company {
  id: string
  name: string
  slug: string
  logo_url?: string
  website?: string
  phone?: string
  email?: string
  city?: string
  country: string
  plan: CompanyPlan
  is_active: boolean
  settings: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  company_id: string
  full_name: string
  email: string
  phone?: string
  avatar_url?: string
  role: UserRole
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  company_id: string
  name: string
  slug: string
  description?: string
  address?: string
  city?: string
  status: 'draft' | 'active' | 'paused' | 'completed'
  delivery_date?: string
  logo_url?: string
  cover_url?: string
  settings: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface Typology {
  id: string
  project_id: string
  name: string
  area_m2?: number
  bedrooms: number
  bathrooms: number
  price_from?: number
  price_to?: number
  floor_plan_url?: string
  features: string[]
  created_at: string
}

export interface Unit {
  id: string
  project_id: string
  typology_id?: string
  code: string
  floor?: number
  area_m2?: number
  price: number
  status: UnitStatus
  assigned_to?: string
  notes?: string
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
  typology?: Typology
}

export interface Lead {
  id: string
  company_id: string
  project_id?: string
  assigned_to?: string
  full_name: string
  email?: string
  phone?: string
  document_type?: string
  document_id?: string
  city?: string
  marital_status?: string
  source: LeadSource
  campaign_id?: string
  budget_min?: number
  budget_max?: number
  typology_interest?: string
  financing_type?: string
  stage: LeadStage
  score: LeadScore
  lost_reason?: string
  last_contact?: string
  next_followup?: string
  created_at: string
  updated_at: string
  // joined
  project?: Project
  assigned_user?: User
  activities?: LeadActivity[]
}

export interface LeadActivity {
  id: string
  lead_id: string
  user_id: string
  type: ActivityType
  subject?: string
  body?: string
  metadata: Record<string, unknown>
  created_at: string
  user?: User
}

export interface LeadDocument {
  id: string
  lead_id: string
  user_id?: string
  name: string
  file_url: string
  file_type?: string
  file_size?: number
  doc_type: string
  created_at: string
}

export interface Simulation {
  id: string
  lead_id?: string
  unit_id?: string
  user_id?: string
  price: number
  down_payment_pct: number
  down_payment: number
  financed: number
  interest_rate: number
  term_months: number
  monthly_fee: number
  min_income: number
  created_at: string
}

export interface DashboardKPIs {
  total_units: number
  available: number
  negotiation: number
  sold: number
  reserved: number
}

export interface FunnelData {
  leads: number
  qualified: number
  visits: number
  proposals: number
  closings: number
}
