import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { business } from '@/config/business';
import { testimonials } from '@/data/testimonials';
import { img, pad, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { PageHero, btnGhostDark, btnPrimary } from '@/components/site/Shell';
import { FinalCta, Stars } from '@/components/site/Sections';

export default function Reviews() {
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  useSeo('Traveller Stories & Tripadvisor Reviews', 'Genuine Tripadvisor reviews from travellers who explored Sri Lanka with Chin: friendly, knowledgeable and always going the extra mile.');
  return (
    <div ref={root}>
      <PageHero image="images/coastal-terrace.jpg" chapter="Traveller stories" title={<>Don't just take<br /><span className="text-ember">my word</span> for it.</>} sub="Excerpts from genuine Tripadvisor reviews." height="min-h-[75dvh]" />
      <section className="bg-sand py-24 text-jungle md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          {testimonials.map((r, k) => (
            <figure key={r.name} className={`grid gap-8 border-t border-jungle/15 py-16 md:grid-cols-12 ${k === testimonials.length - 1 ? 'border-b' : ''}`} data-testid={`card-review-${k}`}>
              <div className="md:col-span-3">
                <span className="display text-8xl text-ember">{pad(k + 1)}</span>
                <div className="mt-4"><Stars n={r.rating} /></div>
                <p className="chapter mt-3 text-jungle/50">{r.rating} out of 5 · Tripadvisor</p>
              </div>
              <div className="md:col-span-9">
                <blockquote data-reveal className="editorial text-4xl leading-tight md:text-6xl">&ldquo;{r.excerpt}&rdquo;</blockquote>
                <figcaption data-reveal className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                  <span className="display text-3xl">{r.name}</span>
                  <span className="text-jungle/60">{r.location}</span>
                  <span className="text-jungle/60">{r.travelType}</span>
                  <span className="text-jungle/60">Visited {r.visited}</span>
                </figcaption>
              </div>
            </figure>
          ))}
          <div className="mt-16 grid gap-10 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[4/3] overflow-hidden" data-clip><img src={img('images/viewpoint.jpg')} alt="Travellers at a viewpoint" loading="lazy" className="h-full w-full object-cover" /></div>
            <div>
              <p className="editorial text-3xl">Read every review in full, in the travellers' own words.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={business.tripadvisorUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary} data-testid="link-reviews-tripadvisor">Read Reviews on Tripadvisor <ArrowUpRight className="h-4 w-4" /></a>
                <Link to="/contact" className={btnGhostDark}>Start your own story</Link>
              </div>
              <p className="mt-6 text-sm text-jungle/50">Travelled with Chin? You can leave your own review on Tripadvisor.</p>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </div>
  );
}
