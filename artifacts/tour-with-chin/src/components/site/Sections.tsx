import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, BookmarkCheck, Check, Copy, MessageCircle, Minus, Pause, Play, Plus, Star, X } from 'lucide-react';
import { business } from '@/config/business';
import { tours, type Tour } from '@/data/tours';
import { categories, destinations, type Category } from '@/data/destinations';
import { testimonials } from '@/data/testimonials';
import { faq as faqData } from '@/data/faq';
import { addDestinationToTrip, getTripDestinations, img, pad, toggleSavedTour } from '@/lib/site';
import { whatsappLink } from '@/lib/whatsapp';
import LeafletMap from './LeafletMap';
import { Chapter, RouteLine } from './Brand';
import { Magnetic, btnGhostLight, btnPrimary, useSavedTours } from './Shell';

/* ================= HERO ================= */
const slides = [
  { image: 'images/sigiriya.jpg', label: 'Sigiriya, Cultural Triangle' },
  { image: 'images/ella-bridge.jpg', label: 'Nine Arch Bridge, Ella' },
  { image: 'images/elephants.jpg', label: 'Wild elephants, North Central' },
  { image: 'images/tea-hills.jpg', label: 'Tea country, Central Highlands' },
  { image: 'images/south-beach.jpg', label: 'The south coast' },
];
const SLIDE_MS = 6500;

export function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const touchX = useRef<number | null>(null);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(i + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, playing, go]);

  return (
    <section
      className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-charcoal text-sand"
      aria-roledescription="carousel"
      aria-label="Sri Lanka in pictures"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
        touchX.current = null;
      }}
    >
      {slides.map((s, idx) => (
        <div key={s.image} className="absolute inset-0 transition-opacity duration-[1600ms] ease-out" style={{ opacity: idx === i ? 1 : 0 }} aria-hidden={idx !== i}>
          <img
            src={img(s.image)}
            alt={s.label}
            className={`h-full w-full object-cover ${idx === i ? 'kenburns' : ''}`}
            fetchPriority={idx === 0 ? 'high' : 'low'}
            loading={idx === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/30" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pt-24 pb-28 md:px-10 md:pb-32">
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="chapter mb-4 sm:mb-6 flex items-center gap-3 text-sun">
          <span className="h-px w-8 sm:w-10 bg-ember" /> Kandy, Sri Lanka
        </motion.p>
        <h1 className="display text-[14.5vw] sm:text-[14vw] lg:text-[11.5rem] leading-[0.84]">
          {['Explore the', 'Extraordinary.'].map((line, k) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span className={`block ${k === 1 ? 'md:pl-[8vw]' : ''}`} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.3 + k * 0.12, duration: 1.1, ease: [0.2, 0.8, 0.1, 1] }}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-3 flex flex-col gap-6 sm:mt-4 md:mt-2 md:flex-row md:items-end md:justify-between md:pl-[8vw]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9 }} className="max-w-md">
            <p className="editorial text-3xl text-ember sm:text-4xl md:text-5xl">With Chin.</p>
            <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-sand/85 sm:text-base md:text-lg">
              Ancient kingdoms. Misty mountains. Wild encounters. Discover Sri Lanka with a local who knows the way.
            </p>
            <div className="mt-5 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3">
              <Magnetic className="flex-1 sm:flex-initial"><Link to="/tours" className={`${btnPrimary} w-full sm:w-auto !px-5`} data-testid="button-hero-explore">Explore Tours <ArrowRight className="h-4 w-4" /></Link></Magnetic>
              <Magnetic className="flex-1 sm:flex-initial"><Link to="/plan-your-trip" className={`${btnGhostLight} w-full sm:w-auto !px-5`} data-testid="button-hero-design">Design My Trip</Link></Magnetic>
            </div>
          </motion.div>
        </div>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1600px] px-5 pb-5 sm:pb-7 md:px-10">
        <AnimatePresence mode="wait">
          <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="chapter mb-2 text-[10px] text-sand/75 sm:hidden">{slides[i].label}</motion.p>
        </AnimatePresence>
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="display text-xl sm:text-2xl tabular-nums" data-testid="text-hero-counter">{pad(i + 1)} <span className="text-sand/40">/ {pad(slides.length)}</span></span>
          <div className="relative h-px flex-1 max-w-xs bg-sand/25 overflow-hidden">
            <div key={`${i}-${playing}`} className={`absolute inset-0 bg-ember ${playing ? 'progress-run' : ''}`} style={{ animationDuration: `${SLIDE_MS}ms`, transform: playing ? undefined : 'scaleX(0)' }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="chapter hidden text-sand/80 sm:block" data-testid="text-hero-destination">{slides[i].label}</motion.span>
          </AnimatePresence>
          <div className="ml-auto flex gap-1.5 sm:gap-2">
            <button onClick={() => setPlaying((p) => !p)} className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle transition-colors" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} data-testid="button-hero-pause">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button onClick={() => go(i - 1)} className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle transition-colors" aria-label="Previous slide" data-testid="button-hero-prev"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => go(i + 1)} className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle transition-colors" aria-label="Next slide" data-testid="button-hero-next"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
      <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex" aria-hidden="true">
        <span className="chapter text-sand/70 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-20 w-px overflow-hidden bg-sand/25"><span className="scrolldot absolute left-0 top-0 h-1/3 w-px bg-ember" /></span>
      </div>
    </section>
  );
}

