import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronDown, Info, MapPin } from 'lucide-react';
import { tourBySlug, tours } from '@/data/tours';
import { destBySlug } from '@/data/destinations';
import { img, pad, toggleSavedTour, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import LeafletMap from '@/components/site/LeafletMap';
import { Chapter } from '@/components/site/Brand';
import { DemoNotice, btnGhostLight, btnPrimary, useSavedTours } from '@/components/site/Shell';
import { FaqList, Lightbox } from '@/components/site/Sections';
import NotFound from './NotFound';

export default function TourDetail() {
  const { slug = '' } = useParams();
  const tour = tourBySlug(slug);
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number>(0);
  const [lb, setLb] = useState<number | null>(null);
  const saved = useSavedTours();
  useReveals(root, [slug]);
  useSeo(tour ? `${tour.title} – ${tour.duration} Sample Tour` : 'Tour not found', tour ? `${tour.description} Sample private itinerary with Tour with Chin. Request a personalised quote.` : 'This tour could not be found.');
  if (!tour) return <NotFound />;

  const points = tour.route.map((s) => destBySlug(s)!).filter(Boolean);
  const idx = tours.findIndex((t) => t.slug === tour.slug);
  const next = tours[(idx + 1) % tours.length];
  const isSaved = saved.includes(tour.slug);
  const galleryItems = tour.gallery.map((g) => ({ src: g, alt: tour.title, caption: `${tour.title} — sample route imagery` }));

  return (
    <div ref={root} className="pb-24 lg:pb-0">
      <section className="relative flex min-h-[92dvh] items-end overflow-hidden bg-charcoal text-sand">
        <img data-parallax="8" src={img(tour.image)} alt={tour.title} className="absolute inset-0 -top-[10%] h-[120%] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-14 pt-32 md:px-10">
          <Link to="/tours" className="chapter inline-flex items-center gap-2 text-sand/70 hover:text-ember"><ArrowLeft className="h-4 w-4" /> All tours</Link>
          <p className="chapter mt-8 text-sun">Tour {tour.number} · Sample itinerary</p>
          <motion.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }} className="display mt-4 text-[16vw] md:text-[9rem]" data-testid="text-tour-title">{tour.title}</motion.h1>
          <p className="editorial mt-4 max-w-2xl text-2xl md:text-3xl">{tour.tagline}</p>
          <dl className="mt-8 sm:mt-10 flex flex-wrap gap-x-8 sm:gap-x-12 gap-y-4 border-t border-sand/20 pt-6">
            <div><dt className="chapter text-sand/50">Duration</dt><dd className="display mt-1 text-2xl sm:text-3xl">{tour.duration}</dd></div>
            <div><dt className="chapter text-sand/50">Suggested route</dt><dd className="display mt-1 text-2xl sm:text-3xl">{tour.routeLabel}</dd></div>
            <div><dt className="chapter text-sand/50">Price</dt><dd className="display mt-1 text-2xl sm:text-3xl text-ember">Request a personalised quote</dd></div>
          </dl>
        </div>
      </section>

      <div className="bg-soft">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 py-20 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-8 text-jungle">
            <DemoNotice><Info className="mt-0.5 h-4 w-4 shrink-0 text-ember" /> Sample itinerary. Your final route and inclusions will be confirmed with Chin. Accommodation, meals, entry tickets and transport are not confirmed as included.</DemoNotice>

            <section className="mt-16">
              <Chapter n="01" label="Overview" />
              <p data-reveal className="editorial mt-6 text-3xl leading-snug md:text-4xl">{tour.overview}</p>
            </section>

            <section className="mt-20" aria-labelledby="itinerary-heading">
              <Chapter n="02" label="Day by day" />
              <h2 id="itinerary-heading" data-reveal className="display mt-6 text-5xl sm:text-6xl">The itinerary</h2>
              <ol className="relative mt-8 sm:mt-10 border-l border-jungle/15 pl-6 md:pl-12">
                <motion.span className="absolute -left-px top-0 w-[2px] bg-ember" initial={false} animate={{ height: `${((open + 1) / tour.itinerary.length) * 100}%` }} transition={{ duration: 0.6 }} aria-hidden="true" />
                {tour.itinerary.map((d, k) => {
                  const isOpen = open === k;
                  return (
                    <li key={k} className="relative pb-6">
                      <span className={`absolute -left-[33px] top-5 h-4 w-4 rounded-full border-2 md:-left-[57px] ${k <= open ? 'border-ember bg-ember' : 'border-jungle/30 bg-soft'}`} aria-hidden="true" />
                      <button onClick={() => setOpen(isOpen ? -1 : k)} aria-expanded={isOpen} className="flex w-full items-start gap-3 sm:gap-5 py-3 text-left" data-testid={`button-day-${k + 1}`}>
                        <span className="display text-4xl sm:text-5xl text-ember">{pad(k + 1)}</span>
                        <span className="flex-1">
                          <span className="chapter text-jungle/50">Day {k + 1} · {destBySlug(d.stop)?.name}</span>
                          <span className="display mt-1 block text-2xl sm:text-3xl md:text-4xl">{d.title}</span>
                          <span className="mt-1 block text-sm sm:text-base text-jungle/70">{d.summary}</span>
                        </span>
                        <ChevronDown className={`mt-3 h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-0 sm:pl-[4.5rem]">
                            {d.details.map((x) => <li key={x} className="flex gap-3 py-1.5 text-sm sm:text-base text-jungle/80"><span className="mt-3 h-px w-4 shrink-0 bg-ember" />{x}</li>)}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="mt-20">
              <Chapter n="03" label="Route map" />
              <LeafletMap points={points} route numbered className="mt-8 h-[380px] w-full md:h-[480px] border border-jungle/15" />
              <p className="mt-3 flex items-center gap-2 text-sm text-jungle/60"><MapPin className="h-4 w-4 text-ember" /> {tour.routeLabel}</p>
            </section>

            <section className="mt-20 grid gap-12 md:grid-cols-2">
              <div>
                <Chapter n="04" label="Suggested activities" />
                <ul className="mt-6 flex flex-wrap gap-2">{tour.activities.map((a) => <li key={a} className="border border-jungle/20 px-4 py-2 text-sm font-semibold">{a}</li>)}</ul>
              </div>
              <div>
                <Chapter n="05" label="Suggested travel style" />
                <p className="editorial mt-6 text-2xl">{tour.style}</p>
              </div>
            </section>

            <section className="mt-20">
              <Chapter n="06" label="Photo gallery" />
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
                {tour.gallery.map((g, k) => (
                  <button key={g} onClick={() => setLb(k)} className={`img-zoom overflow-hidden ${k === 0 ? 'col-span-2 row-span-2' : ''}`} aria-label={`Open photo ${k + 1}`} data-testid={`button-tour-photo-${k}`}>
                    <img src={img(g)} alt={tour.title} loading="lazy" className="h-full w-full object-cover aspect-square" />
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-20">
              <Chapter n="07" label="Practical questions" />
              <div className="mt-6"><FaqList items={tour.questions} /></div>
            </section>
          </div>

          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 bg-jungle p-8 text-sand">
              <p className="chapter text-sun">Enquire about</p>
              <p className="display mt-2 text-5xl">{tour.title}</p>
              <p className="mt-2 text-sand/70">{tour.duration} · Sample route</p>
              <p className="editorial mt-6 text-2xl text-ember">Request a personalised quote</p>
              <div className="mt-8 flex flex-col gap-3">
                <Link to={`/contact?tour=${tour.slug}`} className={btnPrimary} data-testid="button-panel-quote">Request a Quote</Link>
                <Link to={`/plan-your-trip?tour=${tour.slug}`} className={btnGhostLight} data-testid="button-panel-customise">Customise This Tour</Link>
                <button onClick={() => toggleSavedTour(tour.slug)} className="inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-sand/80 hover:text-ember" data-testid="button-panel-save">
                  {isSaved ? <BookmarkCheck className="h-4 w-4 text-ember" /> : <Bookmark className="h-4 w-4" />} {isSaved ? 'Saved to your list' : 'Save Tour'}
                </button>
              </div>
              <p className="mt-6 border-t border-sand/15 pt-4 text-xs text-sand/50">Sample itinerary. Your final route and inclusions will be confirmed with Chin.</p>
            </div>
          </aside>
        </div>

        <Link to={`/tours/${next.slug}`} className="group relative block h-[50dvh] overflow-hidden bg-charcoal text-sand">
          <img src={img(next.image)} alt={next.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-[1.4s] group-hover:scale-105" />
          <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-center px-5 md:px-10">
            <p className="chapter text-sun">Next journey</p>
            <p className="display mt-3 flex items-center gap-4 text-6xl md:text-8xl">{next.title} <ArrowRight className="h-10 w-10 transition-transform group-hover:translate-x-3" /></p>
          </div>
        </Link>
      </div>

      {/* mobile CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-sand/15 bg-jungle p-3 lg:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <Link to={`/contact?tour=${tour.slug}`} className={`${btnPrimary} flex-1 !px-3`} data-testid="button-mobile-quote">Request a Quote</Link>
        <Link to={`/plan-your-trip?tour=${tour.slug}`} className={`${btnGhostLight} flex-1 !px-3`} data-testid="button-mobile-customise">Customise</Link>
      </div>

      <Lightbox items={galleryItems} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}
