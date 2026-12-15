/*
# Create consultation_requests table

1. Purpose
   Stores confidential consultation/admission requests submitted from the
   Saraye Ahang Alborz addiction treatment center website contact form.
   The site has no sign-in, so this is a single-tenant, no-auth table.

2. New Tables
   - `consultation_requests`
     - `id` (uuid, primary key, auto-generated)
     - `full_name` (text, required) - the person asking for help
     - `phone` (text, required) - callback number
     - `reason` (text, optional) - what kind of help they need
     - `message` (text, required) - their note to the counselors
     - `status` (text, default 'new') - staff triage status
     - `created_at` (timestamp, defaults to now)

3. Security
   - Enable RLS on `consultation_requests`.
   - Grant INSERT only to anon + authenticated so visitors can submit
     requests, but nobody can read submissions back through the website
     (privacy of very sensitive medical data).
   - Policies: INSERT allowed for anon + authenticated; no SELECT/UPDATE/
     DELETE policies, so submissions are write-only through the Data API.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  reason text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON consultation_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_consultation_requests" ON consultation_requests;
CREATE POLICY "anon_insert_consultation_requests"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
