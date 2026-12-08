-- Limit the filter to new inquiries. Existing messages can still be archived.
CREATE OR REPLACE FUNCTION public.reject_disposable_contact_submission()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $$
BEGIN
  IF btrim(NEW.email) ~* '@([a-z0-9-]+\.)*mailinator\.com\.?$' THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'contact_email_not_supported';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS reject_disposable_contact_submission ON public.contact_messages;
CREATE TRIGGER reject_disposable_contact_submission
  BEFORE INSERT ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.reject_disposable_contact_submission();