/* ================= TOURS ================= */
export function TourActions({ tour, dark = true }: { tour: Tour; dark?: boolean }) {
  const saved = useSavedTours();
  const isSaved = saved.includes(tour.slug);
  const base = dark ? 'border-sand/30 text-sand hover:bg-sand hover:text-jungle' : 'border-jungle/25 text-jungle hover:bg-jungle hover:text-sand';
  return (
    <div className="flex flex-wrap gap-2">
      <Link to={`/tours/${tour.slug}`} className={`inline-flex min-h-[44px] items-center gap-2 bg-ember px-4 text-[13px] font-bold text-soft hover:bg-[#d4622f]`} data-testid={`button-view-itinerary-${tour.slug}`}>
        View Itinerary <ArrowRight className="h-4 w-4" />
      </Link>
      <button onClick={() => toggleSavedTour(tour.slug)} aria-pressed={isSaved} className={`inline-flex min-h-[44px] items-center gap-2 border px-4 text-[13px] font-bold transition-colors ${base}`} data-testid={`button-save-tour-${tour.slug}`}>
        {isSaved ? <BookmarkCheck className="h-4 w-4 text-ember" /> : <Bookmark className="h-4 w-4" />} {isSaved ? 'Saved' : 'Save Tour'}
      </button>
      <Link to={`/contact?tour=${tour.slug}`} className={`inline-flex min-h-[44px] items-center gap-2 border px-4 text-[13px] font-bold transition-colors ${base}`} data-testid={`button-quote-${tour.slug}`}>
        Request a Quote
      </Link>
    </div>
  );
}

function routeNames(t: Tour) {
  return t.routeLabel;
}

