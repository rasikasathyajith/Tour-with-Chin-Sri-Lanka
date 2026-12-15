import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import { gallery, galleryCategories, type GalleryCategory } from '@/data/gallery';
import { img, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { PageHero } from '@/components/site/Shell';
import { Lightbox } from '@/components/site/Sections';

export default function Gallery() {
  const root = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<GalleryCategory | 'All'>('All');
  const [lb, setLb] = useState<number | null>(null);
  const list = cat === 'All' ? gallery : gallery.filter((g) => g.category === cat);
  useReveals(root);
  useSeo('Sri Lanka Travel Gallery', 'Photographs from the road in Sri Lanka: travel moments, landscapes, wildlife, culture, mountains, beaches and local life.');
  return (
    <div ref={root}>
      <PageHero image="images/viewpoint.jpg" chapter="Travel gallery" title={<>Frames from<br /><span className="text-ember">the road.</span></>} height="min-h-[70dvh]" />
      <section className="bg-charcoal py-16 text-sand md:py-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="no-scrollbar -mx-5 mb-8 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:mb-10 sm:flex-wrap sm:px-0" role="group" aria-label="Filter gallery">
            {(['All', ...galleryCategories] as const).map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`min-h-[42px] shrink-0 whitespace-nowrap px-4 text-[13px] font-bold border ${cat === c ? 'bg-ember border-ember text-soft' : 'border-sand/25 text-sand/80 hover:border-sand'}`} data-testid={`button-gallery-${c.toLowerCase().replace(/\s/g, '-')}`}>{c}</button>
            ))}
          </div>
          <motion.div layout className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
            <AnimatePresence>
              {list.map((g, k) => (
                <motion.button
                  layout
                  key={g.src}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(k * 0.03, 0.3) }}
                  onClick={() => setLb(k)}
                  className="img-zoom group relative mb-3 block w-full overflow-hidden text-left md:mb-5"
                  data-testid={`button-gallery-item-${k}`}
                >
                  <img src={img(g.src)} alt={g.alt} loading="lazy" className={`w-full object-cover ${g.tall ? 'aspect-[3/4.4]' : 'aspect-[4/3]'}`} />
                  <span className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <span><span className="chapter block text-sun">{g.category}</span><span className="editorial text-lg">{g.caption}</span></span>
                    <Expand className="h-4 w-4 shrink-0" />
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="mt-10 text-xs text-sand/40">Traveller moments are shown without identifying people or exact locations.</p>
        </div>
      </section>
      <Lightbox items={list} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}
