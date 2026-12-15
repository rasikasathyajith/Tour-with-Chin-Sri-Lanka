export type Category = 'Culture' | 'Wildlife' | 'Mountains' | 'Beaches' | 'Adventure' | 'Local Life';
export const categories: Category[] = ['Culture', 'Wildlife', 'Mountains', 'Beaches', 'Adventure', 'Local Life'];

export interface Destination {
  slug: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  image: string;
  categories: Category[];
  short: string;
  description: string[];
  experiences: string[];
  caption: string;
}

/** Coordinates: town / site centres, cross-checked against OpenStreetMap. */
export const destinations: Destination[] = [
  {
    slug: 'kandy', name: 'Kandy', region: 'Central Province', lat: 7.2906, lng: 80.6337, image: 'images/kandy.jpg',
    categories: ['Culture', 'Local Life'],
    short: 'The last royal capital, home to the Temple of the Sacred Tooth Relic and a lake at the heart of the city.',
    description: [
      "Kandy is home base. Ringed by forested hills, the city wraps around its lake, with the Temple of the Sacred Tooth Relic on the shore — one of the most important places of worship in Buddhist Sri Lanka, and part of the UNESCO-listed Sacred City of Kandy.",
      'Beyond the temple there are the Royal Botanical Gardens at Peradeniya, the busy central market, and viewpoints looking back over the rooftops. It is also the natural starting point for the hill country and the Cultural Triangle.',
    ],
    experiences: ['Temple of the Sacred Tooth Relic', 'A slow walk around Kandy Lake', 'Royal Botanical Gardens, Peradeniya', 'Central market and local snacks', 'City viewpoints at golden hour'],
    caption: 'Home base, by the lake.',
  },
  {
    slug: 'sigiriya', name: 'Sigiriya', region: 'Cultural Triangle', lat: 7.957, lng: 80.7603, image: 'images/sigiriya.jpg',
    categories: ['Culture', 'Adventure'],
    short: 'A fortress built on a rock rising out of the jungle — a UNESCO World Heritage Site and a climb you will remember.',
    description: [
      'Sigiriya rises sharply out of the surrounding plains, with the remains of a royal palace complex on its summit and water gardens at its base. It is a UNESCO World Heritage Site and one of the most recognisable places in Sri Lanka.',
      'The climb is steep but rewarding. Early starts mean cooler air and softer light, and nearby Pidurangala offers a different angle on the rock itself.',
    ],
    experiences: ['Early-morning climb of Sigiriya Rock', 'Water gardens and the Lion Gate', 'Sunrise hike at Pidurangala', 'Village cycling and countryside lunch'],
    caption: 'Up before the heat.',
  },
  {
    slug: 'ella', name: 'Ella', region: 'Uva Province', lat: 6.8667, lng: 81.0466, image: 'images/ella-bridge.jpg',
    categories: ['Mountains', 'Adventure'],
    short: 'A hill-country village of tea slopes, ridge walks and the famous Nine Arch Bridge.',
    description: [
      'Ella sits in a gap in the hills with views that fall away towards the southern plains. It has become a favourite for walkers, with trails through tea estates to viewpoints like Little Adam\'s Peak and Ella Rock.',
      'Just outside the village, the Nine Arch Bridge carries the hill-country railway across a jungle ravine — one of the most photographed scenes on the island.',
    ],
    experiences: ['Nine Arch Bridge', "Little Adam's Peak walk", 'Ella Rock hike', 'Hill-country train journey', 'Ravana Falls'],
    caption: 'Wait for the train.',
  },
  {
    slug: 'nuwara-eliya', name: 'Nuwara Eliya', region: 'Central Highlands', lat: 6.9497, lng: 80.7891, image: 'images/tea-hills.jpg',
    categories: ['Mountains', 'Local Life'],
    short: 'Cool air, colonial-era buildings and some of the highest tea country in Sri Lanka.',
    description: [
      'High in the central highlands, Nuwara Eliya is surrounded by tea estates that roll over every hillside. The air is noticeably cooler — bring a layer.',
      'Visit a tea factory to see how the leaf is processed, walk around Lake Gregory, and stop at waterfalls on the winding roads in and out of town.',
    ],
    experiences: ['Tea estate and factory visit', 'Lake Gregory', 'Horton Plains day trip', 'Waterfall stops on the mountain roads'],
    caption: 'Bring a jumper.',
  },
  {
    slug: 'dambulla', name: 'Dambulla', region: 'Cultural Triangle', lat: 7.8567, lng: 80.649, image: 'images/dambulla.jpg',
    categories: ['Culture'],
    short: 'Cave temples filled with statues and painted ceilings, part of a UNESCO World Heritage Site.',
    description: [
      'The Dambulla cave temple complex is cut into a large rock outcrop above the town. Inside, the caves are filled with Buddha statues and painted ceilings. It is listed by UNESCO as the Golden Temple of Dambulla.',
      'It sits close to Sigiriya, which makes it an easy pairing for a Cultural Triangle day.',
    ],
    experiences: ['Dambulla cave temples', 'Views across the plains from the rock', 'Local produce market'],
    caption: 'Shoes off, look up.',
  },
  {
    slug: 'polonnaruwa', name: 'Polonnaruwa', region: 'Cultural Triangle', lat: 7.9403, lng: 81.0188, image: 'images/heritage.jpg',
    categories: ['Culture', 'Adventure'],
    short: 'A medieval royal city of stone, brick and carved statues — best explored by bicycle.',
    description: [
      'Polonnaruwa was a royal capital of medieval Sri Lanka, and its ruins are spread across a wide park beside a large reservoir. It is a UNESCO World Heritage Site.',
      'Highlights include the Gal Vihara rock-cut Buddha statues and the palace and temple ruins. The flat, shaded paths are well suited to exploring by bicycle.',
    ],
    experiences: ['Gal Vihara rock carvings', 'Cycling the ancient city', 'Royal palace ruins', 'Sunset by the reservoir'],
    caption: 'Pedal through history.',
  },
  {
    slug: 'yala', name: 'Yala', region: 'Southern Province', lat: 6.3728, lng: 81.5016, image: 'images/yala.jpg',
    categories: ['Wildlife', 'Adventure'],
    short: 'Dry forest, lagoons and rocky outcrops — Sri Lanka\'s best-known national park for leopards.',
    description: [
      'Yala National Park in the south-east is a landscape of scrub forest, lagoons and rock. It is known for its leopards, along with elephants, sloth bears, crocodiles and abundant birdlife.',
      'Safaris run in the early morning and late afternoon, when animals are most active. Sightings are never guaranteed — that is part of the thrill.',
    ],
    experiences: ['Early-morning jeep safari', 'Afternoon game drive', 'Birdwatching at the lagoons'],
    caption: 'Eyes on the rocks.',
  },
  {
    slug: 'galle', name: 'Galle', region: 'Southern Province', lat: 6.0262, lng: 80.217, image: 'images/galle.jpg',
    categories: ['Culture', 'Beaches', 'Local Life'],
    short: 'A fortified old town on the ocean, with ramparts, lanes and a lighthouse — a UNESCO World Heritage Site.',
    description: [
      'The Old Town of Galle and its Fortifications are a UNESCO World Heritage Site. Inside the walls are quiet lanes, colonial-era buildings, cafes and small shops.',
      'Walk the ramparts in the late afternoon, when the light turns golden and the ocean crashes below the lighthouse.',
    ],
    experiences: ['Sunset walk on the ramparts', 'Old Town lanes and lighthouse', 'Nearby beaches along the south coast'],
    caption: 'Walk the walls at sunset.',
  },
  {
    slug: 'mirissa', name: 'Mirissa', region: 'Southern Province', lat: 5.9483, lng: 80.4716, image: 'images/south-beach.jpg',
    categories: ['Beaches', 'Wildlife'],
    short: 'A curved palm-lined bay on the south coast — slow days, seafood dinners and seasonal whale watching.',
    description: [
      'Mirissa is a small beach town on the southern coast, with a sweeping bay, palm trees and a relaxed pace. It is a natural place to slow down after time inland.',
      'Whale-watching boats run from the harbour in season. Ask Chin about timings for your dates.',
    ],
    experiences: ['Beach days and swimming', 'Seasonal whale watching', 'Coconut Tree Hill viewpoint', 'Seafood by the shore'],
    caption: 'Nowhere to be.',
  },
  {
    slug: 'colombo', name: 'Colombo', region: 'Western Province', lat: 6.9271, lng: 79.8612, image: 'images/colombo.jpg',
    categories: ['Local Life', 'Culture'],
    short: 'The commercial capital: seafront promenades, markets and a lively food scene.',
    description: [
      "Colombo is Sri Lanka's largest city and commercial hub. Galle Face Green is a seafront promenade where families gather in the evenings.",
      'The Pettah market district is busy and colourful, and the city has temples, museums and a fast-growing food scene.',
    ],
    experiences: ['Galle Face Green at sunset', 'Pettah market', 'Gangaramaya Temple', 'Street food tasting'],
    caption: 'City heat, sea breeze.',
  },
  {
    slug: 'negombo', name: 'Negombo', region: 'Western Province', lat: 7.2008, lng: 79.8737, image: 'images/negombo.jpg',
    categories: ['Beaches', 'Local Life'],
    short: 'A lagoon-side fishing town close to the international airport — an easy first or last night.',
    description: [
      'Negombo sits close to Bandaranaike International Airport, which makes it a convenient place to arrive or leave from.',
      'Its lagoon and fish market show everyday coastal life, and the beach is ideal for unwinding after a long flight.',
    ],
    experiences: ['Lagoon boat ride', 'Morning fish market', 'Beach sunset on arrival night'],
    caption: 'First night, first sunset.',
  },
  {
    slug: 'trincomalee', name: 'Trincomalee', region: 'Eastern Province', lat: 8.5874, lng: 81.2152, image: 'images/trincomalee.jpg',
    categories: ['Beaches', 'Culture', 'Wildlife'],
    short: 'A deep natural harbour on the east coast, with clifftop temples and clear water nearby.',
    description: [
      'Trincomalee on the east coast is built around one of the deepest natural harbours in the world. Koneswaram Temple stands on a headland above the sea.',
      'The beaches north of town, such as Nilaveli, are known for calm, clear water at the right time of year.',
    ],
    experiences: ['Koneswaram Temple on Swami Rock', 'Nilaveli beach', 'Snorkelling trips (seasonal)'],
    caption: 'The other coast.',
  },
  {
    slug: 'anuradhapura', name: 'Anuradhapura', region: 'North Central Province', lat: 8.3114, lng: 80.4037, image: 'images/anuradhapura.jpg',
    categories: ['Culture'],
    short: 'One of the oldest cities in Sri Lanka, with vast white stupas and sacred sites.',
    description: [
      'The Sacred City of Anuradhapura is a UNESCO World Heritage Site and was an early capital of Sri Lanka. Its huge stupas, including Ruwanwelisaya, still draw pilgrims every day.',
      'The Sri Maha Bodhi, a sacred fig tree, is a place of deep reverence. Dress respectfully, with shoulders and knees covered.',
    ],
    experiences: ['Ruwanwelisaya stupa', 'Sri Maha Bodhi', 'Cycling between ancient sites'],
    caption: 'White domes, blue sky.',
  },
];

export const destBySlug = (slug: string) => destinations.find((d) => d.slug === slug);
