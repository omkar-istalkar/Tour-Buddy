// Prefix asset paths with the Vite base so they work under GitHub Pages (/Tour-Buddy/)
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const packages = [
  {
    id: 'kashmir-escape',
    destination: 'Kashmir',
    title: 'Kashmir Escape',
    duration: '5 Days / 4 Nights',
    minTravellers: 2,
    price: 24999,
    image: '/images/packages/kerala.jpg', // file actually contains Kashmir imagery
    tagline: 'Dal Lake stays, Mughal gardens and Himalayan viewpoints.',
  },
  {
    id: 'kerala-backwaters',
    destination: 'Kerala',
    title: 'Kerala Backwaters',
    duration: '4 Days / 3 Nights',
    minTravellers: 2,
    price: 18999,
    image: '/images/packages/jaipur.jpg', // file actually contains Kerala backwaters
    tagline: 'Houseboat cruises, backwater villages and spice gardens.',
  },
  {
    id: 'jaipur-heritage',
    destination: 'Jaipur',
    title: 'Jaipur Heritage',
    duration: '3 Days / 2 Nights',
    minTravellers: 1,
    price: 12999,
    image: '/images/packages/kashmir.jpg', // file actually contains Jaipur (Hawa Mahal)
    tagline: 'Palaces, bazaars and the pink city’s royal legacy.',
  },
  {
    id: 'munnar-retreat',
    destination: 'Munnar',
    title: 'Munnar Retreat',
    duration: '4 Days / 3 Nights',
    minTravellers: 2,
    price: 16999,
    image: '/images/packages/munnar.jpg',
    tagline: 'Tea estates, misty hills and slow mountain mornings.',
  },
];

export const galleryDestinations = [
  { name: 'Kashmir', image: '/images/gallery/kashmir.jpg' },
  { name: 'Kerala', image: '/images/gallery/kerala.jpg' },
  { name: 'Jaipur', image: '/images/gallery/jaipur.jpg' },
  // NOTE: mappings below are best-effort guesses from image colour analysis —
  // please verify visually and replace with dedicated destination photos.
  { name: 'Munnar', image: '/images/packages/munnar.jpg' }, // green-dominant, likely tea plantations
  { name: 'Varanasi', image: '/images/gallery/munnar.jpg' }, // warm/dark, possibly ghats at dusk
  { name: 'Delhi', image: '/images/gallery/kerala.jpg' }, // UNVERIFIED — needs a real India Gate photo
];

export const inr = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
