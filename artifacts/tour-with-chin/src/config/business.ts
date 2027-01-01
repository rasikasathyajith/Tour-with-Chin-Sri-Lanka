/**
 * CENTRAL BUSINESS CONFIGURATION
 * Edit this file to update contact details, photos and feature toggles.
 * No other file needs to change.
 */

export interface VehicleInformation {
  enabled: boolean;
  name: string;
  description: string;
  exteriorPhotos: string[]; // paths relative to /public, e.g. "images/vehicle-exterior.jpg"
  interiorPhotos: string[];
  passengerCapacity: string;
  luggageCapacity: string;
  airConditioning: string;
  comfortFeatures: string[];
}

export const business = {
  businessName: 'Tour with Chin – Sri Lanka',
  brandName: 'TOUR WITH CHIN',
  tagline: 'Discover Sri Lanka with a local who knows the way.',
  location: 'Kandy, Sri Lanka',

  /** International format, e.g. "+94 77 534 8526". Leave empty until supplied. */
  whatsappNumber: '+94 77 534 8526',
  phoneNumber: '',
  email: '',

  /** Path inside /public (e.g. "images/chin.jpg"). Leave empty to use the atmospheric placeholder. */
  guidePhoto: '',
  guidePhotoPlaceholder: 'images/mountain-road.jpg',

  spokenLanguages: [
    { name: 'English', native: 'English', dir: 'ltr' },
    { name: 'Arabic', native: 'العربية', dir: 'rtl' },
    { name: 'Hindi', native: 'हिन्दी', dir: 'ltr' },
    { name: 'Sinhala', native: 'සිංහල', dir: 'ltr' },
    { name: 'Tamil', native: 'தமிழ்', dir: 'ltr' },
  ] as const,

  tripadvisorUrl:
    'https://www.tripadvisor.com/Attraction_Review-g304138-d27099249-Reviews-Tour_with_Chin_Sri_Lanka-Kandy_Kandy_District_Central_Province.html',
  instagramUrl: '',
  facebookUrl: '',

  vehicleInformation: {
    enabled: false,
    name: '',
    description: '',
    exteriorPhotos: [],
    interiorPhotos: [],
    passengerCapacity: '',
    luggageCapacity: '',
    airConditioning: '',
    comfortFeatures: [],
  } as VehicleInformation,

  agencyName: 'Rasika Tech Solutions',
  agencyWebsite: '',

  /** While true: prototype notices are shown and submissions are not sent. */
  demoMode: true,
  /** Allow search engines to crawl and index the public website. */
  allowIndexing: true,
};

export const isValidWhatsapp = (n: string) => /^\d{8,15}$/.test(n.replace(/[^\d]/g, '')) && n.trim() !== '';