export function TourShowcase() {
  const track = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => track.current?.scrollBy({ left: dir * Math.min(560, window.innerWidth * 0.8), behavior: 'smooth' });
  return (
    <section className="relative bg-charcoal py-24 text-sand md:py-32" aria-labelledby="tours-heading">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Chapter n="03" label="Signature tour collection" light />
            <h2 id="tours-heading" data-reveal className="display mt-6 text-5xl sm:text-7xl md:text-[9rem]">Where will<br /><span className="editorial normal-case text-ember text-4xl sm:text-6xl md:text-[7.5rem] tracking-normal">we go?</span></h2>
          </div>
          <div data-reveal className="max-w-sm">
            <p className="text-sand/70 leading-relaxed">Seven sample routes to spark ideas. Each is a starting point — the final route is always confirmed with Chin.</p>
            <div className="mt-6 flex gap-2">
              <button onClick={() => scrollBy(-1)} className="grid h-12 w-12 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle" aria-label="Scroll tours left" data-testid="button-tours-prev"><ArrowLeft className="h-4 w-4" /></button>
              <button onClick={() => scrollBy(1)} className="grid h-12 w-12 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle" aria-label="Scroll tours right" data-testid="button-tours-next"><ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
      <div ref={track} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:gap-8 md:px-10" data-lenis-prevent-wheel="false">
        {tours.map((t) => (
          <article key={t.slug} className="group w-[82vw] shrink-0 snap-start sm:w-[420px] lg:w-[460px]" data-testid={`card-tour-${t.slug}`}>
            <Link to={`/tours/${t.slug}`} className="img-zoom relative block aspect-[3/4] overflow-hidden" aria-label={`${t.title} itinerary`}>
              <img src={img(t.image)} alt={t.title} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
              <span className="absolute left-5 top-5 chapter text-sand">Tour {t.number}</span>
              <span className="absolute right-5 top-5 chapter bg-sand/90 px-2 py-1 text-jungle">Sample route</span>
              <div className="absolute inset-x-5 bottom-5">
                <p className="chapter text-sun">{t.duration}</p>
                <h3 className="display mt-2 text-5xl md:text-6xl">{t.title}</h3>
                <svg viewBox="0 0 300 20" className="mt-3 h-4 w-full" aria-hidden="true">
                  <path d="M0 10 C60 0 90 20 150 10 S240 0 300 10" fill="none" stroke="#E8733F" strokeWidth="1.5" className="route-flow opacity-60 transition-opacity group-hover:opacity-100" />
                </svg>
              </div>
            </Link>
            <p className="editorial mt-5 text-xl text-sand/90">{t.tagline}</p>
            <p className="mt-2 text-sm text-sand/60">{routeNames(t)}</p>
            <p className="chapter mt-3 text-sun">Request a personalised quote</p>
            <div className="mt-5"><TourActions tour={t} /></div>
          </article>
        ))}
        <div className="flex w-[70vw] shrink-0 snap-start flex-col justify-center border border-sand/15 p-8 sm:w-[340px]">
          <p className="hand text-3xl text-sun">None quite right?</p>
          <p className="mt-3 text-sand/70">Build your own route in a few minutes.</p>
          <Link to="/plan-your-trip" className={`${btnPrimary} mt-6 self-start`}>Design My Trip</Link>
        </div>
      </div>
    </section>
  );
}

