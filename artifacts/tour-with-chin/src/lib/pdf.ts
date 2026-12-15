import type { PlanDay, PlannerState } from './itinerary';
import { tripDays } from './itinerary';
import { destBySlug } from '@/data/destinations';
import { business } from '@/config/business';

const clean = (t: string) => t.replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\x7E]/g, '');

export async function exportItineraryPdf(state: PlannerState, days: PlanDay[]) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210;
  const H = 297;
  const M = 18;

  const header = () => {
    doc.setFillColor(16, 37, 31);
    doc.rect(0, 0, W, 38, 'F');
    // logo mark
    doc.setDrawColor(244, 239, 229);
    doc.setLineWidth(0.7);
    doc.lines([[5, -8], [3, 4], [4, -7], [6, 11]], M, 26);
    doc.setDrawColor(232, 115, 63);
    doc.setLineWidth(0.8);
    doc.line(M, 29, M + 18, 24);
    doc.setTextColor(244, 239, 229);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.text('TOUR WITH CHIN', M + 24, 21);
    doc.setFontSize(7);
    doc.setTextColor(232, 115, 63);
    doc.text('S R I   L A N K A', M + 24, 27);
    doc.setTextColor(215, 172, 98);
    doc.text('SAMPLE ITINERARY', W - M, 21, { align: 'right' });
  };
  const footer = (p: number) => {
    doc.setFontSize(7.5);
    doc.setTextColor(110, 110, 100);
    doc.setFont('helvetica', 'normal');
    doc.text(clean('Sample itinerary for planning only. Your final route, timings and inclusions will be confirmed with Chin. No booking has been made.'), M, H - 10);
    doc.text(String(p), W - M, H - 10, { align: 'right' });
  };

  header();
  let y = 54;
  doc.setTextColor(16, 24, 21);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text("YOUR SRI LANKA JOURNEY", M, y);
  y += 9;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const n = tripDays(state);
  const dates = state.flexible || !state.arrival ? `Flexible dates - about ${n} days` : `${state.arrival} to ${state.departure} - ${n} days`;
  const lines = [
    `Dates: ${dates}`,
    `Travellers: ${state.party} - ${state.adults} adult${state.adults !== 1 ? 's' : ''}${state.children ? `, ${state.children} child${state.children > 1 ? 'ren' : ''}` : ''}`,
    `Route: ${[...new Set(days.map((d) => destBySlug(d.dest)?.name || d.dest))].join(' > ')}`,
    `Travel style: ${state.style}   |   Preferred language: ${state.language}`,
  ];
  if (state.interests.length) lines.push(`Interests: ${state.interests.join(', ')}`);
  lines.forEach((l) => {
    const wrapped = doc.splitTextToSize(clean(l), W - M * 2);
    doc.text(wrapped, M, y);
    y += wrapped.length * 5;
  });
  y += 4;
  doc.setDrawColor(232, 115, 63);
  doc.setLineWidth(0.4);
  doc.line(M, y, W - M, y);
  y += 10;

  let page = 1;
  days.forEach((d, i) => {
    const acts = d.activities.map((a) => doc.splitTextToSize(clean('-  ' + a), W - M * 2 - 22));
    const need = 14 + acts.reduce((s, a) => s + a.length * 5, 0) + (d.travel ? 6 : 0);
    if (y + need > H - 22) {
      footer(page);
      doc.addPage();
      page++;
      header();
      y = 52;
    }
    doc.setFillColor(232, 115, 63);
    doc.circle(M + 4, y - 1.5, 4, 'F');
    doc.setTextColor(250, 249, 246);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(String(i + 1).padStart(2, '0'), M + 4, y - 0.3, { align: 'center' });
    doc.setTextColor(16, 24, 21);
    doc.setFontSize(13);
    doc.text(clean(d.title.toUpperCase()), M + 14, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    if (d.travel) {
      doc.setTextColor(36, 75, 86);
      doc.text(clean(d.travel), M + 14, y);
      y += 6;
    }
    doc.setTextColor(50, 55, 50);
    acts.forEach((a) => {
      doc.text(a, M + 16, y);
      y += a.length * 5;
    });
    y += 6;
  });

  y = Math.min(y + 4, H - 40);
  doc.setFillColor(244, 239, 229);
  doc.rect(M, y, W - M * 2, 20, 'F');
  doc.setTextColor(16, 24, 21);
  doc.setFontSize(9);
  doc.text(doc.splitTextToSize(clean(`Next step: send this plan to Chin for a personalised quote. ${business.tripadvisorUrl ? 'Reviews: tripadvisor.com - Tour with Chin Sri Lanka' : ''}`), W - M * 2 - 8), M + 4, y + 8);
  footer(page);
  doc.save('tour-with-chin-sample-itinerary.pdf');
}
