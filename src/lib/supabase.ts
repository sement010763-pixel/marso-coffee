import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * Supabase client, or `null` when the env vars are not configured.
 * The app must keep working without it (see `createBooking` below).
 */
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export interface BookingInput {
  name: string;
  phone: string;
  date: string;
  guests: number;
  zone: string;
}

const LOCAL_KEY = 'marso:bookings';

/**
 * Saves a booking to Supabase when configured, otherwise to localStorage
 * so the form still works in demo/preview deployments.
 */
export async function createBooking(booking: BookingInput): Promise<{ error: Error | null }> {
  if (supabase) {
    const { error } = await supabase.from('bookings').insert(booking);
    return { error: error ? new Error(error.message) : null };
  }

  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]') as unknown[];
    existing.push({ ...booking, id: crypto.randomUUID?.() ?? String(Date.now()), created_at: new Date().toISOString() });
    localStorage.setItem(LOCAL_KEY, JSON.stringify(existing));
  } catch {
    // Storage unavailable (private mode, quota) — still treat the demo booking as accepted.
  }
  await new Promise((r) => setTimeout(r, 400));
  return { error: null };
}
