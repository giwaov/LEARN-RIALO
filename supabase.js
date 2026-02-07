// supabase.js — Supabase client (ONE place only)
const SUPABASE_URL = "https://nvkgbbqknnntpxnewque.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_D7k-MAq6rF7WmuMJ1qrU3Q_mjZoh-GK";

// Use ONE global client everywhere
window.sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
