(() => {
  'use strict';

  const STORAGE_KEY = 'solara_voyages_v1';

  // Custom cohesive SVG scenic artwork (zero external image dependencies)
  let posterSeq = 0;
  function artPoster(theme) {
    const uid = ++posterSeq;
    const scenes = {
      santorini: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sa-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d6fa5"/><stop offset="65%" stop-color="#6cc1e6"/><stop offset="100%" stop-color="#fce1c4"/></linearGradient></defs><rect width="480" height="300" fill="url(#sa-${uid})"/><circle cx="380" cy="70" r="34" fill="#fff5d6"/><rect y="195" width="480" height="105" fill="#0d5b85"/><path d="M0 220 Q120 208 240 220 T480 218 L480 300 L0 300 Z" fill="#0b4a6e"/><path d="M0 198 L160 155 L260 175 L340 210 L0 215 Z" fill="#c98e7c"/><rect x="40" y="138" width="58" height="40" rx="3" fill="#fff"/><rect x="108" y="120" width="66" height="58" rx="3" fill="#f7f5f0"/><path d="M116 120 A25 25 0 0 1 166 120 Z" fill="#1870c4"/><rect x="186" y="146" width="52" height="38" rx="3" fill="#fff"/><path d="M196 146 A16 16 0 0 1 228 146 Z" fill="#1870c4"/><rect x="64" y="152" width="12" height="16" rx="6" fill="#0e4f5c"/><rect x="135" y="138" width="12" height="18" rx="6" fill="#0e4f5c"/><path d="M350 222 Q390 215 415 222 L405 228 L358 228 Z" fill="#fff"/><path d="M380 220 L380 185 L402 216 Z" fill="#fefefe"/></svg>`,
      kyoto: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ky-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3a683"/><stop offset="55%" stop-color="#f7d794"/><stop offset="100%" stop-color="#cf6a87"/></linearGradient></defs><rect width="480" height="300" fill="url(#ky-${uid})"/><circle cx="240" cy="110" r="56" fill="#fff1d0" opacity="0.85"/><path d="M0 205 Q140 140 280 190 T480 175 L480 300 L0 300 Z" fill="#5b3256"/><path d="M0 235 Q180 195 480 225 L480 300 L0 300 Z" fill="#2d1e2f"/><rect x="205" y="128" width="70" height="95" fill="#c0392b"/><polygon points="180,132 240,104 300,132" fill="#2c2427"/><polygon points="190,158 240,134 290,158" fill="#2c2427"/><polygon points="198,184 240,162 282,184" fill="#2c2427"/><rect x="234" y="80" width="12" height="28" fill="#2c2427"/><path d="M340 300 Q340 210 380 180 Q415 205 430 165" stroke="#2d1e2f" stroke-width="6" fill="none"/><circle cx="382" cy="175" r="24" fill="#ff9eb5"/><circle cx="412" cy="168" r="22" fill="#ffb7c5"/><circle cx="436" cy="182" r="18" fill="#ff8fab"/><circle cx="110" cy="195" r="26" fill="#ff9eb5" opacity="0.9"/><circle cx="72" cy="205" r="20" fill="#ffb7c5"/></svg>`,
      banff: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bn-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b4965"/><stop offset="60%" stop-color="#62b6cb"/><stop offset="100%" stop-color="#cae9ff"/></linearGradient></defs><rect width="480" height="300" fill="url(#bn-${uid})"/><circle cx="96" cy="68" r="28" fill="#fffbe6"/><polygon points="0,210 120,90 230,210" fill="#3a5a6b"/><polygon points="92,118 120,90 148,118 130,126 112,118" fill="#eef7fb"/><polygon points="130,210 265,68 410,210" fill="#244252"/><polygon points="228,107 265,68 304,107 284,118 265,104 245,118" fill="#fff"/><polygon points="310,210 420,108 480,175 480,210" fill="#335465"/><rect y="205" width="480" height="95" fill="#136f82"/><path d="M0 245 Q120 236 240 245 T480 242 L480 300 L0 300 Z" fill="#0d5666"/><polygon points="38,245 55,190 72,245" fill="#0b3b36"/><polygon points="68,245 88,176 108,245" fill="#0f4c45"/><polygon points="410,245 426,184 442,245" fill="#0b3b36"/></svg>`,
      amalfi: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="am-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c7da0"/><stop offset="60%" stop-color="#89c2d9"/><stop offset="100%" stop-color="#fde4cf"/></linearGradient></defs><rect width="480" height="300" fill="url(#am-${uid})"/><circle cx="95" cy="75" r="32" fill="#fff3c4"/><path d="M180 210 L260 110 L480 75 L480 215 Z" fill="#8d7966"/><rect x="275" y="138" width="44" height="34" fill="#f4a261"/><rect x="328" y="118" width="48" height="40" fill="#e76f51"/><rect x="384" y="102" width="52" height="44" fill="#fefae0"/><rect x="305" y="166" width="50" height="34" fill="#e9c46a"/><rect x="364" y="152" width="48" height="36" fill="#f2cc8f"/><rect y="205" width="480" height="95" fill="#0a6a80"/><path d="M0 240 Q130 228 260 240 T480 236 L480 300 L0 300 Z" fill="#085366"/><path d="M120 232 L175 232 L162 241 L130 241 Z" fill="#fff"/><path d="M148 232 L148 202 L168 228 Z" fill="#d95d39"/></svg>`,
      reykjavik: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rk-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b132b"/><stop offset="60%" stop-color="#1c2541"/><stop offset="100%" stop-color="#3a506b"/></linearGradient></defs><rect width="480" height="300" fill="url(#rk-${uid})"/><path d="M0 115 Q120 45 240 105 T480 65 L480 120 Q360 155 240 130 T0 155 Z" fill="#34d399" opacity="0.48"/><path d="M0 90 Q160 135 320 75 T480 95 L480 118 Q320 100 160 158 T0 112 Z" fill="#38bdf8" opacity="0.38"/><circle cx="75" cy="40" r="2" fill="#fff"/><circle cx="150" cy="28" r="1.5" fill="#fff"/><circle cx="310" cy="44" r="2" fill="#fff"/><circle cx="420" cy="30" r="1.5" fill="#fff"/><polygon points="0,225 130,130 270,225" fill="#162036"/><polygon points="180,225 335,120 480,225" fill="#10182b"/><rect y="220" width="480" height="80" fill="#0d1b2a"/><polygon points="215,220 235,172 255,220" fill="#e2e8f0"/><rect x="230" y="196" width="10" height="24" fill="#fbbf24" opacity="0.85"/></svg>`,
      bali: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bl-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b5876"/><stop offset="55%" stop-color="#f39c6b"/><stop offset="100%" stop-color="#ffd89b"/></linearGradient></defs><rect width="480" height="300" fill="url(#bl-${uid})"/><circle cx="240" cy="145" r="46" fill="#fff4c4"/><path d="M0 198 Q120 165 240 190 T480 170 L480 300 L0 300 Z" fill="#2d6a4f"/><path d="M0 220 Q150 188 300 222 T480 205 L480 300 L0 300 Z" fill="#1b4332"/><path d="M0 248 Q160 220 340 252 T480 240 L480 300 L0 300 Z" fill="#081c15"/><rect x="195" y="128" width="18" height="72" fill="#1f1f1f"/><rect x="267" y="128" width="18" height="72" fill="#1f1f1f"/><polygon points="184,128 214,128 205,112 192,112" fill="#1f1f1f"/><polygon points="256,128 286,128 278,112 264,112" fill="#1f1f1f"/></svg>`,
      petra: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pt-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5c2d1e"/><stop offset="60%" stop-color="#c97b53"/><stop offset="100%" stop-color="#f2c6a0"/></linearGradient></defs><rect width="480" height="300" fill="url(#pt-${uid})"/><circle cx="240" cy="58" r="30" fill="#ffe8c2" opacity="0.7"/><polygon points="0,0 130,0 148,300 0,300" fill="#7c3d29"/><polygon points="480,0 350,0 332,300 480,300" fill="#6b3220"/><rect x="180" y="95" width="120" height="175" fill="#d4845f"/><polygon points="172,155 240,122 308,155" fill="#b86b49"/><rect x="192" y="160" width="14" height="95" fill="#9c5438"/><rect x="218" y="160" width="14" height="95" fill="#9c5438"/><rect x="248" y="160" width="14" height="95" fill="#9c5438"/><rect x="274" y="160" width="14" height="95" fill="#9c5438"/><rect x="226" y="205" width="28" height="55" fill="#2b120b"/><rect y="255" width="480" height="45" fill="#9e5337"/></svg>`,
      swiss: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sw-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#274c77"/><stop offset="65%" stop-color="#6096ba"/><stop offset="100%" stop-color="#e7ecef"/></linearGradient></defs><rect width="480" height="300" fill="url(#sw-${uid})"/><circle cx="390" cy="68" r="28" fill="#fffdf2"/><polygon points="40,220 205,58 355,220" fill="#526c80"/><polygon points="170,92 205,58 242,96 220,106 205,94 188,108" fill="#fff"/><polygon points="240,220 365,98 480,220" fill="#3a5366"/><polygon points="342,120 365,98 390,124 368,132" fill="#f8fbff"/><path d="M0 218 Q180 198 360 220 T480 210 L480 300 L0 300 Z" fill="#4f8a5b"/><rect x="120" y="202" width="52" height="30" fill="#6d4c41"/><polygon points="110,204 146,184 182,204" fill="#3e2723"/><rect x="140" y="214" width="12" height="18" fill="#ffd166"/></svg>`,
      marrakech: `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mk-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c44536"/><stop offset="60%" stop-color="#e07a5f"/><stop offset="100%" stop-color="#f4d35e"/></linearGradient></defs><rect width="480" height="300" fill="url(#mk-${uid})"/><circle cx="365" cy="86" r="40" fill="#fff1bd" opacity="0.9"/><path d="M0 205 Q120 175 240 200 T480 185 L480 300 L0 300 Z" fill="#9c3d2e"/><rect x="90" y="96" width="54" height="140" fill="#822f22"/><rect x="102" y="72" width="30" height="24" fill="#822f22"/><circle cx="117" cy="64" r="7" fill="#f4d35e"/><rect x="180" y="168" width="210" height="75" fill="#b54b38"/><path d="M265 243 L265 196 A22 22 0 0 1 309 196 L309 243 Z" fill="#2c1614"/><rect y="238" width="480" height="62" fill="#6d231a"/></svg>`
    };
    return scenes[theme] || scenes.santorini;
  }

  const DESTINATIONS = [
    {
      id: 'santorini',
      name: 'Santorini Caldera',
      country: 'Greece',
      region: 'Europe',
      category: 'Beach',
      price: 1680,
      duration: 5,
      rating: 4.9,
      reviews: 312,
      bestSeason: 'May – Oct',
      tag: 'Most Popular',
      desc: 'Cliffside whitewashed suites overlooking deep Aegean blues, volcanic sunsets, and coastal vineyard tastings.',
      inclusions: ['Boutique cliffside stay', 'Daily Mediterranean breakfast', 'Sunset catamaran cruise', 'Volcanic winery tasting'],
      exclusions: ['International flights', 'Travel insurance', 'Personal shopping'],
      itinerary: [
        { day: 'Day 1', title: 'Arrival & Oia Sunset', desc: 'Private transfer to your cliffside hotel followed by sunset cocktails overlooking the caldera.' },
        { day: 'Day 2', title: 'Caldera Catamaran Sail', desc: 'Sail past the Red and White beaches with snorkeling stops and freshly grilled lunch on deck.' },
        { day: 'Day 3', title: 'Fira to Oia Trail & Winery', desc: 'Guided scenic morning hike ending with a 4-glass Assyrtiko tasting at a volcanic vineyard.' },
        { day: 'Day 4', title: 'Free Day & Spa', desc: 'Relax at the infinity pool or explore Pyrgos village cafés and local artisan galleries.' },
        { day: 'Day 5', title: 'Departure', desc: 'Leisurely breakfast and scheduled transfer to Santorini Airport.' }
      ]
    },
    {
      id: 'kyoto',
      name: 'Kyoto Heritage Escape',
      country: 'Japan',
      region: 'Asia',
      category: 'Heritage',
      price: 2150,
      duration: 6,
      rating: 4.95,
      reviews: 428,
      bestSeason: 'Mar – May',
      tag: 'Top Rated',
      desc: 'Bamboo groves, lantern-lit wooden teahouses, crimson torii gates, and restorative traditional ryokan nights.',
      inclusions: ['5 nights boutique hotel & ryokan', 'Tea ceremony experience', 'Guided Fushimi Inari & Gion walk', 'Breakfast & 2 kaiseki dinners'],
      exclusions: ['International flights', 'Bullet train upgrades', 'Optional kimono rental'],
      itinerary: [
        { day: 'Day 1', title: 'Arrive in Kyoto', desc: 'Settle into central Kyoto and enjoy an evening lantern stroll through Pontocho Alley.' },
        { day: 'Day 2', title: 'Arashiyama Bamboo & Temples', desc: 'Early visit to the bamboo forest, Tenryu-ji gardens, and scenic riverside lunch.' },
        { day: 'Day 3', title: 'Fushimi Inari & Tea Ritual', desc: 'Walk the mountain torii gates and join a master-led matcha ceremony in Uji.' },
        { day: 'Day 4', title: 'Gion & Kiyomizu-dera', desc: 'Explore wooden machiya lanes, pottery studios, and panoramic temple terraces.' },
        { day: 'Day 5', title: 'Nara Day Excursion', desc: 'Visit Todai-ji Temple and Nara Park with a local cultural historian.' },
        { day: 'Day 6', title: 'Morning Market & Departure', desc: 'Sample Nishiki Market specialties before your airport transfer.' }
      ]
    },
    {
      id: 'banff',
      name: 'Banff Alpine Retreat',
      country: 'Canada',
      region: 'North America',
      category: 'Mountain',
      price: 1490,
      duration: 5,
      rating: 4.88,
      reviews: 264,
      bestSeason: 'Jun – Sep',
      tag: 'Nature Pick',
      desc: 'Turquoise glacial lakes, dramatic Rockies peaks, pine-scented hikes, and cozy fireside timber lodges.',
      inclusions: ['Mountain lodge accommodation', 'Lake Louise & Moraine Lake shuttle', 'Guided Johnston Canyon hike', 'National park passes'],
      exclusions: ['Flights to Calgary', 'Meals not specified', 'Canoe rental fees'],
      itinerary: [
        { day: 'Day 1', title: 'Banff Village Welcome', desc: 'Check into your timber lodge and unwind in the evening outdoor hot pools.' },
        { day: 'Day 2', title: 'Lake Louise & Moraine Lake', desc: 'Sunrise photography stops and shoreline trails across emerald glacial waters.' },
        { day: 'Day 3', title: 'Icefields Parkway Drive', desc: 'Scenic coach excursion with glacier viewpoints and wildlife spotting.' },
        { day: 'Day 4', title: 'Johnston Canyon & Gondola', desc: 'Catwalk waterfall trek followed by Sulphur Mountain panoramic gondola ride.' },
        { day: 'Day 5', title: 'Departure', desc: 'Morning espresso in Banff Avenue before return transfer to Calgary.' }
      ]
    },
    {
      id: 'amalfi',
      name: 'Amalfi Coast Riviera',
      country: 'Italy',
      region: 'Europe',
      category: 'Beach',
      price: 2290,
      duration: 6,
      rating: 4.92,
      reviews: 219,
      bestSeason: 'May – Sep',
      tag: 'Romantic',
      desc: 'Pastel cliff villages, lemon groves, coastal boat cruises to Capri, and sunlit trattoria dinners.',
      inclusions: ['Sea-view boutique hotel', 'Capri boat day trip', 'Lemon grove cooking class', 'Daily breakfast'],
      exclusions: ['Flights to Naples', 'City tourist tax', 'Personal beverages'],
      itinerary: [
        { day: 'Day 1', title: 'Positano Check-in', desc: 'Scenic coastal transfer and welcome aperitivo overlooking the Tyrrhenian Sea.' },
        { day: 'Day 2', title: 'Capri by Boat', desc: 'Cruise around the Faraglioni sea stacks with free time in Anacapri.' },
        { day: 'Day 3', title: 'Ravello Gardens & Villas', desc: 'Cliffside terrace strolls and classical recital venue viewpoints.' },
        { day: 'Day 4', title: 'Amalfi Cooking Class', desc: 'Harvest organic lemons and craft handmade pasta with a local chef.' },
        { day: 'Day 5', title: 'Path of the Gods', desc: 'Iconic panoramic trail hike with afternoon beach club relaxation.' },
        { day: 'Day 6', title: 'Departure', desc: 'Morning coffee on your terrace followed by transfer to Naples.' }
      ]
    },
    {
      id: 'reykjavik',
      name: 'Reykjavik Aurora Quest',
      country: 'Iceland',
      region: 'Europe',
      category: 'Adventure',
      price: 1940,
      duration: 5,
      rating: 4.86,
      reviews: 198,
      bestSeason: 'Oct – Mar',
      tag: 'Bucket List',
      desc: 'Chase shimmering Northern Lights, bathe in geothermal lagoons, and traverse volcanic black-sand coasts.',
      inclusions: ['Design hotel in Reykjavik', 'Northern Lights guided chase', 'Golden Circle & geothermal spa', 'Daily Nordic breakfast'],
      exclusions: ['International airfare', 'Cold-weather gear rental', 'Lunches & dinners'],
      itinerary: [
        { day: 'Day 1', title: 'Arrive & Blue Lagoon', desc: 'Soak in milky mineral waters surrounded by mossy lava fields.' },
        { day: 'Day 2', title: 'Golden Circle Tour', desc: 'Explore Thingvellir Rift, erupting Geysir, and roaring Gullfoss waterfall.' },
        { day: 'Day 3', title: 'South Coast & Aurora Hunt', desc: 'Black-sand beaches by day; guided Northern Lights expedition after dark.' },
        { day: 'Day 4', title: 'Reykjavik Design Walk', desc: 'Discover Hallgrimskirkja, cozy bakeries, and harbor art studios.' },
        { day: 'Day 5', title: 'Departure', desc: 'Airport shuttle with scenic Reykjanes Peninsula views.' }
      ]
    },
    {
      id: 'bali',
      name: 'Ubud Wellness Sanctuary',
      country: 'Indonesia',
      region: 'Asia',
      category: 'Wellness',
      price: 1240,
      duration: 6,
      rating: 4.91,
      reviews: 356,
      bestSeason: 'Apr – Oct',
      tag: 'Best Value',
      desc: 'Emerald rice terraces, open-air sunrise yoga pavilions, Balinese healing rituals, and tropical villa calm.',
      inclusions: ['Private pool garden villa', 'Daily yoga & breathwork', '2 holistic spa treatments', 'Plant-rich breakfast daily'],
      exclusions: ['Flights to Denpasar', 'Visa on arrival fee', 'Evening dining'],
      itinerary: [
        { day: 'Day 1', title: 'Sanctuary Arrival', desc: 'Herbal welcome drink, flower bath, and sunset sound-healing session.' },
        { day: 'Day 2', title: 'Rice Terraces & Yoga', desc: 'Sunrise vinyasa flow followed by guided walk across Tegallalang terraces.' },
        { day: 'Day 3', title: 'Water Temple Ritual', desc: 'Cultural visit to Tirta Empul spring temple and Balinese lunch.' },
        { day: 'Day 4', title: 'Botanical Spa Day', desc: 'Two-hour traditional massage and herbal scrub in the jungle pavilion.' },
        { day: 'Day 5', title: 'Ubud Art & Cooking', desc: 'Organic market tour and hands-on traditional spice paste cooking.' },
        { day: 'Day 6', title: 'Departure', desc: 'Slow morning swim and private transfer to Ngurah Rai Airport.' }
      ]
    },
    {
      id: 'petra',
      name: 'Petra & Wadi Rum Trail',
      country: 'Jordan',
      region: 'Middle East',
      category: 'Heritage',
      price: 1580,
      duration: 5,
      rating: 4.89,
      reviews: 174,
      bestSeason: 'Mar – May',
      tag: 'Explorer',
      desc: 'Walk through rose-red canyon gateways to ancient carved monuments, then stargaze in a desert luxury camp.',
      inclusions: ['4 nights hotel & desert dome', 'Petra entry & licensed guide', 'Wadi Rum 4x4 safari', 'Half-board meals'],
      exclusions: ['Flights to Amman', 'Jordan Pass if separate', 'Tips for guides'],
      itinerary: [
        { day: 'Day 1', title: 'Arrive in Amman', desc: 'Transfer south along the scenic King’s Highway to Wadi Musa.' },
        { day: 'Day 2', title: 'Discover Ancient Petra', desc: 'Enter the Siq canyon to reach the Treasury, Monastery, and Royal Tombs.' },
        { day: 'Day 3', title: 'Wadi Rum Desert Camp', desc: 'Sunset 4x4 dune exploration and traditional Bedouin dinner under stars.' },
        { day: 'Day 4', title: 'Dead Sea Float', desc: 'Relax at the lowest point on Earth with mineral-rich mud treatments.' },
        { day: 'Day 5', title: 'Departure', desc: 'Transfer back to Queen Alia Airport.' }
      ]
    },
    {
      id: 'swiss',
      name: 'Swiss Alps Panoramic',
      country: 'Switzerland',
      region: 'Europe',
      category: 'Mountain',
      price: 2790,
      duration: 7,
      rating: 4.94,
      reviews: 281,
      bestSeason: 'Jun – Sep',
      tag: 'Luxury',
      desc: 'Scenic rail journeys past snow-capped peaks, wildflower meadows, lakeside promenades, and chalet charm.',
      inclusions: ['4-star alpine chalets', 'Swiss Half-Fare Rail Pass', 'Guided ridge hike', 'Daily Swiss breakfast'],
      exclusions: ['International flights', 'Peak cable-car add-ons', 'Lunches'],
      itinerary: [
        { day: 'Day 1', title: 'Arrive in Lucerne', desc: 'Chapel Bridge walk and twilight cruise across Lake Lucerne.' },
        { day: 'Day 2', title: 'Interlaken Scenic Rail', desc: 'Panoramic train ride linking turquoise lakes and towering peaks.' },
        { day: 'Day 3', title: 'Lauterbrunnen Valley', desc: 'Explore 72 waterfalls and car-free mountain villages by cableway.' },
        { day: 'Day 4', title: 'Alpine Meadow Hike', desc: 'Guided moderate trek overlooking the Eiger and Jungfrau massif.' },
        { day: 'Day 5', title: 'Zermatt Arrival', desc: 'Evening views of the iconic Matterhorn from your chalet balcony.' },
        { day: 'Day 6', title: 'Gornergrat Cogwheel', desc: 'High-altitude glacier panoramas and Swiss chocolate tasting.' },
        { day: 'Day 7', title: 'Departure', desc: 'Direct scenic rail link to Zurich Airport.' }
      ]
    },
    {
      id: 'marrakech',
      name: 'Marrakech & Atlas Oasis',
      country: 'Morocco',
      region: 'Africa',
      category: 'Adventure',
      price: 1120,
      duration: 4,
      rating: 4.82,
      reviews: 243,
      bestSeason: 'Feb – May',
      tag: 'Quick Escape',
      desc: 'Spice-scented souks, courtyard riads draped in tiles, rooftop mint tea, and foothills of the High Atlas.',
      inclusions: ['Boutique riad stay', 'Guided Medina food tour', 'Atlas Mountains day trip', 'Breakfast daily'],
      exclusions: ['Flights to Marrakech', 'Personal souk purchases', 'Hammam upgrade'],
      itinerary: [
        { day: 'Day 1', title: 'Riad Welcome', desc: 'Airport pickup, rooftop mint tea, and sunset over Koutoubia Mosque.' },
        { day: 'Day 2', title: 'Medina & Souks', desc: 'Discover Bahia Palace, artisan workshops, and street food gems.' },
        { day: 'Day 3', title: 'High Atlas Foothills', desc: 'Scenic mountain drive, Berber village lunch, and valley viewpoints.' },
        { day: 'Day 4', title: 'Gardens & Departure', desc: 'Morning stroll through cobalt-blue Majorelle Garden before departure.' }
      ]
    }
  ];

  const PACKAGES = [
    {
      id: 'pkg-romance',
      destId: 'santorini',
      title: 'Aegean Romance Bundle',
      duration: '5 Nights · 2 Travelers',
      oldPrice: 4100,
      price: 3250,
      savings: 'Save 21%',
      desc: 'Designed for couples: cliffside suite upgrade, private catamaran dinner, and airport chauffeur.',
      perks: ['Deluxe Caldera Suite included', 'Private sunset dinner & wine', 'Complimentary airport transfers', 'Late checkout (2 PM)']
    },
    {
      id: 'pkg-zen',
      destId: 'bali',
      title: 'Mindful Island Reset',
      duration: '6 Nights · 1–2 Travelers',
      oldPrice: 1650,
      price: 1290,
      savings: 'Save 22%',
      desc: 'Unplug amid rice paddies with unlimited yoga sessions, holistic massages, and organic farm meals.',
      perks: ['Private plunge pool villa', '3 signature Balinese spa rituals', 'Airport pickup & drop-off', 'Herbal cooking workshop']
    },
    {
      id: 'pkg-peaks',
      destId: 'swiss',
      title: 'Grand Alpine Rail Pass',
      duration: '7 Nights · Family Friendly',
      oldPrice: 3450,
      price: 2890,
      savings: 'Save 16%',
      desc: 'First-class panoramic trains across Lucerne, Interlaken, and Zermatt with mountain excursions.',
      perks: ['1st Class Rail Pass included', 'Matterhorn viewpoint tickets', 'Chalet breakfast & fondue night', 'Luggage forwarding']
    },
    {
      id: 'pkg-culture',
      destId: 'kyoto',
      title: 'Kyoto Culture Collector',
      duration: '6 Nights · Small Group',
      oldPrice: 2700,
      price: 2240,
      savings: 'Save 17%',
      desc: 'Immerse yourself in Japanese heritage with artisan workshops, private tea rituals, and ryokan dining.',
      perks: ['Traditional ryokan night + onsen', 'Private matcha & pottery session', 'Nara historian day excursion', 'Airport rail pass']
    }
  ];

  const ADDONS = [
    { id: 'transfer', label: 'Private Airport Transfer', price: 95 },
    { id: 'tour', label: 'Private Local Photographer / Guide', price: 140 },
    { id: 'insurance', label: 'Flexible Demo Travel Cover', price: 65 }
  ];

  const TIERS = {
    Standard: { mult: 1, desc: 'Boutique room' },
    Deluxe: { mult: 1.25, desc: 'Scenic view + perks' },
    Suite: { mult: 1.55, desc: 'Luxury suite + VIP' }
  };

  let state = loadState();
  let activeTab = 'discover';
  let activeCategory = 'All';
  let resFilter = 'All';
  let pendingBooking = null;
  let cancelTargetId = null;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function money(n) {
    return '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          saved: Array.isArray(parsed.saved) ? parsed.saved : ['kyoto'],
          reservations: Array.isArray(parsed.reservations) ? parsed.reservations : []
        };
      }
    } catch (_) {}
    return { saved: ['kyoto'], reservations: [] };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    $('#toastContainer').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3000);
  }

  function openModal(id) {
    $('#' + id).hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    $('#' + id).hidden = true;
    if (!$$('.modal-backdrop').some((m) => !m.hidden)) document.body.style.overflow = '';
  }

  function switchTab(tab) {
    activeTab = tab;
    $$('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.page-view').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
    $('#navLinks').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCounts();
    if (tab === 'saved') renderSaved();
    if (tab === 'reservations') renderReservations();
  }

  function renderCounts() {
    $('#savedCount').textContent = state.saved.length;
    $('#resCount').textContent = state.reservations.filter((r) => r.status === 'Confirmed').length;
  }

  function cardHTML(d) {
    const isSaved = state.saved.includes(d.id);
    return `
      <article class="dest-card">
        <div class="dest-poster" data-open-trip="${esc(d.id)}">
          ${artPoster(d.id)}
          <span class="poster-tag">${esc(d.tag)}</span>
          <button class="wish-btn ${isSaved ? 'saved' : ''}" data-toggle-save="${esc(d.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save destination'}">
            ${isSaved ? '♥' : '♡'}
          </button>
        </div>
        <div class="dest-body">
          <div class="dest-top">
            <span>${esc(d.country)} · ${esc(d.category)}</span>
            <span class="rating">★ ${d.rating} <span class="muted">(${d.reviews})</span></span>
          </div>
          <h3 data-open-trip="${esc(d.id)}">${esc(d.name)}</h3>
          <p class="dest-desc">${esc(d.desc)}</p>
          <div class="dest-meta">
            <span class="mini-tag">${d.duration} Days</span>
            <span class="mini-tag">Best: ${esc(d.bestSeason)}</span>
          </div>
          <div class="dest-foot">
            <div class="price-block">
              <span>From</span>
              <strong>${money(d.price)}</strong> <small>/ guest</small>
            </div>
            <button class="btn btn-teal" data-open-trip="${esc(d.id)}">View Trip</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderDestinations() {
    const q = ($('#searchQuery').value || '').trim().toLowerCase();
    const maxPrice = Number($('#priceRange').value);
    const sort = $('#sortDestinations').value;

    let list = DESTINATIONS.filter((d) => {
      if (activeCategory !== 'All' && d.category !== activeCategory) return false;
      if (d.price > maxPrice) return false;
      if (q) {
        const hay = `${d.name} ${d.country} ${d.region} ${d.category} ${d.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating-desc') return b.rating - a.rating;
      if (sort === 'duration-asc') return a.duration - b.duration;
      return 0;
    });

    $('#destCountLabel').textContent = `Showing ${list.length} of ${DESTINATIONS.length} curated destinations`;
    $('#discoverEmpty').hidden = list.length > 0;
    $('#destinationsGrid').hidden = list.length === 0;
    $('#destinationsGrid').innerHTML = list.map(cardHTML).join('');
  }

  function renderPackages() {
    $('#packagesGrid').innerHTML = PACKAGES.map((p) => `
      <article class="pkg-card">
        <div class="pkg-poster">${artPoster(p.destId)}</div>
        <div class="pkg-body">
          <span class="save-badge">${esc(p.savings)}</span>
          <h3>${esc(p.title)}</h3>
          <p><strong>${esc(p.duration)}</strong> · ${esc(p.desc)}</p>
          <ul class="pkg-perks">
            ${p.perks.map((x) => `<li>✓ ${esc(x)}</li>`).join('')}
          </ul>
          <div class="pkg-foot">
            <div>
              <span class="strike">${money(p.oldPrice)}</span>
              <strong style="font-size:21px;color:var(--teal-dark)">${money(p.price)}</strong>
            </div>
            <button class="btn btn-coral" data-book-pkg="${esc(p.id)}">Book Package</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderSaved() {
    const items = DESTINATIONS.filter((d) => state.saved.includes(d.id));
    $('#savedEmpty').hidden = items.length > 0;
    $('#savedGrid').hidden = items.length === 0;
    $('#savedGrid').innerHTML = items.map(cardHTML).join('');
  }

  function renderReservations() {
    const filtered = state.reservations.filter((r) => resFilter === 'All' || r.status === resFilter);
    $('#reservationsEmpty').hidden = filtered.length > 0;
    $('#reservationsList').hidden = filtered.length === 0;
    $('#reservationsList').innerHTML = filtered.map((r) => `
      <article class="res-card ${r.status === 'Cancelled' ? 'cancelled' : ''}">
        <div class="res-thumb">${artPoster(r.destId)}</div>
        <div class="res-info">
          <div class="res-ref">${esc(r.ref)}
            <span class="status-badge ${r.status === 'Confirmed' ? 'status-confirmed' : 'status-cancelled'}">${esc(r.status)}</span>
          </div>
          <h3>${esc(r.title)}</h3>
          <div class="res-meta">
            <span>📅 ${esc(r.checkIn)} (${r.duration} days)</span>
            <span>👥 ${r.guests} ${r.guests === 1 ? 'Guest' : 'Guests'}</span>
            <span>🛏️ ${esc(r.tier)}</span>
            <span>👤 ${esc(r.travelerName)}</span>
          </div>
        </div>
        <div class="res-side">
          <div class="res-price">${money(r.total)}</div>
          <div class="res-actions">
            <button class="btn btn-outline" data-view-res="${esc(r.ref)}">Details</button>
            ${r.status === 'Confirmed'
              ? `<button class="btn btn-outline" style="color:var(--danger);border-color:#fecaca" data-cancel-res="${esc(r.ref)}">Cancel</button>`
              : ''}
          </div>
        </div>
      </article>
    `).join('');
  }

  function toggleSave(destId) {
    const idx = state.saved.indexOf(destId);
    if (idx === -1) {
      state.saved.push(destId);
      toast('Saved to your travel wishlist.');
    } else {
      state.saved.splice(idx, 1);
      toast('Removed from wishlist.');
    }
    saveState();
    renderCounts();
    renderDestinations();
    if (activeTab === 'saved') renderSaved();
  }

  function defaultCheckIn() {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  }

  function openTripModal(destId, presetPkg = null) {
    const d = DESTINATIONS.find((x) => x.id === destId);
    if (!d) return;
    const initDate = $('#searchDate').value || defaultCheckIn();
    const initGuests = Number($('#searchGuests').value) || 2;
    const baseRate = presetPkg ? Math.round(presetPkg.price / 2) : d.price;

    $('#tripModalContent').innerHTML = `
      <div class="trip-hero-art">
        ${artPoster(d.id)}
        <div class="trip-hero-overlay">
          <span class="eyebrow" style="align-self:flex-start;margin-bottom:4px">${esc(d.country)} · ${esc(d.category)} · ★ ${d.rating}</span>
          <h2 id="tripModalTitle">${esc(presetPkg ? presetPkg.title : d.name)}</h2>
          <span>${d.duration} Days · Best season: ${esc(d.bestSeason)}</span>
        </div>
      </div>

      <div class="trip-detail-grid">
        <div>
          <div class="detail-section">
            <h3>Overview</h3>
            <p style="margin:0;color:var(--muted)">${esc(presetPkg ? presetPkg.desc : d.desc)}</p>
          </div>

          <div class="detail-section">
            <h3>Day-by-Day Itinerary</h3>
            <div class="itinerary-list">
              ${d.itinerary.map((it) => `
                <div class="itin-item">
                  <strong>${esc(it.day)} — ${esc(it.title)}</strong>
                  <p>${esc(it.desc)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="detail-section">
            <h3>What's Included</h3>
            <div class="inclusions-grid">
              <ul class="inc-list">
                ${(presetPkg ? presetPkg.perks : d.inclusions).map((i) => `<li>✅ ${esc(i)}</li>`).join('')}
              </ul>
              <ul class="inc-list">
                ${d.exclusions.map((i) => `<li class="muted">✕ ${esc(i)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="booking-widget">
          <h3>Reserve This Trip</h3>
          <div class="form-row-2">
            <div class="form-group">
              <label for="bwDate">Check-in Date</label>
              <input type="date" id="bwDate" value="${esc(initDate)}" min="${new Date().toISOString().slice(0, 10)}">
            </div>
            <div class="form-group">
              <label for="bwGuests">Travelers</label>
              <select id="bwGuests">
                ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === initGuests ? 'selected' : ''}>${n} ${n === 1 ? 'Guest' : 'Guests'}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group">
            <label for="bwTier">Room / Stay Tier</label>
            <select id="bwTier">
              ${Object.entries(TIERS).map(([k, v]) => `<option value="${k}">${k} — ${v.desc} (${v.mult === 1 ? 'Standard' : '+' + Math.round((v.mult - 1) * 100) + '%'})</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label>Optional Add-Ons</label>
            ${ADDONS.map((a) => `
              <div class="addon-row">
                <label><input type="checkbox" class="bw-addon" value="${a.id}"> ${esc(a.label)}</label>
                <strong>+${money(a.price)}</strong>
              </div>
            `).join('')}
          </div>

          <div class="price-summary" id="bwPriceSummary"></div>
          <button class="btn btn-coral" style="width:100%;margin-top:12px" id="proceedCheckoutBtn">Proceed to Demo Checkout</button>
          <p class="muted" style="font-size:11.5px;text-align:center;margin:8px 0 0">No real payment is charged.</p>
        </div>
      </div>
    `;

    function calcSummary() {
      const guests = Number($('#bwGuests').value);
      const tier = $('#bwTier').value;
      const subtotal = baseRate * guests * TIERS[tier].mult;
      const selectedAddons = $$('.bw-addon:checked').map((c) => ADDONS.find((a) => a.id === c.value)).filter(Boolean);
      const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
      const taxes = Math.round((subtotal + addonsTotal) * 0.08);
      const total = subtotal + addonsTotal + taxes;

      $('#bwPriceSummary').innerHTML = `
        <div class="summary-line"><span>${money(baseRate * TIERS[tier].mult)} × ${guests} ${guests === 1 ? 'guest' : 'guests'}</span><span>${money(subtotal)}</span></div>
        ${addonsTotal ? `<div class="summary-line"><span>Add-ons (${selectedAddons.length})</span><span>${money(addonsTotal)}</span></div>` : ''}
        <div class="summary-line"><span>Taxes & service (8%)</span><span>${money(taxes)}</span></div>
        <div class="summary-total"><span>Total</span><span>${money(total)}</span></div>
      `;

      return {
        destId: d.id,
        title: presetPkg ? presetPkg.title : d.name,
        duration: d.duration,
        checkIn: $('#bwDate').value || defaultCheckIn(),
        guests,
        tier,
        addons: selectedAddons.map((a) => a.label),
        subtotal,
        addonsTotal,
        taxes,
        total
      };
    }

    calcSummary();
    $('#bwDate').addEventListener('change', calcSummary);
    $('#bwGuests').addEventListener('change', calcSummary);
    $('#bwTier').addEventListener('change', calcSummary);
    $$('.bw-addon').forEach((c) => c.addEventListener('change', calcSummary));

    $('#proceedCheckoutBtn').addEventListener('click', () => {
      pendingBooking = calcSummary();
      closeModal('tripModal');
      openCheckoutModal();
    });

    openModal('tripModal');
  }

  function openCheckoutModal() {
    if (!pendingBooking) return;
    const b = pendingBooking;
    $('#checkoutTitle').textContent = 'Complete Your Reservation';
    $('#checkoutBody').innerHTML = `
      <div class="demo-banner">
        <strong>Notice:</strong> This is a <strong>simulated demo checkout</strong> for internship evaluation. Do NOT enter real credit card numbers. No payment is processed.
      </div>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <strong>${esc(b.title)}</strong>
          <div class="muted" style="font-size:12.5px">📅 ${esc(b.checkIn)} · ${b.duration} days · ${b.guests} guests · ${esc(b.tier)}</div>
        </div>
        <strong style="font-size:20px;color:var(--teal-dark)">${money(b.total)}</strong>
      </div>

      <form id="checkoutForm" novalidate>
        <div class="form-row-2">
          <div class="form-group">
            <label for="coName">Primary Traveler Full Name *</label>
            <input type="text" id="coName" placeholder="e.g., Priya Nair" required>
            <span class="err" id="errCoName"></span>
          </div>
          <div class="form-group">
            <label for="coEmail">Email Address *</label>
            <input type="email" id="coEmail" placeholder="priya@example.com" required>
            <span class="err" id="errCoEmail"></span>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label for="coPhone">Phone Number *</label>
            <input type="tel" id="coPhone" placeholder="+91 98765 43210" required>
            <span class="err" id="errCoPhone"></span>
          </div>
          <div class="form-group">
            <label for="coPayMethod">Simulated Payment Method</label>
            <select id="coPayMethod">
              <option value="Demo Card (Simulated)">Demo Card (No Charge)</option>
              <option value="Demo UPI (Simulated)">Demo UPI (No Charge)</option>
              <option value="Pay at Hotel (Demo)">Pay at Hotel (Demo)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="coNotes">Special Requests (Optional)</label>
          <textarea id="coNotes" rows="2" placeholder="Vegetarian meals, high floor, honeymoon setup…"></textarea>
        </div>
        <div class="form-group" style="flex-direction:row;align-items:center;gap:8px;margin-top:8px">
          <input type="checkbox" id="coAgree" required>
          <label for="coAgree" style="font-weight:500">I understand this is a demo reservation and no real payment is processed.</label>
        </div>
        <span class="err" id="errCoAgree"></span>

        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
          <button type="button" class="btn btn-outline" data-close="checkoutModal">Cancel</button>
          <button type="submit" class="btn btn-coral">Confirm Demo Booking (${money(b.total)})</button>
        </div>
      </form>
    `;

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#coName').value.trim();
      const email = $('#coEmail').value.trim();
      const phone = $('#coPhone').value.trim();
      const agreed = $('#coAgree').checked;

      ['#errCoName', '#errCoEmail', '#errCoPhone', '#errCoAgree'].forEach((s) => ($(s).textContent = ''));
      let ok = true;
      if (name.length < 2) { $('#errCoName').textContent = 'Enter traveler full name.'; ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#errCoEmail').textContent = 'Enter a valid email address.'; ok = false; }
      if (phone.replace(/\D/g, '').length < 7) { $('#errCoPhone').textContent = 'Enter a valid phone number.'; ok = false; }
      if (!agreed) { $('#errCoAgree').textContent = 'Please acknowledge demo mode before continuing.'; ok = false; }
      if (!ok) return;

      const ref = 'SLR-' + Math.floor(10000 + Math.random() * 90000);
      const record = {
        ...b,
        ref,
        status: 'Confirmed',
        bookedAt: new Date().toISOString(),
        travelerName: name,
        travelerEmail: email,
        travelerPhone: phone,
        paymentMethod: $('#coPayMethod').value,
        specialRequests: $('#coNotes').value.trim()
      };
      state.reservations.unshift(record);
      saveState();
      renderCounts();

      $('#checkoutTitle').textContent = 'Booking Confirmed!';
      $('#checkoutBody').innerHTML = `
        <div class="confirm-box">
          <div class="confirm-check">✓</div>
          <h3 style="font-family:var(--serif);font-size:26px;margin:0;color:var(--teal-dark)">Pack Your Bags, ${esc(name.split(' ')[0])}!</h3>
          <p class="muted" style="margin:6px 0 0">Your simulated reservation is confirmed and saved to My Reservations.</p>
          <div class="confirm-ref">${esc(ref)}</div>

          <div class="detail-kv">
            <div class="kv-item"><span>Destination</span><strong>${esc(record.title)}</strong></div>
            <div class="kv-item"><span>Check-in</span><strong>${esc(record.checkIn)} (${record.duration} days)</strong></div>
            <div class="kv-item"><span>Travelers & Tier</span><strong>${record.guests} guests · ${esc(record.tier)}</strong></div>
            <div class="kv-item"><span>Demo Total</span><strong>${money(record.total)} (No charge)</strong></div>
          </div>

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-outline" onclick="window.print()">Print Summary</button>
            <button class="btn btn-teal" id="goMyResBtn">View My Reservations</button>
          </div>
        </div>
      `;
      $('#goMyResBtn').addEventListener('click', () => {
        closeModal('checkoutModal');
        switchTab('reservations');
      });
      toast(`Reservation ${ref} confirmed!`);
    });

    openModal('checkoutModal');
  }

  function openBookingDetail(ref) {
    const r = state.reservations.find((x) => x.ref === ref);
    if (!r) return;
    $('#bookingDetailRef').textContent = `${r.ref} · ${r.status}`;
    $('#bookingDetailBody').innerHTML = `
      <div style="border-radius:14px;overflow:hidden;height:150px;margin-bottom:16px">${artPoster(r.destId)}</div>
      <div class="detail-kv">
        <div class="kv-item"><span>Trip</span><strong>${esc(r.title)}</strong></div>
        <div class="kv-item"><span>Status</span><strong>${esc(r.status)}</strong></div>
        <div class="kv-item"><span>Check-in</span><strong>${esc(r.checkIn)} (${r.duration} days)</strong></div>
        <div class="kv-item"><span>Room Tier</span><strong>${esc(r.tier)}</strong></div>
        <div class="kv-item"><span>Primary Traveler</span><strong>${esc(r.travelerName)}</strong></div>
        <div class="kv-item"><span>Email</span><strong>${esc(r.travelerEmail)}</strong></div>
        <div class="kv-item"><span>Phone</span><strong>${esc(r.travelerPhone)}</strong></div>
        <div class="kv-item"><span>Payment Mode</span><strong>${esc(r.paymentMethod)}</strong></div>
        <div class="kv-item"><span>Guests</span><strong>${r.guests}</strong></div>
        <div class="kv-item"><span>Total Amount</span><strong>${money(r.total)}</strong></div>
      </div>
      ${r.addons && r.addons.length ? `<p style="font-size:13px"><strong>Add-ons:</strong> ${esc(r.addons.join(', '))}</p>` : ''}
      ${r.specialRequests ? `<p style="font-size:13px"><strong>Special Requests:</strong> ${esc(r.specialRequests)}</p>` : ''}
      ${r.cancelReason ? `<p style="font-size:13px;color:var(--danger)"><strong>Cancellation Reason:</strong> ${esc(r.cancelReason)}</p>` : ''}
    `;
    $('#bookingDetailFooter').innerHTML = `
      <button class="btn btn-outline" onclick="window.print()">Print</button>
      ${r.status === 'Confirmed' ? `<button class="btn btn-danger" id="bdCancelBtn">Cancel Reservation</button>` : ''}
      <button class="btn btn-teal" data-close="bookingDetailModal">Close</button>
    `;
    const cBtn = $('#bdCancelBtn');
    if (cBtn) cBtn.addEventListener('click', () => { closeModal('bookingDetailModal'); openCancelModal(ref); });
    openModal('bookingDetailModal');
  }

  function openCancelModal(ref) {
    const r = state.reservations.find((x) => x.ref === ref);
    if (!r) return;
    cancelTargetId = ref;
    $('#cancelMessage').textContent = `Cancel booking ${r.ref} for "${r.title}" (${r.checkIn})? Its status will change to Cancelled.`;
    openModal('cancelModal');
  }

  function bindEvents() {
    $$('.nav-link').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    $('#mobileMenuBtn').addEventListener('click', () => {
      const open = $('#navLinks').classList.toggle('open');
      $('#mobileMenuBtn').setAttribute('aria-expanded', String(open));
    });

    document.body.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-toggle-save]');
      if (saveBtn) { e.stopPropagation(); toggleSave(saveBtn.dataset.toggleSave); return; }

      const openTrip = e.target.closest('[data-open-trip]');
      if (openTrip) { openTripModal(openTrip.dataset.openTrip); return; }

      const bookPkg = e.target.closest('[data-book-pkg]');
      if (bookPkg) {
        const pkg = PACKAGES.find((p) => p.id === bookPkg.dataset.bookPkg);
        if (pkg) openTripModal(pkg.destId, pkg);
        return;
      }

      const viewRes = e.target.closest('[data-view-res]');
      if (viewRes) { openBookingDetail(viewRes.dataset.viewRes); return; }

      const cancelRes = e.target.closest('[data-cancel-res]');
      if (cancelRes) { openCancelModal(cancelRes.dataset.cancelRes); return; }

      const goto = e.target.closest('[data-goto-tab]');
      if (goto) { switchTab(goto.dataset.gotoTab); return; }

      const close = e.target.closest('[data-close]');
      if (close) closeModal(close.dataset.close);
    });

    $$('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => { if (e.target === bd) closeModal(bd.id); });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const open = $$('.modal-backdrop').filter((m) => !m.hidden);
        if (open.length) closeModal(open[open.length - 1].id);
      }
    });

    $('#heroSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      renderDestinations();
      $('#destinationsGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#searchQuery').addEventListener('input', renderDestinations);
    $('#priceRange').addEventListener('input', (e) => {
      $('#priceRangeVal').textContent = money(e.target.value);
      renderDestinations();
    });
    $('#sortDestinations').addEventListener('change', renderDestinations);

    $$('#categoryPills .pill').forEach((p) => {
      p.addEventListener('click', () => {
        activeCategory = p.dataset.cat;
        $$('#categoryPills .pill').forEach((x) => x.classList.toggle('active', x === p));
        renderDestinations();
      });
    });

    $('#resetDiscoverFilters').addEventListener('click', () => {
      $('#searchQuery').value = '';
      $('#priceRange').value = 3500;
      $('#priceRangeVal').textContent = '$3,500';
      activeCategory = 'All';
      $$('#categoryPills .pill').forEach((x) => x.classList.toggle('active', x.dataset.cat === 'All'));
      renderDestinations();
    });

    $$('.res-filters .pill').forEach((p) => {
      p.addEventListener('click', () => {
        resFilter = p.dataset.resFilter;
        $$('.res-filters .pill').forEach((x) => x.classList.toggle('active', x === p));
        renderReservations();
      });
    });

    $('#confirmCancelBtn').addEventListener('click', () => {
      const r = state.reservations.find((x) => x.ref === cancelTargetId);
      if (r) {
        r.status = 'Cancelled';
        r.cancelReason = $('#cancelReason').value;
        r.cancelledAt = new Date().toISOString();
        saveState();
        renderCounts();
        renderReservations();
        toast(`Reservation ${r.ref} cancelled.`);
      }
      cancelTargetId = null;
      closeModal('cancelModal');
    });
  }

  $('#searchDate').value = defaultCheckIn();
  bindEvents();
  renderCounts();
  renderDestinations();
  renderPackages();
})();
