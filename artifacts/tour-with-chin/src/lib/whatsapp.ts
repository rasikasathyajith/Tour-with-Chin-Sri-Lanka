import { business, isValidWhatsapp } from '@/config/business';

export interface EnquiryFields {
  name?: string;
  country?: string;
  arrival?: string;
  departure?: string;
  travellers?: string;
  language?: string;
  tour?: string;
  destinations?: string;
  interests?: string;
  requests?: string;
  extra?: string;
}

const fmt = (d?: string) => {
  if (!d) return '';
  const date = new Date(d + 'T00:00:00');
  return isNaN(date.getTime()) ? d : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

export function buildWhatsappMessage(f: EnquiryFields) {
  const lines = [
    'Hello Chin!',
    '',
    'I would like to plan a trip to Sri Lanka.',
    '',
    `Name: ${f.name || '-'}`,
    `Country: ${f.country || '-'}`,
    `Arrival: ${fmt(f.arrival) || 'Flexible'}`,
    `Departure: ${fmt(f.departure) || 'Flexible'}`,
    `Travellers: ${f.travellers || '-'}`,
    `Preferred language: ${f.language || 'English'}`,
  ];
  if (f.tour) lines.push(`Preferred tour: ${f.tour}`);
  lines.push(`Destinations: ${f.destinations || 'Open to suggestions'}`);
  lines.push(`Interests: ${f.interests || 'Open to suggestions'}`);
  lines.push(`Special requests: ${f.requests || 'None'}`);
  if (f.extra) lines.push('', f.extra);
  lines.push('', 'Could you please suggest an itinerary and quotation?', '', 'Thank you!');
  return lines.join('\n');
}

export function whatsappLink(message: string): string | null {
  if (!isValidWhatsapp(business.whatsappNumber)) return null;
  return `https://wa.me/${business.whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
}
