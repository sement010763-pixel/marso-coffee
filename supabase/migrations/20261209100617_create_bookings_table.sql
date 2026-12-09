/*
# Create bookings table for table reservations

1. New Tables
- `bookings`: guest table reservations submitted from the landing page contact form.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — guest name
  - `phone` (text, not null) — contact phone
  - `date` (date, not null) — reservation date
  - `guests` (integer, not null) — number of guests
  - `zone` (text, not null) — seating zone: window / quiet hall / veranda
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `bookings`.
- Grant INSERT to `anon` and `authenticated` (public landing page form, no sign-in).
- INSERT-only policy for anon + authenticated; no read access through the Data API (guest data stays private).
- Grant SELECT/DELETE to service_role for potential admin/edge function use.

3. Notes
- Single-tenant, no sign-in screen, so policies target `anon, authenticated`.
- Reading reservations through the Data API is intentionally not granted.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  date date NOT NULL,
  guests integer NOT NULL CHECK (guests BETWEEN 1 AND 20),
  zone text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, date, guests, zone) ON bookings TO anon, authenticated;
GRANT SELECT, DELETE ON bookings TO service_role;

DROP POLICY IF EXISTS "anon_can_create_booking" ON bookings;
CREATE POLICY "anon_can_create_booking"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);