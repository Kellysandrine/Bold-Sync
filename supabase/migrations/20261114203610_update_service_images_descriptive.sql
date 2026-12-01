/*
# Update service images to more descriptive photos

## Changes
Updates the image URLs for all 3 services to use photos that better reflect each service:
- Creative Direction: photographer in studio with camera and lighting
- Digital Experiences: two developers coding together
- Branding & Printing: African American woman holding business card mockup
*/

UPDATE services SET image = 'https://images.pexels.com/photos/32092180/pexels-photo-32092180.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600' WHERE title = 'Creative Direction';
UPDATE services SET image = 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600' WHERE title = 'Digital Experiences';
UPDATE services SET image = 'https://images.pexels.com/photos/5398883/pexels-photo-5398883.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600' WHERE title = 'Branding & Printing';
