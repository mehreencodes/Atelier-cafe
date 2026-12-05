export const cafe = {
  name: 'Atelier Café',
  timeZone: 'Asia/Karachi', // café ka apna timezone (Open-now isi se calculate hota hai)
  addressLines: ['12 Market Lane', 'Your City'],
  mapsUrl: 'https://maps.google.com',
  phone: '+92 300 0000000',
  whatsapp: '923000000000', // sirf digits, + ke bina
  email: 'hello@ateliercafe.com',
    reviewsUrl: 'https://www.google.com/maps', // apna Google reviews link
  // days: 0 = Sunday ... 6 = Saturday, open/close 24h format mein
   // Google Map ke liye search text. Demo mein koi real public jagah/café daalo
  // taake map sahi dikhe; real client ke waqt asli address.
  mapQuery: '12 Market Lane, Your City',
  hours: [
    { label: 'Mon – Fri', days: [1, 2, 3, 4, 5], open: 8, close: 22 },
    { label: 'Sat – Sun', days: [0, 6], open: 8, close: 23 },
  ],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
  ],
    routes: [
    {
      id: 'walk',
      label: 'Walk',
      mode: 'walking',
      from: 'Main Square',
      time: '6 min walk',
      hint: 'Straight down Market Lane. Look for the arched window.',
    },
    {
      id: 'drive',
      label: 'Drive',
      mode: 'driving',
      from: 'Ring Road',
      time: '4 min drive',
      hint: 'Free parking behind the café.',
    },
    {
      id: 'transit',
      label: 'Transit',
      mode: 'transit',
      from: 'Metro Stop',
      time: '9 min by transit',
      hint: 'Bus 12 stops right at our door.',
    },
  ],
}
 