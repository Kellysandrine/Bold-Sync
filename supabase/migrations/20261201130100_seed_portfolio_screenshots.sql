-- Only fill empty desktop image fields. Preserve any images staff added.
update public.projects
set image = case slug
  when 'world-intermedia-network' then '/images/portfolio/win-desktop.webp'
  when 'mass-tech-ltd' then '/images/portfolio/mass-tech-desktop.webp'
end
where slug in ('world-intermedia-network', 'mass-tech-ltd')
  and coalesce(btrim(image), '') = '';
