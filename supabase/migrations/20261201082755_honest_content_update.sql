/*
# Honest content: rename services, remove unverified stats, fix clients

- Renames "Digital Experiences" to "Web Design & Development" and moves it first
- Updates service descriptions: direct in-house web/graphic design, production/print via partners
- Removes unverified claims (200+ projects, 98% retention, 15+ years)
- Removes clients without a confirmed agency relationship; keeps confirmed ones
- Keeps "Core disciplines" stat (factual)
*/

-- Services: rename, reorder, rewrite
UPDATE services SET
  number = '01',
  title = 'Web Design & Development',
  detail = 'New websites and redesigns for businesses in Rwanda — designed, built, and launched by BoldSync.',
  description = 'Your website is often the first conversation a customer has with your business. We design and build it directly: clear pages that explain what you do, a layout that works properly on phones, and an easy way for customers to reach you. Whether you need your first site or a redesign of an existing one, we handle it end to end.',
  includes = ARRAY['Build a new website','Redesign an existing website','Mobile-friendly layout','Clear service pages','Easy customer contact (forms, WhatsApp, email links)','Launch, hosting setup, and support'],
  image = 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600',
  tone = 'blue',
  sort_order = 0
WHERE title = 'Digital Experiences';

UPDATE services SET
  number = '02',
  detail = 'Graphic design and social media creative, produced directly by BoldSync. Photography and video delivered with trusted production partners.',
  description = 'We shape how your brand looks and sounds across every touchpoint. Our in-house team handles graphic design and social media creative directly; for photography and video, we direct the work and collaborate with production partners we trust, so the final result stays true to your brand.',
  includes = ARRAY['Graphic design','Social media creative','Art direction','Photography (with production partners)','Videography (with production partners)'],
  sort_order = 1
WHERE title = 'Creative Direction';

UPDATE services SET
  number = '03',
  detail = 'Identity design handled in-house; print production delivered with trusted print partners.',
  description = 'We design the identity your business runs on: logo, colours, typography, and guidelines, all built in-house. For printing, we prepare press-ready files and manage production through trusted print partners, so your business cards, signage, and packaging come out looking the way they were designed.',
  includes = ARRAY['Logo & identity design','Brand guidelines','Business cards & stationery design','Packaging design','Print production (with print partners)'],
  sort_order = 2
WHERE title = 'Branding & Printing';

-- Stats: remove unverified claims, keep factual count of disciplines
DELETE FROM stats WHERE number IN ('200+', '98%', '15+');
UPDATE stats SET number = '3', label = 'Core disciplines', sub = 'Web, creative, branding' WHERE number = '3';

-- Clients: only confirmed relationships, no outbound links until verified
DELETE FROM clients;
INSERT INTO clients (name, url, sort_order) VALUES
  ('World Intermedia Network', '', 0),
  ('MASS Tech Ltd', '', 1);
