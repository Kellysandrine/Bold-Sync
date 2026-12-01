/*
# BoldSync Agency Database Schema

Creates the core database tables for the BoldSync creative agency website.

## 1. New Tables

- `projects` — Portfolio/case study items displayed on the Work page and home page.
  - id (uuid, primary key)
  - slug (text, unique) — URL-friendly identifier for project detail pages
  - title (text) — Project name
  - category (text) — Short category label (e.g. "Brand strategy · Digital experience")
  - description (text) — One-line project summary
  - image (text) — Hero image URL
  - tone (text) — Color theme key: peach, blue, or yellow
  - year (text) — Project year
  - tags (text[]) — Array of service tags
  - sort_order (int) — Display ordering
  - created_at (timestamp)

- `services` — Service offerings displayed on the Services page and home page.
  - id (uuid, primary key)
  - number (text) — Display number (01, 02, 03, 04)
  - title (text) — Service name
  - detail (text) — Short one-line description
  - description (text) — Full paragraph description
  - includes (text[]) — Array of included sub-services
  - image (text) — Service image URL
  - tone (text) — Color theme key
  - sort_order (int) — Display ordering
  - created_at (timestamp)

- `stats` — Agency statistics displayed on Work and About pages.
  - id (uuid, primary key)
  - number (text) — Display value (e.g. "72", "200+")
  - label (text) — Stat label (e.g. "NPS score")
  - sub (text) — Subtext (e.g. "Updated 09/2026")
  - sort_order (int) — Display ordering
  - created_at (timestamp)

- `team_values` — Team values displayed on the About page.
  - id (uuid, primary key)
  - title (text) — Value name
  - description (text) — Value description
  - sort_order (int) — Display ordering
  - created_at (timestamp)

- `contact_messages` — Messages submitted through the Contact form.
  - id (uuid, primary key)
  - name (text) — Submitter name
  - email (text) — Submitter email
  - message (text) — Message body
  - form_type (text) — Type of inquiry (new-business, careers, freelance, press)
  - created_at (timestamp)

## 2. Security (RLS)

- All tables have RLS enabled.
- `projects`, `services`, `stats`, `team_values`: public read (anon + authenticated), no public write. These are display-only content managed by the agency.
- `contact_messages`: public insert (anyone can submit the contact form), no public read (messages are private to the agency). Authenticated users (agency staff) can read messages for future admin access.

## 3. Important Notes

1. This is a no-auth public website. The frontend uses the anon key, so all read policies include `anon` role.
2. Contact messages are write-only for the public — visitors can submit but cannot read other submissions.
3. Content tables (projects, services, stats, team_values) are read-only publicly; only authenticated staff can modify them.
4. Seed data is inserted in a follow-up migration.
*/

-- === PROJECTS ===
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  image text NOT NULL,
  tone text NOT NULL DEFAULT 'peach',
  year text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_projects" ON projects;
CREATE POLICY "auth_insert_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_projects" ON projects;
CREATE POLICY "auth_update_projects" ON projects FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_projects" ON projects;
CREATE POLICY "auth_delete_projects" ON projects FOR DELETE
  TO authenticated USING (true);

-- === SERVICES ===
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number text NOT NULL,
  title text NOT NULL,
  detail text NOT NULL,
  description text NOT NULL,
  includes text[] NOT NULL DEFAULT '{}',
  image text NOT NULL,
  tone text NOT NULL DEFAULT 'peach',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_services" ON services;
CREATE POLICY "public_read_services" ON services FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_services" ON services;
CREATE POLICY "auth_insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_services" ON services;
CREATE POLICY "auth_update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_services" ON services;
CREATE POLICY "auth_delete_services" ON services FOR DELETE
  TO authenticated USING (true);

-- === STATS ===
CREATE TABLE IF NOT EXISTS stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number text NOT NULL,
  label text NOT NULL,
  sub text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_stats" ON stats;
CREATE POLICY "public_read_stats" ON stats FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_stats" ON stats;
CREATE POLICY "auth_insert_stats" ON stats FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_stats" ON stats;
CREATE POLICY "auth_update_stats" ON stats FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_stats" ON stats;
CREATE POLICY "auth_delete_stats" ON stats FOR DELETE
  TO authenticated USING (true);

-- === TEAM VALUES ===
CREATE TABLE IF NOT EXISTS team_values (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE team_values ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_team_values" ON team_values;
CREATE POLICY "public_read_team_values" ON team_values FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_team_values" ON team_values;
CREATE POLICY "auth_insert_team_values" ON team_values FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_team_values" ON team_values;
CREATE POLICY "auth_update_team_values" ON team_values FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_team_values" ON team_values;
CREATE POLICY "auth_delete_team_values" ON team_values FOR DELETE
  TO authenticated USING (true);

-- === CONTACT MESSAGES ===
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  form_type text NOT NULL DEFAULT 'new-business',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can insert (submit the contact form) but cannot read messages
DROP POLICY IF EXISTS "public_insert_contact_messages" ON contact_messages;
CREATE POLICY "public_insert_contact_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Only authenticated agency staff can read messages
DROP POLICY IF EXISTS "auth_read_contact_messages" ON contact_messages;
CREATE POLICY "auth_read_contact_messages" ON contact_messages FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_delete_contact_messages" ON contact_messages;
CREATE POLICY "auth_delete_contact_messages" ON contact_messages FOR DELETE
  TO authenticated USING (true);

-- === INDEXES ===
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON projects (sort_order);
CREATE INDEX IF NOT EXISTS idx_services_sort_order ON services (sort_order);
CREATE INDEX IF NOT EXISTS idx_stats_sort_order ON stats (sort_order);
CREATE INDEX IF NOT EXISTS idx_team_values_sort_order ON team_values (sort_order);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages (created_at DESC);
