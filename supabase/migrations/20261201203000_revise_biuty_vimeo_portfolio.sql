-- Run this one script for the revised BoldSync Vimeo release.
-- Works if the first Vimeo SQL was already run, or if it was skipped.
-- Revises the copy on the three identified projects; retains their publication status,
-- cover (if already supplied), and row identity. Other projects are untouched.
begin;
alter table public.projects add column if not exists video_url text not null default '';

create temporary table boldsync_biuty_release (
  old_slug text, slug text, title text, category text, description text, scope text,
  image text, tone text, format text, video_url text, sort_order int
) on commit drop;

insert into boldsync_biuty_release values
  ('biuty-app', 'biuty-app', 'BIUTY App: Book Beauty Appointments & Earn Rewards', 'Product demo', 'We created an app demo that shows how BIUTY customers can book, pay and earn loyalty points.', 'We turned the app’s booking and rewards features into one short walkthrough. Viewers see how to choose a beauty service, book an appointment and pay in the app, then see what they earn for booking.', '/images/portfolio/biuty-app.webp', 'blue', 'App demo video', 'https://vimeo.com/1251797894', 30),
  ('deborah-workshop', 'biuty-app-effortless-hair-braiding', 'Biuty App: Effortless Hair Braiding', 'Lifestyle promo', 'We created a lifestyle promo that follows a customer from searching for a braider to getting her Butterfly Box Braids.', 'We told the story through one customer’s experience: the difficulty of finding a stylist, the booking in the app, and the finished braids. Showing the result gives viewers a concrete reason to try the service.', '/images/portfolio/deborah-workshop.webp', 'peach', 'Lifestyle promo video', 'https://vimeo.com/1251791312', 40),
  ('rusam-home-service', 'biuty-app-on-demand-booking', 'BIUTY App: Book Beauty Appointments On-Demand', 'Service demo', 'We created a short video showing how to book a hair-braiding appointment through BIUTY from home.', 'We focused the video on one task: booking a braiding session without leaving home. Viewers see the in-app booking flow, then where they can download BIUTY to try it themselves.', '/images/portfolio/rusam-home-service.webp', 'yellow', 'Service demo video', 'https://vimeo.com/1251791311', 50);

-- Rename the two original slugs only if they still contain the matching Vimeo clip.
update public.projects as p
set slug = v.slug
from boldsync_biuty_release as v
where p.slug = v.old_slug and p.slug <> v.slug and p.video_url = v.video_url
  and not exists (select 1 from public.projects existing where existing.slug = v.slug);

-- Update previously seeded rows, without republishing drafts or replacing their covers.
update public.projects as p
set title = v.title, category = v.category, description = v.description, scope = v.scope,
    tags = array(
      select tag from unnest(p.tags) as t(tag)
      where tag not in ('Workshop recap video', 'Service promo video', 'App demo video', 'Lifestyle promo video', 'Service demo video')
        and tag not like 'portfolio:%'
    ) || array[v.format, 'portfolio:Photography & Video']
from boldsync_biuty_release as v
where p.slug = v.slug and p.video_url = v.video_url;

insert into public.projects
  (slug, title, category, description, scope, image, mobile_image, brief, tone, year, tags, sort_order, is_published, video_url)
select slug, title, category, description, scope, image, '', '', tone, '2026',
       array[format, 'portfolio:Photography & Video'], sort_order, true, video_url
from boldsync_biuty_release as v
where not exists (select 1 from public.projects p where p.video_url = v.video_url)
on conflict (slug) do nothing;

commit;
