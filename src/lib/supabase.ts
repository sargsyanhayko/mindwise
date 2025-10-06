// src/lib/supabase.ts
import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Флаг доступности: по env, а не по объекту
export const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey);

// НЕ бросаем ошибку при импорте — создаём клиент только если есть ключи
let supabase: SupabaseClient | null = null;
if (hasSupabase) {
  supabase = createClient(supabaseUrl as string, supabaseAnonKey as string);
} else {
  console.warn('[supabase] Missing env; exporting null client (public pages must not use supabase).');
}

export { supabase };

// Опционально: мягкий геттер (не кидает)
export function getSupabase(): SupabaseClient | null {
  return supabase;
}

// Хард-геттер для админки
export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error('[supabase] Env vars are missing. Admin features need VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
}

// ---- Типы ----
export interface Product {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  category: string | null;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  job_title: string;
  bio: string | null;
  image_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  website_url: string | null;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
