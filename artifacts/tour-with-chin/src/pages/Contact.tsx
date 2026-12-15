import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { business } from '@/config/business';
import { tours } from '@/data/tours';
import { useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { buildWhatsappMessage, whatsappLink } from '@/lib/whatsapp';
import { Chapter } from '@/components/site/Brand';
import { PageHero, btnPrimary } from '@/components/site/Shell';
import { WhatsappPreview } from '@/components/site/Sections';

type Fields = { name: string; country: string; email: string; whatsapp: string; arrival: string; departure: string; travellers: string; tour: string; language: string; requests: string };
const empty: Fields = { name: '', country: '', email: '', whatsapp: '', arrival: '', departure: '', travellers: '2', tour: '', language: 'English', requests: '' };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!f.country.trim()) e.country = 'Please tell us where you are travelling from.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.whatsapp && !/^\+?[\d\s()-]{7,20}$/.test(f.whatsapp.trim())) e.whatsapp = 'Use digits with country code, e.g. +44 7700 900123.';
  const today = new Date().toISOString().slice(0, 10);
  if (f.arrival && f.arrival < today) e.arrival = 'Arrival date cannot be in the past.';
  if (f.arrival && f.departure && f.departure < f.arrival) e.departure = 'Departure must be after arrival.';
  const n = Number(f.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 60) e.travellers = 'Enter a number between 1 and 60.';
  return e;
}

const input = 'w-full border-0 border-b border-jungle/25 bg-transparent px-0 py-3 text-lg text-jungle placeholder:text-jungle/35 focus:border-ember focus:outline-none focus:ring-0';

