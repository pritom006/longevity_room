Photographs used on the site. Replace a file with a new photo of the same name and the site picks it up.

Client's own photographs of the venue (from the client's iPhone HEIC originals, converted to sRGB JPEG,
resized and stripped of camera/location metadata; Next.js then serves AVIF/WebP at each screen size):

hero.jpg                   (2048 wide)  infrared sauna cabins in the main room
infrared-sauna.jpg         (1600 wide)  inside an infrared sauna, door open
contrast-therapy.jpg       (1600 wide)  inside an infrared sauna, front view
cold-plunge.jpg            (1600 wide)  cold plunge tubs under the lit logo
lymphatic-body-roller.jpg  (1600 wide)  body roller machines
reception.jpg              (1600 wide)  reception wall with the logo (memberships page)

These show in their true colours. Stand-ins get a green tint; when you replace one with a real photo,
add its name to src/lib/photos.ts so the tint comes off.

To add more: keep photos around 1600px wide (2048px for full-screen ones) and under ~400 KB.

Stand-in photographs from Unsplash (free licence), still waiting for real photos:

valley.jpg  <-  unsplash.com photo-1542273917363-3b1817f69a2d
ridge.jpg  <-  unsplash.com photo-1476362555312-ab9e108a0b7e
hydrogen-inhalation.jpg  <-  unsplash.com photo-1643684460412-76908d8e5a25
body-composition-scan.jpg  <-  unsplash.com photo-1624908450761-e31221439393
vo2-max.jpg  <-  unsplash.com photo-1637578600529-6fc14e74b96d
vald-strength-testing.jpg  <-  unsplash.com photo-1590487988256-9ed24133863e
hrv-breathwork.jpg  <-  unsplash.com photo-1532798442725-41036acc7489
advanced-aesthetics.jpg  <-  unsplash.com photo-1581182800629-7d90925ad072
