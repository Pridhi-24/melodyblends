import { createClient } from "@supabase/supabase-js";

// Reads credentials from the environment (never hard-code keys).
// Usage: VITE_SUPABASE_URL=... VITE_SUPABASE_ANON_KEY=... node test-key.mjs
const supabaseUrl = process.env.VITE_SUPABASE_URL || "";
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseKey) {
  console.error("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY first.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data, error } = await supabase.from("songs").select("*").limit(1);
  console.log("QueryResult error:", error);
  console.log("QueryResult data:", data);
}

check();
