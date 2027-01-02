/* Alterect Plug: shared content for every design direction.
 *
 * REAL (from alterectplug.in, Dec 2026): brand name, logo + wordmark, tagline lines, the three chargers
 * (names, outputs, specs, prices), the four-step install scope, the four problems/answers, founder name,
 * title, quote and story, the AC/DC name origin, standards, support email, Hyderabad HQ.
 *
 * SAMPLE (flag on screen, never present as real): every station, stall count, tariff and status
 * (the current site itself marks its station list as fictional), the extra Hyderabad stations, the
 * highway routes and stops, the network figures (42,890 stalls, 99.8% uptime: copied from the current site,
 * which labels them demo; confirm before launch), ROI assumptions, car battery figures (approximate),
 * wallet balance. Show a small note such as "Station data is sample content" on pages that use it.
 *
 * Images: paths are relative to /shared/. Use AP_IMG(path). Stock images are logged in img/stock/SOURCES.json.
 */
window.AP_DATA = {
  brand: {
    name: 'Alterect Plug',
    company: 'Alterect Plug Pvt Ltd',
    logo: 'img/brand/logo-mark.png',            // navy "A" with plug, transparent PNG 514x514
    logoWhite: 'img/brand/logo-mark-white.png',
    wordmark: 'img/brand/wordmark.png',          // "ALTERECT PLUG" navy, 1186x87
    wordmarkWhite: 'img/brand/wordmark-white.png',
    colors: { navy: '#0C1222', red: '#E10600', black: '#0A0A0A', grey: '#6B6B6B', line: '#E5E5E5' },
    tagline: 'One universal platform for every charging station.',
    lines: ['One universal platform', 'One wallet', 'Every station', 'Ignite the spark'],
    signoff: 'Ignite the spark',
    intro: 'Drivers juggle a dozen vendor apps, a wallet of RFID cards, and stalls that turn out to be broken on arrival. Alterect Plug lists every station on one map, bills it to one balance, and starts the session over ISO 15118 Plug & Charge.',
    email: 'support@alterectplug.in',
    city: 'Hyderabad, India',
    hq: { label: 'Hyderabad, India', lat: 17.3850, lng: 78.4867 },
    standards: ['ISO 15118', 'OCPP 2.0.1', 'OCPI 2.2.1'],
    responseTime: 'Within two business days',
    scope: 'Home, commercial, fleet, and highway sites',
    social: null,   // none found on the current site
    phone: null     // none found on the current site
  },

  founder: {
    name: 'Laxmi Kumar Rachamalla',
    title: 'Founder and CEO',
    hq: 'Hyderabad, India',
    focus: 'AC and DC interoperability',
    quote: 'Charging should be as dependable as plugging a lamp into a wall socket.',
    story: [
      'The car industry spent a century making engines dependable. Then an EV owner pulls up to a charger and meets an app that will not log in, a card reader that is broken, and a stall somebody else is already using.',
      'We built Alterect Plug to close that gap. One wallet covers AC destination charging and DC fast corridors, so a driver never has to work out which network they are standing in front of. We sell kilowatts; the job is to make buying them unremarkable.'
    ],
    photo: null     // no founder photo on the current site ("No stock portrait"); do not use a stock face
  },

  origin: 'The name Alterect joins Nikola Tesla\'s Alternating Current to Thomas Edison\'s Direct Current. Today the platform covers Level 2 AC chargers and 350 kW DC fast chargers in one app.',

  // Network figures as shown on the current site (which labels them demo). sample: true
  metrics: [
    { key: 'networks', label: 'Networks aggregated', value: 100, suffix: '%', sample: true },
    { key: 'uptime', label: 'Verified uptime', value: 99.8, suffix: '%', decimals: 1, sample: true },
    { key: 'tap', label: 'To start a charge', value: 1, suffix: ' tap', sample: false },
    { key: 'stalls', label: 'Stalls polling live', value: 42890, suffix: '', sample: true }
  ],

  problems: [
    { n: '01', today: 'A dozen apps, a dozen balances', fix: 'Every network on one map',
      todayText: 'Drivers install 10 or more regional apps (Tata Power EZ, ChargeZone, Statiq, Jio-bp Pulse) and keep a separate balance in each.',
      fixText: 'Stalls across public, commercial, municipal and private networks, plotted on one map.' },
    { n: '02', today: 'Stall data that is out of date', fix: 'Live OCPP and OCPI polling',
      todayText: 'Status feeds lag, so a stall shown as free is often occupied or out of order when you arrive.',
      fixText: 'Status is read from the chargers themselves over OCPP and OCPI, not copied from a network feed.' },
    { n: '03', today: 'AC and DC use different connectors', fix: 'AC and DC on the same account',
      todayText: 'Type 2 at the mall, CCS2 on the highway, CHAdeMO now and then, each on a different network.',
      fixText: 'Level 2 AC and DC fast charging live on one account, filtered by the connector your car uses.' },
    { n: '04', today: 'Payments that fail underground', fix: 'Wallet and Plug & Charge',
      todayText: 'No signal in the basement car park means the app, the UPI payment and the session all stall.',
      fixText: 'One prepaid wallet, and ISO 15118 Plug & Charge starts the session when the cable goes in.' }
  ],

  // Chargers sold with installation: REAL names, specs and prices from the current site.
  // `products` is the generic name so shared tools can find them.
  products: [
    { id: 'home-pro', name: 'Alterect Home Pro', segment: 'Residential', tag: 'Home charging',
      blurb: 'Level 2 AC home charging on an off-peak schedule.',
      outputKw: 7.4, outputLabel: '7.4 kW', type: 'AC',
      price: 68000, priceLabel: '₹68,000', priceNote: '+ installation',
      specs: { Voltage: '230V Single-Phase AC', Amperage: '32 Amp', Cable: '7.5 m all-weather cable', Warranty: '3-year replacement warranty' },
      bestFor: 'Homes and villas with a dedicated parking spot',
      image: 'img/stock/ac-charger-wallbox-1.webp', thumb: 'img/stock/ac-charger-wallbox-1-sm.webp' },
    { id: 'commercial-dual', name: 'Alterect Commercial Dual', segment: 'Commercial', tag: 'Most popular with hosts',
      blurb: 'Two-port commercial station on OCPP 2.0.1.',
      outputKw: 22, outputLabel: '22 kW', outputSub: 'Dual 11 kW', type: 'AC',
      price: 345000, priceLabel: '₹3,45,000', priceNote: '+ civil and DISCOM work',
      specs: { Voltage: '415V 3-Phase AC', Amperage: 'Dual 32A balanced outputs', Cable: 'Dual 6.5 m retractable cables', Warranty: '5-year SLA with 48h on-site support' },
      bestFor: 'Offices, apartments, malls, hotels and restaurants',
      image: 'img/stock/ev-charging-underground-1.webp', thumb: 'img/stock/ev-charging-underground-1-sm.webp' },
    { id: 'ultra-dc', name: 'Alterect Ultra DC Hub', segment: 'Ultra-fast', tag: 'For highways and fleets',
      blurb: '150-360 kW DC hub for highway corridors and fleet depots.',
      outputKw: 360, outputLabel: '150 to 360 kW', type: 'DC',
      price: null, priceFrom: 3800000, priceLabel: 'Custom quote', priceSub: '₹38,00,000+', priceNote: 'custom quote',
      specs: { Voltage: '200V - 1000V DC', Amperage: 'Up to 500A liquid-cooled', Cable: 'Liquid-cooled 4.5 m cables', Warranty: '10-year maintenance programme' },
      bestFor: 'Highway corridors, fleet depots, charging plazas',
      image: 'img/brand/dc-fast-charger.webp', thumb: 'img/brand/dc-fast-charger-sm.webp',
      imageNote: 'Photo from the current site is AI-generated and shows a fictional "TERRAFAST" brand; replace with a real Alterect unit photo before launch.' }
  ],

  installSteps: [
    { n: '01', title: 'Site survey and load calculation', text: 'An engineer checks the parking spot, the supply and the load the building can take.' },
    { n: '02', title: 'Permit filing and utility application', text: 'We file the permits and the DISCOM application for you.' },
    { n: '03', title: 'Licensed electrical installation', text: 'Licensed electricians run the cabling, protection and mounting.' },
    { n: '04', title: 'Commissioning and live monitoring', text: 'The charger goes live on the network and is monitored from day one.' }
  ],

  audiences: [
    { id: 'driver', label: 'EV drivers', line: 'One map, one wallet, every charger.', cta: 'Find a charger', href: 'stations.html' },
    { id: 'host', label: 'Station hosts', line: 'Put a charger at your site and earn on every session.', cta: 'See the ROI', href: 'quote.html' },
    { id: 'fleet', label: 'Commercial fleets', line: 'Depot DC hubs and one bill for every driver.', cta: 'Plan a depot', href: 'quote.html' },
    { id: 'home', label: 'Home owners', line: 'A 7.4 kW charger, installed, on an off-peak schedule.', cta: 'Get Home Pro', href: 'charger.html?id=home-pro' }
  ],

  connectors: ['CCS2', 'Type 2', 'CHAdeMO'],

  // SAMPLE stations. The first six are the (fictional) list from the current site; the rest are extra sample
  // Hyderabad stations so the city map has enough pins. Coordinates are approximate real places.
  stations: [
    { id: 'hyperhub-hitec', name: 'Alterect HyperHub, Hitec City', network: 'Alterect Network', aggregated: false, city: 'Hyderabad', area: 'Madhapur, Hitec City, Hyderabad 500081', lat: 17.4474, lng: 78.3762, connectors: ['CCS2', 'Type 2'], kw: 350, kind: 'DC', tariff: 21.5, stalls: 12, open: 10, amenities: ['Cafe', 'Restrooms', 'Covered'], hours: '24 hours', sample: true },
    { id: 'lower-parel', name: 'Lower Parel Energy Terminal', network: 'ChargeZone', aggregated: true, city: 'Mumbai', area: 'Lower Parel, Mumbai', lat: 18.9953, lng: 72.8300, connectors: ['CCS2', 'CHAdeMO'], kw: 175, kind: 'DC', tariff: 23.0, stalls: 8, open: 4, amenities: ['Restrooms'], hours: '24 hours', sample: true },
    { id: 'cyber-city', name: 'Cyber City Fleet & Public Depot', network: 'Tata Power EZ', aggregated: true, city: 'Gurugram', area: 'DLF Cyber City, Gurugram', lat: 28.4950, lng: 77.0895, connectors: ['CCS2'], kw: 250, kind: 'DC', tariff: 22.4, stalls: 6, open: 1, amenities: ['Fleet bays'], hours: '24 hours', sample: true },
    { id: 'indiranagar', name: 'Indiranagar Community Level 2', network: 'Alterect Municipal', aggregated: false, city: 'Bengaluru', area: 'Indiranagar, Bengaluru', lat: 12.9784, lng: 77.6408, connectors: ['Type 2'], kw: 22, kind: 'AC', tariff: 12.0, stalls: 6, open: 6, amenities: ['Street parking'], hours: '6 am to 11 pm', sample: true },
    { id: 'expressway-superhub', name: 'Mumbai-Pune Expressway Superhub', network: 'Statiq', aggregated: true, city: 'Khalapur', area: 'Mumbai-Pune Expressway, Khalapur', lat: 18.8180, lng: 73.2800, connectors: ['CCS2', 'Type 2', 'CHAdeMO'], kw: 350, kind: 'DC', tariff: 20.8, stalls: 16, open: 7, amenities: ['Food court', 'Restrooms'], hours: '24 hours', sample: true },
    { id: 'koramangala', name: 'Koramangala Destination Chargers', network: 'Alterect Destination', aggregated: false, city: 'Bengaluru', area: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245, connectors: ['Type 2'], kw: 11.5, kind: 'AC', tariff: 11.0, stalls: 4, open: 3, amenities: ['Mall parking'], hours: '10 am to 10 pm', sample: true },
    { id: 'financial-district', name: 'Financial District ORR Hub', network: 'Tata Power EZ', aggregated: true, city: 'Hyderabad', area: 'Nanakramguda, Financial District', lat: 17.4239, lng: 78.3420, connectors: ['CCS2'], kw: 120, kind: 'DC', tariff: 22.0, stalls: 8, open: 5, amenities: ['Covered', 'Cafe'], hours: '24 hours', sample: true },
    { id: 'jubilee-hills', name: 'Jubilee Hills Road 36 Destination', network: 'Alterect Destination', aggregated: false, city: 'Hyderabad', area: 'Road No. 36, Jubilee Hills', lat: 17.4326, lng: 78.4071, connectors: ['Type 2'], kw: 22, kind: 'AC', tariff: 13.0, stalls: 4, open: 2, amenities: ['Restaurants nearby'], hours: '8 am to midnight', sample: true },
    { id: 'rgia-plaza', name: 'Airport Plaza, Shamshabad', network: 'Statiq', aggregated: true, city: 'Hyderabad', area: 'RGIA, Shamshabad', lat: 17.2403, lng: 78.4294, connectors: ['CCS2', 'CHAdeMO'], kw: 240, kind: 'DC', tariff: 24.0, stalls: 10, open: 8, amenities: ['Restrooms', 'Food court'], hours: '24 hours', sample: true },
    { id: 'kondapur', name: 'Kondapur Tech Park', network: 'ChargeZone', aggregated: true, city: 'Hyderabad', area: 'Kondapur', lat: 17.4615, lng: 78.3639, connectors: ['Type 2'], kw: 11, kind: 'AC', tariff: 12.5, stalls: 6, open: 0, amenities: ['Office parking'], hours: '7 am to 10 pm', sample: true },
    { id: 'secunderabad', name: 'Secunderabad Station Lot', network: 'Jio-bp Pulse', aggregated: true, city: 'Hyderabad', area: 'Secunderabad', lat: 17.4337, lng: 78.5016, connectors: ['CCS2', 'Type 2'], kw: 60, kind: 'DC', tariff: 19.5, stalls: 4, open: 3, amenities: ['Rail station'], hours: '24 hours', sample: true },
    { id: 'begumpet', name: 'Begumpet Mall Level 2', network: 'Alterect Destination', aggregated: false, city: 'Hyderabad', area: 'Begumpet', lat: 17.4447, lng: 78.4664, connectors: ['Type 2'], kw: 22, kind: 'AC', tariff: 12.0, stalls: 6, open: 4, amenities: ['Mall parking', 'Cafe'], hours: '10 am to 11 pm', sample: true }
  ],

  // SAMPLE highway corridors for route planning. km = distance from the start.
  routes: [
    { id: 'hyd-blr', from: 'Hyderabad', to: 'Bengaluru', road: 'NH44', km: 575, sample: true, stops: [
      { km: 0, name: 'Alterect HyperHub, Hitec City', kw: 350, tariff: 21.5, network: 'Alterect Network' },
      { km: 95, name: 'Jadcherla Highway Plaza', kw: 120, tariff: 21.0, network: 'Statiq' },
      { km: 215, name: 'Kurnool Bypass Hub', kw: 180, tariff: 21.5, network: 'Alterect Network' },
      { km: 355, name: 'Anantapur Food Court', kw: 60, tariff: 20.0, network: 'Tata Power EZ' },
      { km: 450, name: 'Penukonda Truck Stop', kw: 120, tariff: 21.0, network: 'ChargeZone' },
      { km: 575, name: 'Hebbal, Bengaluru', kw: 150, tariff: 22.5, network: 'Jio-bp Pulse' } ] },
    { id: 'hyd-vjw', from: 'Hyderabad', to: 'Vijayawada', road: 'NH65', km: 275, sample: true, stops: [
      { km: 0, name: 'Secunderabad Station Lot', kw: 60, tariff: 19.5, network: 'Jio-bp Pulse' },
      { km: 55, name: 'Choutuppal Dhaba Stop', kw: 60, tariff: 19.0, network: 'Statiq' },
      { km: 135, name: 'Suryapet Highway Hub', kw: 150, tariff: 21.0, network: 'Alterect Network' },
      { km: 180, name: 'Kodad Rest Area', kw: 30, tariff: 18.5, network: 'Tata Power EZ' },
      { km: 275, name: 'Benz Circle, Vijayawada', kw: 120, tariff: 21.5, network: 'ChargeZone' } ] },
    { id: 'hyd-wgl', from: 'Hyderabad', to: 'Warangal', road: 'NH163', km: 145, sample: true, stops: [
      { km: 0, name: 'Begumpet Mall Level 2', kw: 22, tariff: 12.0, network: 'Alterect Destination' },
      { km: 50, name: 'Bhongir Fort Road', kw: 60, tariff: 19.5, network: 'Statiq' },
      { km: 85, name: 'Jangaon Highway Hub', kw: 120, tariff: 21.0, network: 'Alterect Network' },
      { km: 145, name: 'Hanamkonda Chowrasta', kw: 60, tariff: 20.0, network: 'Tata Power EZ' } ] }
  ],

  // Popular Indian EVs. APPROXIMATE usable battery (kWh), max AC and DC charge rates (kW), range (km, real-world estimate).
  // For estimates only; label "approximate" on screen.
  cars: [
    { id: 'nexon-ev', name: 'Tata Nexon EV 45', battery: 45, acKw: 7.2, dcKw: 60, rangeKm: 330, connector: 'CCS2' },
    { id: 'punch-ev', name: 'Tata Punch EV LR', battery: 35, acKw: 7.2, dcKw: 50, rangeKm: 270, connector: 'CCS2' },
    { id: 'tiago-ev', name: 'Tata Tiago EV LR', battery: 24, acKw: 3.3, dcKw: 25, rangeKm: 190, connector: 'CCS2' },
    { id: 'xuv400', name: 'Mahindra XUV400', battery: 39.4, acKw: 7.2, dcKw: 50, rangeKm: 300, connector: 'CCS2' },
    { id: 'be6', name: 'Mahindra BE 6', battery: 79, acKw: 11, dcKw: 175, rangeKm: 500, connector: 'CCS2' },
    { id: 'zs-ev', name: 'MG ZS EV', battery: 50.3, acKw: 7.4, dcKw: 76, rangeKm: 360, connector: 'CCS2' },
    { id: 'windsor', name: 'MG Windsor EV', battery: 38, acKw: 7.4, dcKw: 45, rangeKm: 260, connector: 'CCS2' },
    { id: 'creta-ev', name: 'Hyundai Creta Electric LR', battery: 51.4, acKw: 11, dcKw: 100, rangeKm: 390, connector: 'CCS2' },
    { id: 'atto3', name: 'BYD Atto 3', battery: 60.5, acKw: 7, dcKw: 88, rangeKm: 420, connector: 'CCS2' }
  ],

  settings: {
    holdMinutes: 15,                 // real feature on the current site: "a 15-minute hold"
    walletTopUps: [500, 1000, 2000, 5000],
    walletStart: 0,
    homeTariff: 7.5,                 // SAMPLE ₹/kWh residential (TSSPDCL slab varies)
    petrolPerKm: 7.0,                // SAMPLE ₹/km for a petrol hatchback, for savings comparisons
    gstPct: 18,
    roi: {                           // SAMPLE assumptions for the host ROI calculator
      electricityCost: 8.0,          // ₹/kWh paid by the host (commercial EV tariff, approximate)
      platformFeePct: 10,            // share kept by the platform (placeholder)
      defaultTariff: { 'commercial-dual': 14, 'ultra-dc': 22, 'home-pro': 0 },
      defaultSessionsPerDay: { 'commercial-dual': 6, 'ultra-dc': 18, 'home-pro': 1 },
      defaultKwhPerSession: { 'commercial-dual': 18, 'ultra-dc': 30, 'home-pro': 20 },
      installEstimate: { 'home-pro': 15000, 'commercial-dual': 60000, 'ultra-dc': 600000 }  // SAMPLE install + civil
    }
  },

  faq: [
    { q: 'Which networks can I use?', a: 'Alterect stations plus aggregated networks such as Tata Power EZ, ChargeZone, Statiq and Jio-bp Pulse, on one map and one wallet.' },
    { q: 'What is Plug & Charge?', a: 'ISO 15118 lets a compatible car identify itself to the charger, so the session starts and bills to your wallet when you plug in. No app, card or QR code.' },
    { q: 'Do you install the charger?', a: 'Yes. One supplier covers the site survey, permits, DISCOM application, licensed electrical work and commissioning.' },
    { q: 'How fast do you reply?', a: 'Installation requests get an answer within two business days.' }
  ],

  // Images worth using as heroes / mood (all relative to /shared/).
  heroes: [
    { src: 'img/brand/hero-ev-plug.webp', desc: 'Black and white EV charging at a lit station at night (from the current site)', own: true },
    { src: 'img/stock/ev-charging-garage-night-1.webp', desc: 'Black EV charging in a garage, portrait' },
    { src: 'img/stock/ev-night-headlights-1.webp', desc: 'White EV, headlights on, dark, portrait' },
    { src: 'img/stock/city-night-light-trails-1.webp', desc: 'Red light trails, night city, portrait' },
    { src: 'img/stock/highway-aerial-hyderabad-1.webp', desc: 'Highway near Hyderabad, aerial, portrait' },
    { src: 'img/stock/hyderabad-flyover-skyline-1.webp', desc: 'Flyovers and towers, landscape' },
    { src: 'img/stock/charminar-night-1.webp', desc: 'Charminar at night, portrait' }
  ]
};
window.AP_IMG = function (p) { return (window.AP_BASE || '../shared/') + p; };
