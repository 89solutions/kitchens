// Everything about the business lives here. Values marked SAMPLE are invented
// and must be replaced. The build refuses `launched: true` while any remain.
export default {
  // false = every page tells Google not to index it and shows a sample notice.
  launched: false,

  url: 'https://www.example.com', // SAMPLE. No trailing slash.
  name: 'D.S Bathrooms and Kitchens',
  shortName: 'D.S', // the mark in the header and tab icon
  phone: '01632 960 123', // SAMPLE (Ofcom number reserved for drama use)
  phoneIntl: '+441632960123', // SAMPLE
  email: 'hello@example.com', // SAMPLE
  address: { street: '', town: 'Morpeth', county: 'Northumberland', postcode: '' }, // Add street and postcode
  geo: null, // e.g. { lat: 55.0000, lng: -1.0000 }
  hours: [ // SAMPLE
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], label: 'Monday to Friday', opens: '08:00', closes: '17:30' },
    { days: ['Saturday'], label: 'Saturday', opens: '09:00', closes: '13:00' },
  ],
  town: 'Morpeth', // Used in page titles and headings.
  county: 'Northumberland',
  areas: ['Morpeth', 'Ashington', 'Bedlington', 'Blyth', 'Cramlington', 'Ponteland', 'Alnwick'], // SAMPLE apart from Morpeth
  social: [], // Full profile URLs: Google Business Profile, Facebook, Instagram

  // Where quote requests are posted (Formspree, Netlify, your own API...).
  // Empty = the form writes an email in the visitor's own mail app instead.
  formEndpoint: '',

  // Shown only when filled in. Add real ones only.
  credentials: [], // e.g. 'Gas Safe registered, no. 123456'
  reviews: [], // e.g. { text: '...', name: 'A. Customer', place: 'Morpeth' }

  // Guide prices in pounds as [low, high]. SAMPLE: set from public UK averages,
  // not from your rates. See README.
  pricesAreSample: true,
  pricing: {
    kitchen: {
      label: 'Kitchen',
      sizes: {
        small: { label: 'Small', hint: 'About 8 units', labour: [1700, 2600], scale: 0.7, days: 7 },
        medium: { label: 'Medium', hint: 'About 12 units', labour: [2900, 4500], scale: 1, days: 10 },
        large: { label: 'Large', hint: 'About 16 units', labour: [4200, 6500], scale: 1.35, days: 13 },
      },
      types: {
        laminate: { label: 'Laminate worktop', add: [300, 700], days: 0, supply: true },
        wood: { label: 'Solid wood worktop', add: [900, 1800], days: 0, supply: true },
        quartz: { label: 'Quartz worktop', add: [2500, 4500], days: 1, supply: true },
      },
      supplyLabel: 'Units and doors',
      typeLabel: 'Worktop',
      tiers: {
        essential: { label: 'Essential', cost: [2000, 3500] },
        mid: { label: 'Mid-range', cost: [4000, 6500] },
        premium: { label: 'Premium', cost: [7000, 10000] },
      },
      extras: {
        ripout: { label: 'Remove the old kitchen', cost: [500, 900], days: 1, on: true },
        appliances: { label: 'New appliances', cost: [900, 2500], days: 0, on: false },
        tiling: { label: 'Splashback tiling', cost: [300, 700], days: 1, on: true },
        floor: { label: 'New floor', cost: [600, 1500], days: 1, on: false },
        electrics: { label: 'New sockets, lights or circuits', cost: [500, 1200], days: 1, on: false },
        move: { label: 'Move the sink or cooker', cost: [600, 1500], days: 1, on: false },
        decorate: { label: 'Plaster and decorate', cost: [700, 1500], days: 2, on: false },
      },
    },
    bathroom: {
      label: 'Bathroom',
      sizes: {
        small: { label: 'En suite', hint: 'Up to 3 m²', labour: [1900, 2700], scale: 0.85, days: 5 },
        medium: { label: 'Family', hint: '4 to 6 m²', labour: [2600, 3800], scale: 1, days: 7 },
        large: { label: 'Large', hint: 'Over 6 m²', labour: [3600, 5200], scale: 1.3, days: 9 },
      },
      types: {
        bath: { label: 'Bath with shower', add: [0, 0], days: 0 },
        shower: { label: 'Walk-in shower', add: [400, 900], days: 0 },
        wetroom: { label: 'Wet room', add: [1200, 2200], days: 2 },
      },
      supplyLabel: 'Suite, taps and materials',
      typeLabel: 'Bathing',
      tiers: {
        essential: { label: 'Essential', cost: [900, 1800] },
        mid: { label: 'Mid-range', cost: [1800, 3500] },
        premium: { label: 'Premium', cost: [4000, 8000] },
      },
      extras: {
        ripout: { label: 'Remove the old bathroom', cost: [600, 1000], days: 1, on: true },
        tiling: { label: 'Full wall tiling', cost: [950, 1250], days: 2, on: true },
        electrics: { label: 'Lighting and extractor fan', cost: [300, 900], days: 1, on: false },
        heating: { label: 'Electric underfloor heating', cost: [300, 600], days: 1, on: false },
        rail: { label: 'Heated towel rail', cost: [200, 450], days: 0, on: false },
        move: { label: 'Move the toilet or soil pipe', cost: [500, 1500], days: 1, on: false },
        decorate: { label: 'Plaster and decorate', cost: [700, 1500], days: 2, on: false },
      },
    },
  },
};
