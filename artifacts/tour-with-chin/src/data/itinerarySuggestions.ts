export const interests = [
  { id: 'wildlife', label: 'Wildlife', image: 'images/elephants.jpg', dests: ['yala', 'mirissa'] },
  { id: 'culture', label: 'History & Culture', image: 'images/heritage.jpg', dests: ['sigiriya', 'dambulla', 'polonnaruwa', 'kandy', 'anuradhapura'] },
  { id: 'mountains', label: 'Mountains', image: 'images/mountain-road.jpg', dests: ['ella', 'nuwara-eliya'] },
  { id: 'beaches', label: 'Beaches', image: 'images/south-beach.jpg', dests: ['mirissa', 'galle', 'trincomalee'] },
  { id: 'hiking', label: 'Hiking', image: 'images/viewpoint.jpg', dests: ['ella', 'sigiriya'] },
  { id: 'tea', label: 'Tea Plantations', image: 'images/tea-hills.jpg', dests: ['nuwara-eliya', 'ella'] },
  { id: 'photography', label: 'Photography', image: 'images/ella-bridge.jpg', dests: ['ella', 'sigiriya', 'galle'] },
  { id: 'food', label: 'Local Food', image: 'images/spice-market.jpg', dests: ['kandy', 'colombo'] },
  { id: 'village', label: 'Village Life', image: 'images/negombo.jpg', dests: ['sigiriya', 'negombo'] },
  { id: 'relaxation', label: 'Relaxation', image: 'images/coastal-terrace.jpg', dests: ['mirissa', 'galle'] },
] as const;

/** Geographically sensible loop order used to sequence any selection. */
export const routeOrder = ['negombo', 'colombo', 'anuradhapura', 'trincomalee', 'polonnaruwa', 'sigiriya', 'dambulla', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'mirissa', 'galle'];

/** Suggested activities per destination, tagged by interest. */
export const activityPool: Record<string, { text: string; tags: string[] }[]> = {
  kandy: [
    { text: 'Temple of the Sacred Tooth Relic', tags: ['culture'] },
    { text: 'Walk around Kandy Lake', tags: ['relaxation', 'photography'] },
    { text: 'Royal Botanical Gardens, Peradeniya', tags: ['relaxation', 'photography'] },
    { text: 'Central market and local snacks', tags: ['food', 'village'] },
    { text: 'Golden-hour city viewpoint', tags: ['photography'] },
  ],
  sigiriya: [
    { text: 'Early climb of Sigiriya Rock', tags: ['culture', 'hiking'] },
    { text: 'Sunrise hike at Pidurangala', tags: ['hiking', 'photography'] },
    { text: 'Village cycling and countryside lunch', tags: ['village', 'food'] },
    { text: 'Water gardens at the base of the rock', tags: ['culture'] },
  ],
  dambulla: [
    { text: 'Dambulla cave temples', tags: ['culture', 'photography'] },
    { text: 'Local produce market', tags: ['food', 'village'] },
    { text: 'Spice garden stop on the road', tags: ['food'] },
  ],
  polonnaruwa: [
    { text: 'Cycle through the ancient city', tags: ['culture', 'hiking'] },
    { text: 'Gal Vihara rock carvings', tags: ['culture', 'photography'] },
    { text: 'Sunset by the reservoir', tags: ['relaxation', 'photography'] },
  ],
  anuradhapura: [
    { text: 'Ruwanwelisaya stupa', tags: ['culture', 'photography'] },
    { text: 'Sri Maha Bodhi', tags: ['culture'] },
    { text: 'Cycling between ancient sites', tags: ['culture', 'hiking'] },
  ],
  trincomalee: [
    { text: 'Koneswaram Temple on Swami Rock', tags: ['culture', 'photography'] },
    { text: 'Nilaveli beach', tags: ['beaches', 'relaxation'] },
    { text: 'Snorkelling trip (seasonal, ask Chin)', tags: ['wildlife', 'beaches'] },
  ],
  'nuwara-eliya': [
    { text: 'Tea estate and factory visit', tags: ['tea', 'food'] },
    { text: 'Waterfall stops on the mountain road', tags: ['mountains', 'photography'] },
    { text: 'Horton Plains early start', tags: ['hiking', 'mountains', 'wildlife'] },
    { text: 'Lake Gregory', tags: ['relaxation'] },
  ],
  ella: [
    { text: 'Nine Arch Bridge', tags: ['photography', 'mountains'] },
    { text: "Little Adam's Peak walk", tags: ['hiking', 'mountains'] },
    { text: 'Ella Rock hike', tags: ['hiking'] },
    { text: 'Tea plantation walk', tags: ['tea'] },
    { text: 'Ravana Falls', tags: ['mountains', 'photography'] },
  ],
  yala: [
    { text: 'Dawn jeep safari in Yala', tags: ['wildlife', 'photography'] },
    { text: 'Afternoon game drive', tags: ['wildlife'] },
    { text: 'Rest through the midday heat', tags: ['relaxation'] },
  ],
  mirissa: [
    { text: 'Beach time and swimming', tags: ['beaches', 'relaxation'] },
    { text: 'Whale watching (seasonal, ask Chin)', tags: ['wildlife'] },
    { text: 'Coconut Tree Hill viewpoint', tags: ['photography'] },
    { text: 'Seafood dinner by the shore', tags: ['food'] },
  ],
  galle: [
    { text: 'Sunset walk on the Galle Fort ramparts', tags: ['culture', 'photography'] },
    { text: 'Old Town lanes and lighthouse', tags: ['culture', 'village'] },
    { text: 'Nearby beach afternoon', tags: ['beaches', 'relaxation'] },
  ],
  colombo: [
    { text: 'Galle Face Green at sunset', tags: ['village', 'relaxation'] },
    { text: 'Pettah market walk', tags: ['food', 'village'] },
    { text: 'Gangaramaya Temple', tags: ['culture'] },
  ],
  negombo: [
    { text: 'Lagoon boat ride', tags: ['village', 'photography'] },
    { text: 'Morning fish market', tags: ['village', 'food'] },
    { text: 'Beach sunset', tags: ['beaches', 'relaxation'] },
  ],
};

/** Destinations that reward extra days, by interest. */
export const lingerWeight: Record<string, number> = {
  mirissa: 3, galle: 2, ella: 3, kandy: 2, sigiriya: 2, 'nuwara-eliya': 2, yala: 1, trincomalee: 2,
  polonnaruwa: 1, dambulla: 1, anuradhapura: 1, colombo: 1, negombo: 1,
};
