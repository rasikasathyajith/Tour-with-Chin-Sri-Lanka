// Testimonials — ONLY the three genuine Tripadvisor excerpts supplied.
export const testimonials = [
  { name: 'Ben M', location: 'London, United Kingdom', rating: 5, travelType: 'Travelled with friends', visited: 'November 2026', excerpt: 'If I could give more than 5 stars, I absolutely would!' },
  { name: 'Jessica R', location: 'London, United Kingdom', rating: 5, travelType: 'Travelled with friends', visited: 'December 2026', excerpt: 'He was fun, warm, friendly, and professional.' },
  { name: 'neiltravelstheworld', location: 'London, United Kingdom', rating: 5, travelType: 'Travelled as a couple', visited: 'January 2026', excerpt: 'Chin was fantastic – friendly, knowledgeable and always going the extra mile.' },
];

export const faq = [
  { q: 'Can I customise my itinerary?', a: 'Yes. Every route on this site is a sample. Tell Chin what you love and the journey is shaped around you — destinations, pace and activities.' },
  { q: 'What languages do you speak?', a: 'English, Arabic, Hindi, Sinhala and Tamil.' },
  { q: 'Can I plan a honeymoon trip?', a: 'Yes. Honeymoon travellers have shared lovely experiences with Chin. Take a look at the sample “Two Hearts, One Island” route, or describe your own idea in an enquiry.' },
  { q: 'How can I request a quotation?', a: 'Use the enquiry form or the trip planner to prepare a WhatsApp message with your dates, group and interests. Chin will reply with a personalised suggestion and quote.' },
  { q: 'Can I choose my own destinations?', a: 'Yes. Pick them in the trip planner or list them in your enquiry, and Chin will suggest a realistic route between them.' },
  { q: 'How do I contact Chin?', a: 'Through the contact page, where you can prepare a WhatsApp message, or via the Tripadvisor profile.' },
  { q: 'Can I request airport pickup?', a: 'Please include airport pickup in your enquiry with your flight details, and Chin will confirm what can be arranged.' },
  { q: 'Are accommodation and entrance fees included?', a: 'Inclusions are confirmed individually with each quote. Let Chin know whether you would like help with accommodation and tickets, and it will be made clear what is and is not included.' },
  { q: 'What should I bring for my trip?', a: 'Light clothing, a warmer layer for the hill country, sun protection, comfortable walking shoes and clothing that covers shoulders and knees for temple visits. Chin can advise on anything specific to your route.' },
];

export type GalleryCategory = 'Travel Moments' | 'Landscapes' | 'Wildlife' | 'Culture' | 'Mountains' | 'Beaches' | 'Local Life';
export const galleryCategories: GalleryCategory[] = ['Travel Moments', 'Landscapes', 'Wildlife', 'Culture', 'Mountains', 'Beaches', 'Local Life'];

export const gallery: { src: string; alt: string; caption: string; category: GalleryCategory; tall?: boolean }[] = [
  { src: 'images/viewpoint.jpg', alt: 'Travellers standing at a mountain viewpoint above misty valleys', caption: 'Travellers pausing at a mountain viewpoint', category: 'Travel Moments', tall: true },
  { src: 'images/sigiriya.jpg', alt: 'Sigiriya rock fortress at sunrise above the jungle', caption: 'Sigiriya at first light', category: 'Culture' },
  { src: 'images/coastal-terrace.jpg', alt: 'Ocean-facing seating area under a natural wooden roof', caption: 'A wooden-roofed terrace facing the ocean', category: 'Travel Moments', tall: true },
  { src: 'images/elephants.jpg', alt: 'Herd of wild elephants in grassland at golden hour', caption: 'Wild elephants at golden hour', category: 'Wildlife' },
  { src: 'images/tea-hills.jpg', alt: 'Misty tea plantations covering rolling hills', caption: 'Tea country in the morning mist', category: 'Mountains' },
  { src: 'images/tower.jpg', alt: 'Tall observation tower photographed against the sun', caption: 'Looking up into the sun', category: 'Travel Moments', tall: true },
  { src: 'images/ella-bridge.jpg', alt: 'Blue train crossing the Nine Arch Bridge in Ella', caption: 'Nine Arch Bridge, Ella', category: 'Landscapes' },
  { src: 'images/south-beach.jpg', alt: 'Palm-lined tropical beach with turquoise water', caption: 'The south coast, nowhere to be', category: 'Beaches' },
  { src: 'images/spice-market.jpg', alt: 'Spices and rice and curry at a market stall', caption: 'Cinnamon, chilli and rice and curry', category: 'Local Life' },
  { src: 'images/mountain-road.jpg', alt: 'Winding mountain road beside a waterfall', caption: 'Hill-country roads and waterfalls', category: 'Mountains', tall: true },
  { src: 'images/yala.jpg', alt: 'Leopard resting on a rock in dry forest', caption: 'Leopard country', category: 'Wildlife' },
  { src: 'images/galle.jpg', alt: 'Galle Fort ramparts and lighthouse by the ocean', caption: 'Galle Fort ramparts', category: 'Culture' },
  { src: 'images/dambulla.jpg', alt: 'Golden Buddha statues inside a painted cave temple', caption: 'Inside the Dambulla cave temples', category: 'Culture' },
  { src: 'images/negombo.jpg', alt: 'Traditional fishing boats on a lagoon at dawn', caption: 'Fishing boats at dawn, Negombo', category: 'Local Life' },
  { src: 'images/trincomalee.jpg', alt: 'Turquoise bay with rocky headland and temple', caption: 'The east coast at Trincomalee', category: 'Beaches' },
  { src: 'images/kandy.jpg', alt: 'Kandy Lake with temple at dusk', caption: 'Kandy Lake at dusk', category: 'Culture' },
  { src: 'images/anuradhapura.jpg', alt: 'Large white stupa against blue sky', caption: 'Anuradhapura', category: 'Culture' },
  { src: 'images/sunset.jpg', alt: 'Sunset over the Indian Ocean with palms', caption: 'Last light on the Indian Ocean', category: 'Landscapes' },
  { src: 'images/heritage.jpg', alt: 'Ancient stone and brick ruins among trees', caption: 'Polonnaruwa', category: 'Culture' },
  { src: 'images/colombo.jpg', alt: 'Colombo seafront at golden hour', caption: 'Colombo seafront', category: 'Local Life' },
];
