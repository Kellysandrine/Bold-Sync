/*
# Seed BoldSync Content Data

Populates all content tables with the existing site data so the website reads from the database.

## 1. Data Inserted

- 6 projects (Northstar, Good Ground, Common Form, Lumen, Atlas, Kindred)
- 4 services (Brand strategy, Creative direction, Digital experiences, Growth marketing)
- 4 stats (NPS score, Brands shaped, Core domains, Team members)
- 4 team values (Senior by default, One tight team, Built to move, Honest measure)

## 2. Important Notes

1. Uses ON CONFLICT DO NOTHING so re-running is safe.
2. sort_order matches the display order from the original static data.
3. Images use Pexels stock URLs already in use across the site.
*/

-- === PROJECTS ===
INSERT INTO projects (slug, title, category, description, image, tone, year, tags, sort_order) VALUES
('northstar', 'Northstar', 'Brand strategy · Digital experience', 'Turning a complex fintech product into a clear, confident category leader.', 'https://images.pexels.com/photos/8117415/pexels-photo-8117415.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'peach', '2025', '{"Branding","Design","Marketing","Launches"}', 0),
('good-ground', 'Good Ground', 'Campaign · Art direction', 'A fresh visual world for a new generation of better-for-you food.', 'https://images.pexels.com/photos/8546590/pexels-photo-8546590.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'blue', '2025', '{"Campaign","Art direction","Packaging"}', 1),
('common-form', 'Common Form', 'Web design · Development', 'A high-converting digital home for a design studio with something to say.', 'https://images.pexels.com/photos/7180492/pexels-photo-7180492.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'yellow', '2024', '{"Web design","Development","SEO"}', 2),
('lumen', 'Lumen', 'Identity · Web development', 'A radiant brand system for a clean energy startup ready to scale.', 'https://images.pexels.com/photos/7495291/pexels-photo-7495291.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'peach', '2024', '{"Branding","Web","Strategy"}', 3),
('atlas', 'Atlas', 'Marketing · Communications', 'A launch campaign that put a new travel app on the map in 90 days.', 'https://images.pexels.com/photos/13120127/pexels-photo-13120127.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'blue', '2024', '{"Marketing","Growth","Content"}', 4),
('kindred', 'Kindred', 'Brand · Digital product', 'A warm, human identity for a community platform built on belonging.', 'https://images.pexels.com/photos/4623520/pexels-photo-4623520.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'yellow', '2023', '{"Branding","Product","Design"}', 5)
ON CONFLICT (slug) DO NOTHING;

-- === SERVICES ===
INSERT INTO services (number, title, detail, description, includes, image, tone, sort_order) VALUES
('01', 'Brand strategy', 'Positioning, naming, identity systems, and a sharp point of view.', 'We see brand strategy as the foundation of everything. We define who you are, who you are for, and why it matters, then build a system that makes every decision easier.', '{"Positioning","Naming","Identity systems","Brand guidelines","Messaging architecture"}', 'https://images.pexels.com/photos/7598022/pexels-photo-7598022.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'peach', 0),
('02', 'Creative direction', 'Campaigns, content, and visual worlds built to make people look twice.', 'We do not pursue a distinct artistic style. We want to be known for producing inventive, novel, and high-quality creative work that stems from a deep understanding of the brand in question.', '{"Campaigns","Art direction","Content creation","Social media creative","Photography direction"}', 'https://images.pexels.com/photos/8546649/pexels-photo-8546649.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'blue', 1),
('03', 'Digital experiences', 'Websites and products that feel as good to use as they look.', 'We design and build websites and digital products that perform. From the first wireframe to the final deploy, we obsess over speed, clarity, and craft.', '{"Web design","Web development","UX/UI design","SEO optimization","Performance engineering"}', 'https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'yellow', 2),
('04', 'Growth marketing', 'The right message, in the right place, at the right moment.', 'We see marketing primarily as an outreach activity: getting the right message delivered to the right audience, repeatedly. We set a primary objective for every campaign and measure if we reached it.', '{"Campaign strategy","Paid media","SEO & content","Lifecycle marketing","Analytics & reporting"}', 'https://images.pexels.com/photos/13120127/pexels-photo-13120127.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600', 'peach', 3)
ON CONFLICT DO NOTHING;

-- === STATS ===
INSERT INTO stats (number, label, sub, sort_order) VALUES
('72', 'NPS score', 'Updated 09/2026', 0),
('200+', 'Brands shaped', 'Across 12 industries', 1),
('4', 'Core domains', 'Strategy, design, digital, growth', 2),
('25+', 'Team members', 'Senior, in-house talent', 3)
ON CONFLICT DO NOTHING;

-- === TEAM VALUES ===
INSERT INTO team_values (title, description, sort_order) VALUES
('Senior by default', 'No juniors learning on your dime. Every person on your project has done this many times before.', 0),
('One tight team', 'Strategy, design, and development in the same room. No handoffs, no telephone game, no drift.', 1),
('Built to move', 'We work in fast cycles. You see work early, often, and in context, not in a deck weeks later.', 2),
('Honest measure', 'We track NPS because it is the most brutally honest metric. Our all-time score is 72 and climbing.', 3)
ON CONFLICT DO NOTHING;
