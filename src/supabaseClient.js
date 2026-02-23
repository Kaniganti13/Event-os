import { createClient } from '@supabase/supabase-js'

// 1. Go to Supabase Dashboard -> Settings (Gear Icon) -> API
// 2. Copy "Project URL" and paste it below
const supabaseUrl = 'https://dsrzqzwvurptbbrcgeps.supabase.co'

// 3. Copy "Project API Key" (anon / public) and paste it below
const supabaseKey = 'sb_publishable_NN9Jq_LNeJ-z_1OvqjWC-w__ERrArCZ'

export const supabase = createClient(supabaseUrl, supabaseKey)

// PASTE YOUR COPIED USER ID HERE ↓
export const TEMP_USER_ID = "67ae9812-99af-44d8-bab7-bc8574fe8cc0";