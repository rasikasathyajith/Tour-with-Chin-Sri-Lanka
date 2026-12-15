import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { destBySlug, destinations } from '@/data/destinations';
import { tours } from '@/data/tours';
import { addDestinationToTrip, getTripDestinations, img, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import LeafletMap from '@/components/site/LeafletMap';
import { Chapter } from '@/components/site/Brand';
import { btnGhostLight, btnPrimary } from '@/components/site/Shell';
import NotFound from './NotFound';

export default function DestinationDetail() {
  const { slug = '' } = useParams();
  const d = destBySlug(slug);
  const root = useRef<HTMLDivElement>(null);
  const [inTrip, setInTrip] = useState(false);
  useEffect(() => {
    const read = () => setInTrip(getTripDestinations().includes(slug));
    read();
    window.addEventListener('twc-trip', read);
    return () => window.removeEventListener('twc-trip', read);
  }, [slug]);
  useReveals(root, [slug]);
  useSeo(d ? `${d.name}, Sri Lanka – Travel Guide` : 'Destination not found', d ? d.short : 'This destination could not be found.');
  if (!d) return <NotFound />;

  const idx = destinations.indexOf(d);
  const next = destinations[(idx + 1) % destinations.length];
  const related = tours.filter((t) => t.route.includes(d.slug));
  const nearby = destinations
    .filter((x) => x.slug !== d.slug)
    .sort((a, b) => Math.hypot(a.lat - d.lat, a.lng - d.lng) - Math.hypot(b.lat - d.lat, b.lng - d.lng))
    .slice(0, 3);

  return (
    <div ref={root}>
      <section className="relative flex min-h-[92dvh] items-end overflow-hidden bg-charcoal text-sand">
        <img data-parallax="8" src={img(d.image)} alt={d.name} className="absolute inset-0 -top-[10%] h-[120%] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-14 pt-32 md:px-10">
          <Link to="/destinations" className="chapter inline-flex items-center gap-2 text-sand/70 hover:text-ember"><ArrowLeft className="h-4 w-4" /> All destinations</Link>
          <p className="chapter mt-8 text-sun">{d.region} · {d.lat.toFixed(4)}° N, {d.lng.toFixed(4)}° E</p>
          <motion.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }} className="display mt-3 text-[22vw] md:text-[12rem]" data-testid="text-destination-name">{d.name}</motion.h1>
          <p className="hand text-3xl text-sun md:text-4xl">{d.caption}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => addDestinationToTrip(d.slug)} disabled={inTrip} className={`${btnPrimary} disabled:opacity-80`} data-testid="button-destination-add">
              {inTrip ? <><Check className="h-4 w-4" /> In My Trip</> : <><Plus className="h-4 w-4" /> Add to My Trip</>}
            </button>
            <Link to="/plan-your-trip" className={btnGhostLight}>Open Trip Planner</Link>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 text-jungle">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Chapter n="01" label="The place" />
            <p data-reveal className="editorial mt-6 text-3xl leading-snug md:text-4xl">{d.short}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-jungle/80">{d.description.map((p) => <p data-reveal key={p}>{p}</p>)}</div>
            <ul className="mt-8 flex flex-wrap gap-2">{d.categories.map((c) => <li key={c} className="chapter border border-jungle/25 px-3 py-2">{c}</li>)}</ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Chapter n="02" label="Suggested experiences" />
            <ol className="mt-6">
              {d.experiences.map((e, k) => <li key={e} data-reveal className="flex gap-4 border-b border-jungle/15 py-4"><span className="display text-2xl text-ember">0{k + 1}</span><span className="font-semibold">{e}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-soft py-24 text-jungle">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Chapter n="03" label="On the map" />
            <LeafletMap points={[d, ...nearby]} activeSlug={d.slug} className="mt-8 h-[400px] w-full border border-jungle/15" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Chapter n="04" label="Nearby" />
            <ul className="mt-6 space-y-4">
              {nearby.map((n) => (
                <li key={n.slug}><Link to={`/destinations/${n.slug}`} className="group flex items-center gap-4"><img src={img(n.image)} alt="" loading="lazy" className="h-16 w-16 object-cover" /><span className="display text-3xl group-hover:text-ember">{n.name}</span></Link></li>
              ))}
            </ul>
            {related.length > 0 && (
              <>
                <p className="chapter mt-10 text-jungle/50">Featured in sample tours</p>
                <ul className="mt-3 space-y-2">{related.map((t) => <li key={t.slug}><Link className="font-semibold underline-offset-4 hover:text-ember hover:underline" to={`/tours/${t.slug}`}>{t.title} · {t.duration}</Link></li>)}</ul>
              </>
            )}
          </div>
        </div>
      </section>

      <Link to={`/destinations/${next.slug}`} className="group relative block h-[50dvh] overflow-hidden bg-charcoal text-sand">
        <img src={img(next.image)} alt={next.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-[1.4s] group-hover:scale-105" />
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-center px-5 md:px-10">
          <p className="chapter text-sun">Next destination</p>
          <p className="display mt-3 flex items-center gap-4 text-6xl md:text-9xl">{next.name} <ArrowRight className="h-10 w-10 transition-transform group-hover:translate-x-3" /></p>
        </div>
      </Link>
    </div>
  );
}
