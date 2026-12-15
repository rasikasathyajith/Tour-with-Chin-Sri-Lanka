import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { tours } from '@/data/tours';
import { img, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { DemoNotice, PageHero, useSavedTours, btnPrimary } from '@/components/site/Shell';
import { TourActions } from '@/components/site/Sections';

const filters = [
  { id: 'all', label: 'All journeys', test: () => true },
  { id: 'short', label: '1 – 3 days', test: (d: number) => d <= 3 },
  { id: 'mid', label: '4 – 7 days', test: (d: number) => d >= 4 && d <= 7 },
  { id: 'long', label: '8+ days', test: (d: number) => d >= 8 },
];

export default function Tours() {
  const root = useRef<HTMLDivElement>(null);
  const [f, setF] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const saved = useSavedTours();
  useSeo('Private Sri Lanka Tour Collections', 'Sample private Sri Lanka tours from Kandy: ancient kingdoms, hill country, wildlife, beaches and honeymoons. Request a personalised quote.');
  const filter = filters.find((x) => x.id === f)!;
  const list = tours.filter((t) => filter.test(t.days) && (!savedOnly || saved.includes(t.slug)));
  useReveals(root, [f, savedOnly]);

  return (
    <div ref={root}>
      <PageHero image="images/sigiriya.jpg" chapter="Tour collections · Sample routes" title={<>Seven roads.<br /><span className="text-ember">Your</span> pace.</>} sub="Sample itineraries to start the conversation. Every route can be shortened, stretched or rebuilt." />
      <section className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <DemoNotice className="mb-10 max-w-3xl text-jungle">Sample routes for demonstration. Your final route and inclusions will be confirmed with Chin. Prices: request a personalised quote.</DemoNotice>
          <div className="no-scrollbar sticky top-[72px] z-30 -mx-5 mb-10 flex flex-nowrap items-center gap-2 overflow-x-auto bg-soft/95 px-5 py-3.5 backdrop-blur sm:mb-12 sm:flex-wrap md:mx-0 md:px-0">
            {filters.map((x) => (
              <button key={x.id} onClick={() => setF(x.id)} aria-pressed={f === x.id} className={`min-h-[42px] shrink-0 whitespace-nowrap px-4 text-[13px] font-bold border ${f === x.id ? 'bg-jungle text-sand border-jungle' : 'border-jungle/20 text-jungle hover:border-jungle'}`} data-testid={`button-tour-filter-${x.id}`}>{x.label}</button>
            ))}
            <button onClick={() => setSavedOnly((s) => !s)} aria-pressed={savedOnly} className={`ml-auto inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center gap-2 px-4 text-[13px] font-bold border ${savedOnly ? 'bg-ember text-soft border-ember' : 'border-jungle/20 text-jungle'}`} data-testid="button-saved-only">
              <Bookmark className="h-4 w-4" /> Saved ({saved.length})
            </button>
          </div>

          {list.length === 0 ? (
            <div className="grid place-items-center border border-dashed border-jungle/25 py-24 text-center text-jungle">
              <p className="display text-5xl">Nothing saved yet.</p>
              <p className="mt-3 text-jungle/60">Tap “Save Tour” on any route to keep it here.</p>
              <button onClick={() => setSavedOnly(false)} className={`${btnPrimary} mt-6`}>Show all tours</button>
            </div>
          ) : (
            <div className="space-y-24 md:space-y-36">
              {list.map((t, k) => (
                <article key={t.slug} className={`grid items-center gap-8 md:grid-cols-12 md:gap-12`} data-testid={`card-tour-list-${t.slug}`}>
                  <Link to={`/tours/${t.slug}`} className={`img-zoom relative block overflow-hidden md:col-span-7 ${k % 2 ? 'md:order-2 md:col-start-6' : ''}`}>
                    <div data-clip className="aspect-[16/11] overflow-hidden"><img src={img(t.image)} alt={t.title} loading="lazy" className="h-full w-full object-cover" /></div>
                    <span className="display absolute -bottom-4 left-4 text-[7rem] leading-none text-sand/90 md:text-[10rem]">{t.number}</span>
                  </Link>
                  <div className={`text-jungle md:col-span-5 ${k % 2 ? 'md:order-1 md:col-start-1' : ''}`}>
                    <p data-reveal className="chapter text-ember">{t.duration} · Sample route</p>
                    <h2 data-reveal className="display mt-3 text-6xl md:text-7xl">{t.title}</h2>
                    <p data-reveal className="editorial mt-4 text-2xl text-ocean">{t.tagline}</p>
                    <p data-reveal className="mt-4 text-jungle/75 leading-relaxed">{t.description}</p>
                    <p data-reveal className="mt-5 border-l-2 border-ember pl-4 text-sm font-semibold">{t.routeLabel}</p>
                    <p className="chapter mt-5 text-jungle/50">Request a personalised quote</p>
                    <div className="mt-6"><TourActions tour={t} dark={false} /></div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
