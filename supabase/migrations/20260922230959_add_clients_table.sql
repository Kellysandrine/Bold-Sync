/*
# Add clients table and update content for Bou-style layout

## 1. New Table
- `clients` — Client logos/names displayed on the home page and about page.
  - id (uuid, primary key)
  - name (text) — Client name
  - url (text) — Client website URL
  - sort_order (int) — Display ordering
  - created_at (timestamp)

## 2. Security
- RLS enabled on `clients`.
- Public read (anon + authenticated), authenticated-only write.

## 3. Seed Data
- 5 clients: Winhuma Capital, MassTech1, SPENN, JobFlex, Push Rwanda
*/

CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  url text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_clients" ON clients;
CREATE POLICY "public_read_clients" ON clients FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_clients" ON clients;
CREATE POLICY "auth_insert_clients" ON clients FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_clients" ON clients;
CREATE POLICY "auth_update_clients" ON clients FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_clients" ON clients;
CREATE POLICY "auth_delete_clients" ON clients FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_clients_sort_order ON clients (sort_order);

INSERT INTO clients (name, url, sort_order) VALUES
('Winhuma Capital', 'https://winhumacapital.com', 0),
('MassTech1', 'https://masstech1.com', 1),
('SPENN', 'https://spenn.com', 2),
('JobFlex', 'https://jobflex.pro', 3),
('Push Rwanda', 'https://push-rw.com', 4)
ON CONFLICT DO NOTHING;
