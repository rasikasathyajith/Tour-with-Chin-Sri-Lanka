import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, destinations, type Category } from '@/data/destinations';
import { img, pad, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { PageHero } from '@/components/site/Shell';
import { DestinationExplorer, FinalCta } from '@/components/site/Sections';

export default function Destinations() {
  const root = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<Category | 'All'>('All');
  const list = cat === 'All' ? destinations : destinations.filter((d) => d.categories.includes(cat));
  useReveals(root, [cat]);
  useSeo('Explore Sri Lanka – Destinations Map', 'Explore Sri Lanka on an interactive map: Kandy, Sigiriya, Ella, Nuwara Eliya, Yala, Galle, Mirissa and more, with a local Kandy tour guide.');
  return (
    <div ref={root}>
      <PageHero image="images/tea-hills.jpg" chapter="Explore Sri Lanka · 13 places" title={<>One island.<br /><span className="text-ember">Endless</span> adventures.</>} sub="Ancient capitals, cloud-wrapped tea country, leopard forests and two very different coastlines — all within a few hours of Kandy." />
      <DestinationExplorer showHeading={false} />
      <section className="bg-soft py-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-6xl text-jungle md:text-8xl">The atlas</h2>
            <div className="flex flex-wrap gap-2">
              {(['All', ...categories] as const).map((c) => (
                <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`min-h-[40px] px-4 text-[13px] font-bold border ${cat === c ? 'bg-ember text-soft border-ember' : 'border-jungle/20 text-jungle'}`} data-testid={`button-atlas-${c.toLowerCase().replace(/\s/g, '-')}`}>{c}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d, k) => (
              <Link key={d.slug} to={`/destinations/${d.slug}`} className={`group block text-jungle ${k % 3 === 1 ? 'lg:mt-20' : ''}`} data-testid={`card-destination-${d.slug}`}>
                <div className="img-zoom relative aspect-[4/5] overflow-hidden">
                  <img src={img(d.image)} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
                  <span className="display absolute left-4 top-3 text-5xl text-sand/90">{pad(destinations.indexOf(d) + 1)}</span>
                </div>
                <p className="chapter mt-4 text-ember">{d.categories.join(' / ')}</p>
                <h3 className="display mt-1 text-5xl group-hover:text-ember transition-colors">{d.name}</h3>
                <p className="mt-2 text-jungle/70">{d.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </div>
  );
}
