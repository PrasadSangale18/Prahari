import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(rawUrl && rawKey);

const supabaseUrl = rawUrl || 'https://mock.supabase.co';
const supabaseAnonKey = rawKey || 'mock-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
