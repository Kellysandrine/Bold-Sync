-- Agreement records are accessible only through server-side agreement actions.
create table public.website_agreements (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  token_hash text unique not null check (length(token_hash) = 64),
  created_by uuid not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  snapshot jsonb not null,
  recipient_email text not null,
  requested_package text,
  accepted_at timestamptz,
  accepted_name text,
  pdf_base64 text,
  email_status text not null default 'not_sent' check (email_status in ('not_sent','sent','needs_review','unconfigured')),
  email_provider_id text,
  deposit_confirmed_at timestamptz,
  deposit_transfer_reference text,
  materials_confirmed_at timestamptz,
  kickoff_date date,
  kickoff_recorded_at timestamptz,
  kickoff_email_sent_at timestamptz,
  check ((accepted_at is null and accepted_name is null and pdf_base64 is null)
      or (accepted_at is not null and accepted_name is not null and pdf_base64 is not null)),
  check (deposit_confirmed_at is null or accepted_at is not null),
  check (materials_confirmed_at is null or accepted_at is not null),
  check (kickoff_date is null or (deposit_confirmed_at is not null and materials_confirmed_at is not null))
);
alter table public.website_agreements enable row level security;
revoke all on public.website_agreements from public, anon, authenticated;
grant select,insert,update on public.website_agreements to service_role;
create index website_agreements_created_by_idx on public.website_agreements (created_by,created_at desc);

-- Replace and issue in one transaction so a failed issue never expires the earlier quote.
create function public.issue_website_agreement(
  p_previous uuid, p_creator uuid, p_reference text, p_hash text, p_expires timestamptz,
  p_snapshot jsonb, p_email text
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare new_id uuid;
begin
  if p_previous is not null then
    update public.website_agreements set expires_at = now()
      where id = p_previous and created_by = p_creator and accepted_at is null;
    if not found then
      raise exception 'Only an unapproved quote owned by this issuer can be replaced';
    end if;
  end if;
  insert into public.website_agreements
    (created_by, reference, token_hash, expires_at, snapshot, recipient_email)
    values (p_creator,p_reference,p_hash,p_expires,p_snapshot,p_email)
    returning id into new_id;
  return new_id;
end;
$$;
revoke all on function public.issue_website_agreement(uuid,uuid,text,text,timestamptz,jsonb,text) from public, anon, authenticated;
grant execute on function public.issue_website_agreement(uuid,uuid,text,text,timestamptz,jsonb,text) to service_role;
