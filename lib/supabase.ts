import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export type ConsumerWaitlist = {
  id?: string
  name: string
  email: string
  program?: string
  created_at?: string
}

export type MerchantWaitlist = {
  id?: string
  name: string
  email: string
  company: string
  volume: string
  created_at?: string
}

