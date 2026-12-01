/*
# Update BoldSync Services, Stats, and Values

## Changes
1. Services: Replace 4 old services with 3 new ones (Creative Direction, Digital Experiences, Branding & Printing)
2. Stats: Replace 4 old stats with new marketing-focused stats
3. Team Values: Replace 4 old values with new ones
4. Projects: Remove all project rows (projects section removed from site)

## Notes
- Uses DELETE + INSERT to replace data cleanly
- RLS policies and grants remain unchanged
- Safe to re-run
*/

-- === CLEAR OLD DATA ===
DELETE FROM projects;
DELETE FROM services;
DELETE FROM stats;
DELETE FROM team_values;

-- === NEW SERVICES ===
INSERT INTO services (number, title, detail, description, includes, image, tone, sort_order) VALUES
('01', 'Creative Direction', 'Graphic design, social media creative, photography & videography that stop the scroll.', 'We craft visuals that demand attention and hold it. From scroll-stopping social media creative to cinematic photography and videography, our creative direction gives your brand a look and feel people remember. Every frame, every layout, every pixel is intentional.', '{"Graphic design","Social media creative","Photography","Videography","Art direction"}', 'https://images.pexels.com/photos/17794212/pexels-photo-17794212.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'peach', 0),
('02', 'Digital Experiences', 'Web design, development, UX/UI, SEO, and performance engineering that converts.', 'We design and build websites that load fast, rank high, and turn visitors into customers. Our digital experiences blend beautiful interfaces with bulletproof engineering, so your brand looks stunning and performs even better, on every device, every browser, every time.', '{"Web design","Web development","UX/UI design","SEO optimization","Performance engineering"}', 'https://images.pexels.com/photos/7971543/pexels-photo-7971543.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'blue', 1),
('03', 'Branding & Printing', 'Identity systems, print collateral, and packaging that make your brand tangible.', 'A great brand lives beyond the screen. We build complete identity systems, from logos and color palettes to business cards, packaging, and print collateral that feel cohesive and premium. Your brand becomes something people can see, touch, and remember.', '{"Logo & identity design","Brand guidelines","Business cards & stationery","Packaging design","Print production"}', 'https://images.pexels.com/photos/7971364/pexels-photo-7971364.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'yellow', 2)
ON CONFLICT DO NOTHING;

-- === NEW STATS ===
INSERT INTO stats (number, label, sub, sort_order) VALUES
('200+', 'Projects delivered', 'Across 12 industries', 0),
('98%', 'Client retention', 'They keep coming back', 1),
('3', 'Core disciplines', 'Creative, digital, branding', 2),
('15+', 'Years combined', 'Senior craft, every project', 3)
ON CONFLICT DO NOTHING;

-- === NEW TEAM VALUES ===
INSERT INTO team_values (title, description, sort_order) VALUES
('Strategy first', 'Every creative decision starts with strategy. We understand your business, your audience, and your goals before a single pixel is placed.', 0),
('Craft without compromise', 'We sweat the details others skip. From kerning to load times, we hold our work to a standard that shows in the final result.', 1),
('Speed with substance', 'We work in tight cycles so you see real work early, often, and in context, not weeks later in a deck.', 2),
('Measurable impact', 'Beautiful work that doesn''t move the needle is just decoration. We design and build with your business outcomes front and center.', 3)
ON CONFLICT DO NOTHING;
