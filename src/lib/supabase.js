import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://jyaallagpikebmfkygvw.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_ufvtBPVvPRUuRyvD47a5tw_3NZuKduE'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
