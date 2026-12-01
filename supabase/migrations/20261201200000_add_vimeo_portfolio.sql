-- BoldSync Vimeo portfolio. Safe to rerun; existing projects are not overwritten.
begin;

alter table public.projects add column if not exists video_url text not null default '';

insert into public.projects
  (slug, title, category, description, image, mobile_image, brief, scope, tone, year, tags, sort_order, is_published, video_url)
values
  ('biuty-app', 'BIUTY App', 'App demo', 'A short walkthrough of booking beauty services and earning loyalty points with the BIUTY app.', '/images/portfolio/biuty-app.webp', '', '', '', 'blue', '2026', array['App demo video', 'portfolio:Photography & Video'], 30, true, 'https://vimeo.com/1251797894'),
  ('deborah-workshop', 'Deborah Workshop', 'Event recap', 'A 43-second recap of the Deborah Workshop.', '/images/portfolio/deborah-workshop.webp', '', '', '', 'peach', '2026', array['Workshop recap video', 'portfolio:Photography & Video'], 40, true, 'https://vimeo.com/1251791312'),
  ('rusam-home-service', 'Rusam Home Service', 'Service promo', 'A short promotional video introducing Rusam’s home service.', '/images/portfolio/rusam-home-service.webp', '', '', '', 'yellow', '2026', array['Service promo video', 'portfolio:Photography & Video'], 50, true, 'https://vimeo.com/1251791311')
on conflict (slug) do nothing;

commit;
