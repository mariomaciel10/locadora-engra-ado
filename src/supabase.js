import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://wpxytmcqijprfapzpmhf.supabase.co   "
const supabaseKey = "sb_publishable_emngenEMNTcwRxlq9gTmcA_GcpJAlM6"

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)