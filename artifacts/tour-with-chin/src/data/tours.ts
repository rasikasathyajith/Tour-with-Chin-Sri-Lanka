export interface TourDay {
  title: string;
  stop: string; // destination slug
  summary: string;
  details: string[];
}
export interface Tour {
  slug: string;
  number: string;
  title: string;
  duration: string;
  days: number;
  image: string;
  tagline: string;
  description: string;
  overview: string;
  route: string[]; // destination slugs in order
  routeLabel: string;
  itinerary: TourDay[];
  activities: string[];
  gallery: string[];
  style: string;
  questions: { q: string; a: string }[];
}

const commonQuestions = [
  { q: 'Is this the final itinerary?', a: 'No. This is a sample route. Your final route and inclusions will be confirmed with Chin.' },
  { q: 'Are hotels, meals and entry tickets included?', a: 'Inclusions have not been confirmed for this sample. Tell Chin what you need in your enquiry and it will be covered in your personalised quote.' },
  { q: 'How much does it cost?', a: 'Every journey is quoted personally, based on your dates, group and travel style. Request a personalised quote.' },
];

export const tours: Tour[] = [
  {
    slug: 'kandy-in-a-day', number: '01', title: 'Kandy in a Day', duration: '1 Day', days: 1, image: 'images/kandy.jpg',
    tagline: 'Temples, gardens and the lake — the city I call home.',
    description: 'One full day in the hill capital, from the sacred temple to the botanical gardens and the best viewpoints in town.',
    overview: 'A relaxed but full day in Kandy, designed for travellers passing through or anyone who wants to understand the city properly. We start at the lake, step inside the Temple of the Sacred Tooth Relic, wander the Royal Botanical Gardens and end high above the rooftops.',
    route: ['kandy'], routeLabel: 'Kandy',
    itinerary: [
      { title: 'A day in the hill capital', stop: 'kandy', summary: 'Temple, gardens, market and viewpoints.', details: ['Morning visit to the Temple of the Sacred Tooth Relic', 'Walk along Kandy Lake', 'Royal Botanical Gardens, Peradeniya', 'Local market and snacks', 'Golden-hour city viewpoint'] },
    ],
    activities: ['Temple visit', 'Botanical gardens', 'Market walk', 'Viewpoints'],
    gallery: ['images/kandy.jpg', 'images/spice-market.jpg', 'images/viewpoint.jpg'],
    style: 'Easy pace, private day trip. Suits first-time visitors and families.',
    questions: [...commonQuestions, { q: 'What should I wear for the temple?', a: 'Clothing that covers shoulders and knees. Shoes are removed before entering.' }],
  },
  {
    slug: 'ancient-kingdoms', number: '02', title: 'Ancient Kingdoms', duration: '3 Days', days: 3, image: 'images/sigiriya.jpg',
    tagline: 'Climb a fortress in the sky. Cycle through a medieval capital.',
    description: 'Three days across the Cultural Triangle: cave temples, a rock fortress and the ruins of a royal city.',
    overview: 'Leaving Kandy, we head north into the Cultural Triangle, where Sri Lanka\'s ancient story is written in stone. Cave temples at Dambulla, the climb up Sigiriya and a day cycling through Polonnaruwa.',
    route: ['kandy', 'dambulla', 'sigiriya', 'polonnaruwa'], routeLabel: 'Kandy — Dambulla — Sigiriya — Polonnaruwa',
    itinerary: [
      { title: 'North to the caves', stop: 'dambulla', summary: 'Kandy to Dambulla, with the cave temples in the afternoon.', details: ['Pickup in Kandy', 'Road journey north with local stops', 'Dambulla cave temples', 'Evening near Sigiriya'] },
      { title: 'The rock fortress', stop: 'sigiriya', summary: 'Early climb, slow afternoon.', details: ['Early-morning climb of Sigiriya Rock', 'Water gardens', 'Village lunch', 'Optional sunset at Pidurangala'] },
      { title: 'City of kings', stop: 'polonnaruwa', summary: 'Cycling the ancient city, then onward.', details: ['Polonnaruwa by bicycle', 'Gal Vihara carvings', 'Return or continue — confirmed with Chin'] },
    ],
    activities: ['Rock climb', 'Cave temples', 'Cycling', 'Village lunch'],
    gallery: ['images/sigiriya.jpg', 'images/dambulla.jpg', 'images/heritage.jpg'],
    style: 'Active mornings, relaxed afternoons. Good for history lovers and photographers.',
    questions: [...commonQuestions, { q: 'Is the Sigiriya climb difficult?', a: 'It involves many steps and some exposed stairways. Let Chin know about any mobility needs so the plan can be adapted.' }],
  },
  {
    slug: 'into-the-hill-country', number: '03', title: 'Into the Hill Country', duration: '4 Days', days: 4, image: 'images/tea-hills.jpg',
    tagline: 'Tea slopes, mountain roads and waterfalls in the mist.',
    description: 'Four days climbing from Kandy into the highlands — tea estates, Nuwara Eliya and the ridges of Ella.',
    overview: 'The road out of Kandy climbs into some of the most beautiful country on earth. We stop at waterfalls, walk through tea estates, breathe cool air in Nuwara Eliya and finish in Ella with ridge walks and the Nine Arch Bridge.',
    route: ['kandy', 'nuwara-eliya', 'ella'], routeLabel: 'Kandy — Nuwara Eliya — Ella',
    itinerary: [
      { title: 'Kandy to the tea country', stop: 'nuwara-eliya', summary: 'Mountain roads and waterfalls.', details: ['Pickup in Kandy', 'Waterfall stops on the climb', 'Tea estate and factory visit', 'Evening in Nuwara Eliya'] },
      { title: 'Highland day', stop: 'nuwara-eliya', summary: 'Cool air and open plains.', details: ['Optional Horton Plains early start', 'Lake Gregory', 'Town walk'] },
      { title: 'Down to Ella', stop: 'ella', summary: 'By road or a scenic train section, as available.', details: ['Hill-country scenery', 'Arrive in Ella', "Sunset on Little Adam's Peak"] },
      { title: 'Bridges and ridges', stop: 'ella', summary: 'Nine Arch Bridge and onward plans.', details: ['Nine Arch Bridge', 'Ravana Falls', 'Drop-off confirmed with Chin'] },
    ],
    activities: ['Tea factory', 'Hiking', 'Waterfalls', 'Train journey'],
    gallery: ['images/tea-hills.jpg', 'images/ella-bridge.jpg', 'images/mountain-road.jpg'],
    style: 'Scenic and gently active. Pack layers for the highlands.',
    questions: [...commonQuestions, { q: 'Can we include the train?', a: 'Ask Chin. Train tickets and availability need to be confirmed for your dates.' }],
  },
  {
    slug: 'the-wild-south', number: '04', title: 'The Wild South', duration: '5 Days', days: 5, image: 'images/elephants.jpg',
    tagline: 'From the hills to leopard country to the Indian Ocean.',
    description: 'Ella to Yala for safari, then down to the palm-lined south coast of Mirissa and Galle.',
    overview: 'We drop out of the hills into dry forest, chasing leopards and elephants in Yala before winding along the south coast. It ends with ocean swims in Mirissa and a sunset on Galle\'s ramparts.',
    route: ['ella', 'yala', 'mirissa', 'galle'], routeLabel: 'Ella — Yala — Mirissa — Galle',
    itinerary: [
      { title: 'Last morning in the hills', stop: 'ella', summary: 'Ella walk, then down to the plains.', details: ['Morning walk in Ella', 'Road journey towards Yala'] },
      { title: 'Safari day', stop: 'yala', summary: 'Early and late game drives.', details: ['Dawn jeep safari', 'Rest in the heat of the day', 'Optional afternoon drive'] },
      { title: 'Along the coast', stop: 'mirissa', summary: 'Westward to the beach.', details: ['Coastal drive', 'Afternoon on the sand'] },
      { title: 'Ocean day', stop: 'mirissa', summary: 'Slow day by the sea.', details: ['Seasonal whale watching (ask Chin)', 'Coconut Tree Hill', 'Seafood dinner'] },
      { title: 'Galle Fort', stop: 'galle', summary: 'Ramparts and lanes, then drop-off.', details: ['Old Town lanes', 'Sunset on the ramparts', 'Drop-off confirmed with Chin'] },
    ],
    activities: ['Safari', 'Beaches', 'Whale watching', 'Old town walk'],
    gallery: ['images/elephants.jpg', 'images/yala.jpg', 'images/south-beach.jpg', 'images/galle.jpg'],
    style: 'Wildlife plus downtime. Ideal after a hill-country trip.',
    questions: [...commonQuestions, { q: 'Will we see a leopard?', a: 'Sightings are never guaranteed in a national park. Chin will suggest the best timings for your dates.' }],
  },
  {
    slug: 'sri-lanka-uncovered', number: '05', title: 'Sri Lanka Uncovered', duration: '7 Days', days: 7, image: 'images/ella-bridge.jpg',
    tagline: 'The classic island loop, done properly in a week.',
    description: 'Negombo, Sigiriya, Kandy, Ella and the southern coast — the essential Sri Lanka in seven days.',
    overview: 'For first-time visitors who want to see a bit of everything: the ancient north, the hill capital, the tea country and a finale on the southern coast.',
    route: ['negombo', 'sigiriya', 'kandy', 'ella', 'mirissa'], routeLabel: 'Negombo — Sigiriya — Kandy — Ella — South Coast',
    itinerary: [
      { title: 'Arrival', stop: 'negombo', summary: 'Pickup and a gentle first evening.', details: ['Airport pickup (on request)', 'Lagoon and beach sunset'] },
      { title: 'Into the Cultural Triangle', stop: 'sigiriya', summary: 'North to the rock.', details: ['Road journey north', 'Dambulla cave temples en route', 'Evening near Sigiriya'] },
      { title: 'Sigiriya to Kandy', stop: 'kandy', summary: 'Climb, then the hill capital.', details: ['Early climb of Sigiriya', 'Spice garden stop', 'Evening at Kandy Lake'] },
      { title: 'Kandy', stop: 'kandy', summary: 'Temple and gardens.', details: ['Temple of the Sacred Tooth Relic', 'Botanical gardens'] },
      { title: 'To Ella', stop: 'ella', summary: 'Through the tea country.', details: ['Tea estate visit', 'Scenic hill-country journey'] },
      { title: 'Ella', stop: 'ella', summary: 'Walks and bridges.', details: ['Nine Arch Bridge', "Little Adam's Peak"] },
      { title: 'South coast', stop: 'mirissa', summary: 'Down to the ocean.', details: ['Coastal drive', 'Beach time', 'Drop-off confirmed with Chin'] },
    ],
    activities: ['Culture', 'Hiking', 'Tea', 'Beaches'],
    gallery: ['images/negombo.jpg', 'images/sigiriya.jpg', 'images/kandy.jpg', 'images/ella-bridge.jpg', 'images/south-beach.jpg'],
    style: 'Varied and steady pace. Perfect for a first visit.',
    questions: commonQuestions,
  },
  {
    slug: 'the-ultimate-island-journey', number: '06', title: 'The Ultimate Island Journey', duration: '12 Days', days: 12, image: 'images/mountain-road.jpg',
    tagline: 'Twelve days. Kingdoms, mountains, leopards and long beach afternoons.',
    description: 'The Cultural Triangle, the hill country, wildlife and beaches — with time to eat, talk and slow down.',
    overview: 'The full story of the island, told at a human pace. Ancient capitals, the highlands, a safari, the southern coast and plenty of time for food, markets and conversations along the way.',
    route: ['negombo', 'anuradhapura', 'sigiriya', 'polonnaruwa', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'mirissa', 'galle'],
    routeLabel: 'Cultural Triangle — Hill Country — Wildlife — Beaches',
    itinerary: [
      { title: 'Arrival', stop: 'negombo', summary: 'Rest after the flight.', details: ['Pickup on request', 'Sunset on the beach'] },
      { title: 'Sacred city', stop: 'anuradhapura', summary: 'Stupas and the sacred fig.', details: ['Ruwanwelisaya', 'Sri Maha Bodhi'] },
      { title: 'To the rock', stop: 'sigiriya', summary: 'Into the Cultural Triangle.', details: ['Road journey', 'Village evening'] },
      { title: 'Sigiriya', stop: 'sigiriya', summary: 'The climb.', details: ['Early ascent', 'Afternoon rest'] },
      { title: 'Polonnaruwa', stop: 'polonnaruwa', summary: 'By bicycle.', details: ['Cycling the ancient city', 'Gal Vihara'] },
      { title: 'To Kandy', stop: 'kandy', summary: 'Via Dambulla caves.', details: ['Dambulla cave temples', 'Spice garden', 'Kandy Lake evening'] },
      { title: 'Kandy', stop: 'kandy', summary: 'Temple, market, food.', details: ['Temple of the Sacred Tooth Relic', 'Local food walk'] },
      { title: 'Tea country', stop: 'nuwara-eliya', summary: 'Into the highlands.', details: ['Waterfalls', 'Tea factory'] },
      { title: 'Ella', stop: 'ella', summary: 'Ridges and railway.', details: ['Nine Arch Bridge', 'Ella Rock or Little Adam\'s Peak'] },
      { title: 'Yala', stop: 'yala', summary: 'Safari.', details: ['Afternoon game drive'] },
      { title: 'Mirissa', stop: 'mirissa', summary: 'Ocean days.', details: ['Beach time', 'Seafood dinner'] },
      { title: 'Galle', stop: 'galle', summary: 'Final sunset.', details: ['Galle Fort', 'Drop-off confirmed with Chin'] },
    ],
    activities: ['Culture', 'Hiking', 'Safari', 'Beaches', 'Local food'],
    gallery: ['images/anuradhapura.jpg', 'images/heritage.jpg', 'images/tea-hills.jpg', 'images/yala.jpg', 'images/galle.jpg', 'images/spice-market.jpg'],
    style: 'The complete journey. Comfortable pace with built-in rest.',
    questions: commonQuestions,
  },
  {
    slug: 'two-hearts-one-island', number: '07', title: 'Two Hearts, One Island', duration: '8 Days', days: 8, image: 'images/sunset.jpg',
    tagline: 'A honeymoon of misty mornings and long ocean sunsets.',
    description: 'A romantic, private journey through scenic landscapes and slow coastal days.',
    overview: 'Designed for couples and honeymooners: unhurried days, beautiful views and private travel throughout. Tell Chin what matters to you both and the route bends around it.',
    route: ['kandy', 'nuwara-eliya', 'ella', 'mirissa', 'galle'], routeLabel: 'Kandy — Nuwara Eliya — Ella — Mirissa — Galle',
    itinerary: [
      { title: 'Welcome to Kandy', stop: 'kandy', summary: 'A soft start by the lake.', details: ['Pickup', 'Evening at Kandy Lake'] },
      { title: 'Kandy', stop: 'kandy', summary: 'Temple and gardens.', details: ['Temple visit', 'Botanical gardens'] },
      { title: 'Into the clouds', stop: 'nuwara-eliya', summary: 'Tea country.', details: ['Tea estate', 'Waterfall stops'] },
      { title: 'Ella', stop: 'ella', summary: 'Views for two.', details: ['Nine Arch Bridge', 'Sunset viewpoint'] },
      { title: 'Down to the sea', stop: 'mirissa', summary: 'Coast road.', details: ['Scenic descent', 'Beach evening'] },
      { title: 'Ocean day', stop: 'mirissa', summary: 'Nothing to do.', details: ['Swimming', 'Sunset dinner'] },
      { title: 'Ocean day', stop: 'mirissa', summary: 'Slow morning.', details: ['Optional whale watching (seasonal)'] },
      { title: 'Galle farewell', stop: 'galle', summary: 'Ramparts at sunset.', details: ['Galle Fort', 'Drop-off confirmed with Chin'] },
    ],
    activities: ['Scenic views', 'Beaches', 'Private travel', 'Sunsets'],
    gallery: ['images/sunset.jpg', 'images/coastal-terrace.jpg', 'images/tea-hills.jpg', 'images/galle.jpg'],
    style: 'Private and unhurried. Built around the two of you.',
    questions: [...commonQuestions, { q: 'Can you help with honeymoon surprises?', a: 'Share your ideas in the enquiry and Chin will let you know what can be arranged.' }],
  },
];

export const tourBySlug = (slug: string) => tours.find((t) => t.slug === slug);