/* ================= DESTINATION EXPLORER ================= */
export function DestinationExplorer({ showHeading = true }: { showHeading?: boolean }) {
  const [cat, setCat] = useState<Category | 'All'>('All');
  const [active, setActive] = useState('kandy');
  const [trip, setTrip] = useState<string[]>([]);
  useEffect(() => {
    const read = () => setTrip(getTripDestinations());
    read();
    window.addEventListener('twc-trip', read);
    return () => window.removeEventListener('twc-trip', read);
  }, []);
  const list = cat === 'All' ? destinations : destinations.filter((d) => d.categories.includes(cat));
  const current = destinations.find((d) => d.slug === active) || destinations[0];
  const inTrip = trip.includes(current.slug);

  const pick = (c: Category | 'All') => {
    setCat(c);
    const l = c === 'All' ? destinations : destinations.filter((d) => d.categories.includes(c));
    if (!l.some((d) => d.slug === active) && l[0]) setActive(l[0].slug);
  };

  return (
    <section className="bg-sand py-24 md:py-32" aria-labelledby="explore-heading">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {showHeading && (
          <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Chapter n="04" label="Explore Sri Lanka" />
              <h2 id="explore-heading" data-reveal className="display mt-6 text-5xl text-jungle sm:text-7xl md:text-[8.5rem]">One island.<br /><span className="text-ocean">Endless adventures.</span></h2>
            </div>
            <p data-reveal className="md:col-span-4 md:col-start-9 text-jungle/70 leading-relaxed">Tap a marker to preview a place. Add the ones that call to you, and they will be waiting in your trip planner.</p>
          </div>
        )}
        <div className="no-scrollbar -mx-5 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter destinations by category">
          {(['All', ...categories] as const).map((c) => (
            <button key={c} onClick={() => pick(c)} aria-pressed={cat === c} className={`min-h-[42px] shrink-0 whitespace-nowrap px-4 text-[13px] font-bold border transition-colors ${cat === c ? 'bg-jungle text-sand border-jungle' : 'border-jungle/20 text-jungle hover:border-jungle'}`} data-testid={`button-filter-${c.toLowerCase().replace(/\s/g, '-')}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-0 border border-jungle/15 bg-soft lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <LeafletMap points={list} activeSlug={active} onSelect={setActive} className="h-[320px] w-full sm:h-[420px] md:h-[620px]" />
            <span className="chapter pointer-events-none absolute bottom-3 left-3 z-[400] bg-jungle px-3 py-2 text-sand">{list.length} places</span>
          </div>
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div key={current.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.2, 0.7, 0.1, 1] }} src={img(current.image)} alt={current.name} className="h-full w-full object-cover" />
                  <span className="hand absolute bottom-3 right-4 text-2xl text-sand drop-shadow">{current.caption}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-8">
                  <p className="chapter text-ember">{current.region} · {current.categories.join(' / ')}</p>
                  <h3 className="display mt-3 text-4xl text-jungle sm:text-6xl" data-testid="text-destination-preview">{current.name}</h3>
                  <p className="mt-3 text-jungle/75 leading-relaxed">{current.short}</p>
                  <ul className="mt-5 space-y-1.5 text-sm text-jungle/80">
                    {current.experiences.slice(0, 4).map((e) => <li key={e} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-ember" />{e}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    <Link to={`/destinations/${current.slug}`} className={`${btnPrimary} !py-3`} data-testid="button-view-destination">View Destination <ArrowUpRight className="h-4 w-4" /></Link>
                    <button onClick={() => addDestinationToTrip(current.slug)} disabled={inTrip} className="inline-flex min-h-[48px] items-center gap-2 border border-jungle/25 px-5 text-sm font-bold text-jungle hover:bg-jungle hover:text-sand disabled:opacity-70 disabled:hover:bg-transparent disabled:hover:text-jungle" data-testid="button-add-to-trip">
                      {inTrip ? <><Check className="h-4 w-4 text-ember" /> In My Trip</> : <><Plus className="h-4 w-4" /> Add to My Trip</>}
                    </button>
                  </div>
                  {trip.length > 0 && (
                    <Link to="/plan-your-trip" className="mt-4 text-sm font-semibold text-ocean underline underline-offset-4">{trip.length} in your trip — open the planner</Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= REVIEWS ================= */
export function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-1" aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, k) => <Star key={k} className={`h-4 w-4 ${k < n ? 'fill-ember text-ember' : 'text-sand/30'}`} />)}
    </span>
  );
}

export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const tx = useRef<number | null>(null);
  const go = (n: number) => setI((n + testimonials.length) % testimonials.length);
  const r = testimonials[i];
  const onTs = (e: TouchEvent) => (tx.current = e.touches[0].clientX);
  const onTe = (e: TouchEvent) => {
    if (tx.current === null) return;
    const dx = e.changedTouches[0].clientX - tx.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    tx.current = null;
  };
  return (
    <section className="relative overflow-hidden bg-ocean py-24 text-sand md:py-32" aria-labelledby="reviews-heading">
      <span className="editorial pointer-events-none absolute -left-6 -top-24 select-none text-[28rem] leading-none text-sand/[0.06]" aria-hidden="true">&ldquo;</span>
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Chapter n="06" label="Genuine Tripadvisor reviews" light />
          <h2 id="reviews-heading" data-reveal className="display mt-6 text-6xl md:text-8xl">Don't just take<br />my word for it.</h2>
          <a href={business.tripadvisorUrl} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-10`} data-testid="link-tripadvisor-reviews">
            Read Reviews on Tripadvisor <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="lg:col-span-7 lg:col-start-6" onTouchStart={onTs} onTouchEnd={onTe} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.1, 1] }} className="min-h-[340px]">
              <Stars n={r.rating} />
              <blockquote className="editorial mt-6 text-4xl leading-[1.15] md:text-6xl" data-testid="text-review-quote">&ldquo;{r.excerpt}&rdquo;</blockquote>
              <figcaption className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="display text-3xl">{r.name}</span>
                <span className="text-sm text-sand/70">{r.location}</span>
                <span className="text-sm text-sand/70">{r.travelType} · Visited {r.visited}</span>
                <span className="chapter text-sun">Via Tripadvisor</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-10 flex items-center gap-4">
            <button onClick={() => go(i - 1)} className="grid h-12 w-12 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle" aria-label="Previous review" data-testid="button-review-prev"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => go(i + 1)} className="grid h-12 w-12 place-items-center border border-sand/30 hover:bg-sand hover:text-jungle" aria-label="Next review" data-testid="button-review-next"><ArrowRight className="h-4 w-4" /></button>
            <div className="ml-4 flex gap-2">
              {testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className={`h-[3px] transition-all ${k === i ? 'w-10 bg-ember' : 'w-5 bg-sand/30'}`} />)}
            </div>
            <span className="display ml-auto text-2xl">{pad(i + 1)} / {pad(testimonials.length)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */
export function FaqList({ items = faqData, dark = false }: { items?: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`border-t ${dark ? 'border-sand/20' : 'border-jungle/15'}`}>
      {items.map((f, k) => {
        const isOpen = open === k;
        return (
          <div key={f.q} className={`border-b ${dark ? 'border-sand/20' : 'border-jungle/15'}`}>
            <h3>
              <button onClick={() => setOpen(isOpen ? null : k)} aria-expanded={isOpen} className="flex w-full items-center gap-5 py-6 text-left" data-testid={`button-faq-${k}`}>
                <span className="chapter text-ember w-8">{pad(k + 1)}</span>
                <span className="flex-1 text-lg font-semibold md:text-xl">{f.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center border ${dark ? 'border-sand/30' : 'border-jungle/20'}`}>{isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}</span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                  <p className={`pb-7 pl-13 pr-12 leading-relaxed md:pl-[3.25rem] ${dark ? 'text-sand/75' : 'text-jungle/75'}`}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ================= LIGHTBOX ================= */
export function Lightbox({ items, index, onClose, onIndex }: { items: { src: string; alt: string; caption: string }[]; index: number | null; onClose: () => void; onIndex: (n: number) => void }) {
  const tx = useRef<number | null>(null);
  const idxRef = useRef(index);
  idxRef.current = index;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const indexRef = useRef(onIndex);
  indexRef.current = onIndex;

  useEffect(() => {
    if (index === null) return;
    const len = items.length;
    const key = (e: KeyboardEvent) => {
      const cur = idxRef.current;
      if (cur === null) return;
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'ArrowRight') indexRef.current((cur + 1) % len);
      if (e.key === 'ArrowLeft') indexRef.current((cur - 1 + len) % len);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [index === null, items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {index !== null && items[index] && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal/97 text-sand"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog" aria-modal="true" aria-label="Photo viewer"
          onTouchStart={(e) => (tx.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (tx.current === null) return;
            const dx = e.changedTouches[0].clientX - tx.current;
            if (Math.abs(dx) > 50) onIndex((index + (dx < 0 ? 1 : -1) + items.length) % items.length);
            tx.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <span className="display text-2xl">{pad(index + 1)} / {pad(items.length)}</span>
            <button onClick={onClose} className="grid h-11 w-11 place-items-center border border-sand/30" aria-label="Close viewer" data-testid="button-lightbox-close"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 min-h-0">
            <AnimatePresence mode="wait">
              <motion.img key={items[index].src} src={img(items[index].src)} alt={items[index].alt} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="max-h-full max-w-full object-contain" />
            </AnimatePresence>
            <button onClick={() => onIndex((index - 1 + items.length) % items.length)} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center bg-charcoal/60 border border-sand/30 md:grid" aria-label="Previous photo" data-testid="button-lightbox-prev"><ArrowLeft className="h-5 w-5" /></button>
            <button onClick={() => onIndex((index + 1) % items.length)} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center bg-charcoal/60 border border-sand/30 md:grid" aria-label="Next photo" data-testid="button-lightbox-next"><ArrowRight className="h-5 w-5" /></button>
          </div>
          <p className="editorial px-5 py-6 text-center text-xl" data-testid="text-lightbox-caption">{items[index].caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================= VEHICLE (hidden until configured) ================= */
export function VehicleShowcase() {
  const v = business.vehicleInformation;
  if (!v.enabled) return null;
  const photos = [...v.exteriorPhotos, ...v.interiorPhotos];
  const specs = [
    ['Passengers', v.passengerCapacity],
    ['Luggage', v.luggageCapacity],
    ['Air conditioning', v.airConditioning],
  ].filter(([, val]) => val);
  return (
    <section className="bg-soft py-24" aria-labelledby="vehicle-heading">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Chapter n="—" label="On the road" />
          <h2 id="vehicle-heading" className="display mt-6 text-6xl text-jungle">{v.name || 'Your ride'}</h2>
          {v.description && <p className="mt-4 text-jungle/75">{v.description}</p>}
          <dl className="mt-8 divide-y divide-jungle/15 border-y border-jungle/15">
            {specs.map(([k, val]) => <div key={k} className="flex justify-between py-3"><dt className="chapter text-jungle/60">{k}</dt><dd className="font-semibold">{val}</dd></div>)}
          </dl>
          {v.comfortFeatures.length > 0 && <ul className="mt-6 space-y-2">{v.comfortFeatures.map((c) => <li key={c} className="flex gap-3"><Check className="h-4 w-4 text-ember mt-1" />{c}</li>)}</ul>}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-7">
          {photos.map((p) => <img key={p} src={img(p)} alt="Vehicle" loading="lazy" className="aspect-[4/3] w-full object-cover" />)}
        </div>
      </div>
    </section>
  );
}

/* ================= FINAL CTA ================= */
export function FinalCta() {
  return (
    <section className="relative flex min-h-[90dvh] items-center overflow-hidden bg-charcoal text-sand">
      <img src={img('images/sunset.jpg')} alt="Sunset over the Indian Ocean" loading="lazy" className="drift absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/40 to-charcoal/10" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-24 md:px-10">
        <p data-reveal className="chapter text-sun">The last chapter is yours</p>
        <h2 data-reveal className="display mt-6 text-[14vw] sm:text-[16vw] md:text-[10rem]">Ready for the<br /><span className="text-ember">road ahead?</span></h2>
        <p data-reveal className="mt-6 max-w-md text-base sm:text-lg text-sand/85">Tell me what you love, and let's start planning your Sri Lankan adventure.</p>
        <div data-reveal className="mt-8 sm:mt-10 flex flex-wrap gap-3">
          <Magnetic className="w-full sm:w-auto"><Link to="/plan-your-trip" className={`${btnPrimary} w-full sm:w-auto`} data-testid="button-cta-plan">Plan My Trip <ArrowRight className="h-4 w-4" /></Link></Magnetic>
          <Magnetic className="w-full sm:w-auto"><Link to="/contact" className={`${btnGhostLight} w-full sm:w-auto`} data-testid="button-cta-talk"><MessageCircle className="h-4 w-4" /> Talk to Chin</Link></Magnetic>
        </div>
        <RouteLine className="mt-16 h-12 w-full max-w-2xl" />
      </div>
    </section>
  );
}

/* ================= WHATSAPP PREVIEW ================= */
export function WhatsappPreview({ message, disabled = false }: { message: string; disabled?: boolean }) {
  const [copied, setCopied] = useState(false);
  const link = whatsappLink(message);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <div className="bg-jungle text-sand">
      <div className="flex items-center justify-between border-b border-sand/15 px-5 py-3">
        <span className="chapter flex items-center gap-2"><MessageCircle className="h-4 w-4 text-ember" /> WhatsApp message preview</span>
        <span className="chapter text-sand/50">{message.length} chars</span>
      </div>
      <div className="p-5">
        <div className="ml-auto max-w-[92%] whitespace-pre-wrap bg-[#1d3b32] px-4 py-3 text-[14px] leading-relaxed" data-testid="text-whatsapp-preview">{message}</div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-sand/15 p-4">
        <button type="button" onClick={copy} disabled={disabled} className={`${btnPrimary} !py-2.5 disabled:opacity-50`} data-testid="button-copy-message">
          {copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy Message</>}
        </button>
        {link && !disabled ? (
          <a href={link} target="_blank" rel="noopener noreferrer" className={`${btnGhostLight} !py-2.5`} data-testid="link-open-whatsapp">Open in WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
        ) : null}
      </div>
      {!link && (
        <p className="border-t border-sand/15 px-5 py-3 text-xs text-sand/60">
          Demonstration: Chin's WhatsApp number has not been added yet. Copy the message for now — once the number is set, a direct WhatsApp button appears here. Nothing is sent automatically.
        </p>
      )}
    </div>
  );
}