function Field({ label, error, children, id }: { label: string; error?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="chapter text-jungle/60">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-[#b84a1f]" role="alert">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const root = useRef<HTMLDivElement>(null);
  const [params] = useSearchParams();
  const initialTour = tours.find((t) => t.slug === params.get('tour'))?.title || '';
  const [f, setF] = useState<Fields>({ ...empty, tour: initialTour });
  const [touched, setTouched] = useState(false);
  const [ready, setReady] = useState(false);
  useReveals(root);
  useSeo('Contact Chin – Plan Your Sri Lanka Trip', 'Send an enquiry to Tour with Chin in Kandy. Prepare a WhatsApp message with your dates, travellers and interests for a personalised Sri Lanka itinerary and quote.');

  const errors = validate(f);
  const valid = Object.keys(errors).length === 0;
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((s) => ({ ...s, [k]: e.target.value }));
    setReady(false);
  };

  const message = useMemo(
    () =>
      buildWhatsappMessage({
        name: f.name, country: f.country, arrival: f.arrival, departure: f.departure, travellers: f.travellers,
        language: f.language, tour: f.tour, requests: f.requests,
        extra: [f.email && `Email: ${f.email}`, f.whatsapp && `My WhatsApp: ${f.whatsapp}`].filter(Boolean).join('\n'),
      }),
    [f],
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) {
      const first = Object.keys(errors)[0];
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setReady(true);
    document.getElementById('message-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const err = (k: keyof Fields) => (touched ? errors[k] : undefined);
  const aria = (k: keyof Fields) => ({ id: `c-${k}`, 'aria-invalid': !!err(k), 'aria-describedby': err(k) ? `c-${k}-err` : undefined, 'data-testid': `input-${k}` });
  const link = whatsappLink(message);

  return (
    <div ref={root}>
      <PageHero image="images/kandy.jpg" chapter="Contact & enquiries · Kandy, Sri Lanka" title={<>Every adventure<br />starts with a <span className="text-ember">conversation.</span></>} height="min-h-[75dvh]" />
      <section className="bg-sand py-20 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <form onSubmit={submit} noValidate className="lg:col-span-7" aria-label="Enquiry form">
            <Chapter n="01" label="Your enquiry" />
            <p className="editorial mt-5 text-3xl text-jungle">Tell me a little about your trip.</p>
            <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              <Field id="c-name" label="Full name *" error={err('name')}><input {...aria('name')} className={input} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" /></Field>
              <Field id="c-country" label="Country *" error={err('country')}><input {...aria('country')} className={input} value={f.country} onChange={set('country')} autoComplete="country-name" placeholder="Where you're from" /></Field>
              <Field id="c-email" label="Email address *" error={err('email')}><input {...aria('email')} type="email" className={input} value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" /></Field>
              <Field id="c-whatsapp" label="WhatsApp number" error={err('whatsapp')}><input {...aria('whatsapp')} type="tel" className={input} value={f.whatsapp} onChange={set('whatsapp')} autoComplete="tel" placeholder="+44 ..." /></Field>
              <Field id="c-arrival" label="Arrival date" error={err('arrival')}><input {...aria('arrival')} type="date" className={input} value={f.arrival} onChange={set('arrival')} /></Field>
              <Field id="c-departure" label="Departure date" error={err('departure')}><input {...aria('departure')} type="date" min={f.arrival || undefined} className={input} value={f.departure} onChange={set('departure')} /></Field>
              <Field id="c-travellers" label="Number of travellers *" error={err('travellers')}><input {...aria('travellers')} type="number" min={1} max={60} className={input} value={f.travellers} onChange={set('travellers')} /></Field>
              <Field id="c-language" label="Preferred language">
                <select {...aria('language')} className={input} value={f.language} onChange={set('language')}>
                  {business.spokenLanguages.map((l) => <option key={l.name} value={l.name}>{l.name}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="c-tour" label="Preferred tour">
                  <select {...aria('tour')} className={input} value={f.tour} onChange={set('tour')}>
                    <option value="">Not sure yet — suggest something</option>
                    {tours.map((t) => <option key={t.slug} value={t.title}>{t.title} ({t.duration})</option>)}
                    <option value="A custom journey">A custom journey</option>
                  </select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="c-requests" label="Special requests">
                  <textarea {...aria('requests')} rows={4} maxLength={800} className={`${input} resize-none`} value={f.requests} onChange={set('requests')} placeholder="Honeymoon, airport pickup, places you dream of, pace, mobility needs..." />
                </Field>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button type="submit" className={btnPrimary} data-testid="button-prepare-message">Prepare My Message</button>
              {touched && !valid && <p className="text-sm font-semibold text-[#b84a1f]">Please check the highlighted fields.</p>}
            </div>
            {business.demoMode && (
              <p className="mt-6 text-sm text-jungle/60">Demonstration mode: this form does not send anything. It prepares a message you can copy{link ? ' or open in WhatsApp' : ''}. Your details are not stored.</p>
            )}
          </form>

          <aside id="message-preview" className="lg:col-span-5 scroll-mt-28">
            <div className="lg:sticky lg:top-28">
              <Chapter n="02" label="Your message" />
              <div className="mt-6">
                {ready && <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ocean" data-testid="status-message-ready"><Check className="h-4 w-4" /> Your message is ready. Nothing has been sent yet.</p>}
                <WhatsappPreview message={message} disabled={!valid} />
                {!valid && <p className="mt-3 text-xs text-jungle/50">Complete the required fields to copy or send.</p>}
              </div>
              <div className="mt-10 border-t border-jungle/15 pt-6 text-jungle">
                <p className="chapter text-jungle/50">Direct contact</p>
                {whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.") && (
                  <a
                    href={whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.")!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnPrimary} mt-4 w-full justify-between`}
                    data-testid="button-contact-whatsapp-direct"
                  >
                    <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp Chin ({business.whatsappNumber})</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a href={business.tripadvisorUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold hover:text-ember">Tripadvisor <ArrowUpRight className="h-4 w-4" /></a>
                {business.email && <a href={`mailto:${business.email}`} className="mt-2 block font-semibold hover:text-ember">{business.email}</a>}
                {business.phoneNumber && <a href={`tel:${business.phoneNumber}`} className="mt-2 block font-semibold hover:text-ember">{business.phoneNumber}</a>}
                <p className="mt-4 text-sm text-jungle/60">Based in {business.location}. Spoken languages: {business.spokenLanguages.map((l) => l.name).join(', ')}.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
