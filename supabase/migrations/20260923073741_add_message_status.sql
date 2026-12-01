/*
# Add status column to contact_messages

1. Modified Tables
- `contact_messages`: added `status` column (text, default 'new')
  - Values: 'new', 'read', 'replied', 'archived'
  - Existing rows default to 'new'

2. Security
- No changes to existing RLS policies. The anon INSERT policy already allows
  public form submissions; authenticated SELECT/UPDATE/DELETE policies
  remain in place for admin management.

3. Index
- Added index on `status` for efficient unread-count queries.
*/

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_messages' AND column_name = 'status'
  ) THEN
    ALTER TABLE contact_messages ADD COLUMN status text NOT NULL DEFAULT 'new';
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages (status);
