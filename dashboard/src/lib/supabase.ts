import { createClient, SupabaseClient } from '@supabase/supabase-js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let _supabase: SupabaseClient<any, 'public', any> | null = null;

export function getSupabase() {
  if (!_supabase) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY');
    }
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
  }
  return _supabase;
}

export type Post = {
  id: string;
  project: string;
  platform: string;
  account_id: string | null;
  content: string;
  media_description: string | null;
  scheduled_date: string;
  scheduled_time: string | null;
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'scheduled' | 'posted' | 'failed';
  rejection_reason: string | null;
  posted_url: string | null;
  posted_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Account = {
  id: string;
  project: string;
  platform: string;
  account_name: string;
  credentials_ref: string | null;
  is_active: boolean;
  created_at: string;
};

export type Project = {
  id: string;
  name: string;
  slug: string;
  color: string;
  url: string | null;
  is_active: boolean;
};
