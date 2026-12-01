-- Keep existing records as drafts. Only deliberately published projects are public.
alter table public.projects
  add column if not exists is_published boolean not null default false,
  add column if not exists mobile_image text not null default '',
  add column if not exists brief text not null default '',
  add column if not exists scope text not null default '';

insert into public.projects
  (slug,title,category,description,image,tone,year,tags,sort_order,is_published,brief,scope)
values
  ('world-intermedia-network','World Intermedia Network','HR, corporate events & communications firm',
   'A new website that presents the firm’s services clearly and gives potential clients a simple way to start a conversation.',
   '','peach','',array['Website design and development'],0,true,
   'Present the firm’s HR, corporate events and communications services on one website.',
   'Designed and developed a website that introduces the firm and organises its services for potential clients.'),
  ('mass-tech-ltd','MASS Tech Ltd','Construction company',
   'A website built to showcase the company’s projects and capabilities, and make contacting the team effortless.',
   '','yellow','',array['Website design and development'],1,true,
   'Give a construction company a website to present its services and project work.',
   'Designed and developed the company website, including pages for its construction services and projects.')
on conflict (slug) do update set is_published = true;

drop policy if exists "public_read_projects" on public.projects;
create policy "public_read_projects" on public.projects for select to anon using (is_published);
create policy "staff_read_projects" on public.projects for select to authenticated using (true);
