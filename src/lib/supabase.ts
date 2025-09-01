import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.SUPABASE_ANON_KEY;

// @ts-ignore - Evita un falso positivo de TypeScript en el entorno de Astro/Vite
export const supabase = createClient(supabaseUrl, supabaseAnonKey);