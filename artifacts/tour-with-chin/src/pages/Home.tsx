import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Languages, Route, HeartHandshake } from 'lucide-react';
import { business } from '@/config/business';
import { img, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { Chapter, RouteLine } from '@/components/site/Brand';
import { btnGhostDark, btnPrimary } from '@/components/site/Shell';
import { DestinationExplorer, FaqList, FinalCta, Hero, ReviewsCarousel, TourShowcase, VehicleShowcase } from '@/components/site/Sections';

export function GuidePortrait({ className = '' }: { className?: string }) {
  const src = business.guidePhoto || business.guidePhotoPlaceholder;
  return (
    <figure className={`relative ${className}`}>
      <div data-clip className="relative aspect-[4/5] overflow-hidden">
        <img data-parallax="6" src={img(src)} alt={business.guidePhoto ? 'Chin, your local guide' : 'A winding hill-country road beside a waterfall in Sri Lanka'} loading="lazy" className="absolute inset-0 -top-[8%] h-[116%] w-full object-cover" />
      </div>
      <figcaption className="hand absolute -bottom-6 left-6 bg-sand px-3 text-2xl text-jungle md:-left-8">
        {business.guidePhoto ? 'See you in Kandy.' : 'The road out of Kandy.'}
      </figcaption>
    </figure>
  );
}

export function Languages_() {
  return (
    <div>
      <p className="editorial text-3xl text-jungle md:text-4xl">Let's speak your language.</p>
      <p className="chapter mt-2 text-jungle/50">Spoken languages</p>
      <ul className="mt-6 grid grid-cols-2 border-t border-jungle/15 sm:grid-cols-5">
        {business.spokenLanguages.map((l, k) => (
          <li key={l.name} data-reveal data-delay={k * 0.08} className="border-b border-jungle/15 py-5 sm:border-b-0 sm:border-r sm:px-4 last:border-r-0" data-testid={`text-language-${l.name.toLowerCase()}`}>
            <span dir={l.dir} lang={l.name.slice(0, 2).toLowerCase()} className="block text-3xl font-semibold text-jungle">{l.native}</span>
            <span className="chapter mt-2 block text-ember">{l.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const reasons = [
  { icon: HeartHandshake, title: 'A Personal Connection', body: 'Travellers describe Chin as friendly, warm and fun. You are not a booking reference — you are company for the road.' },
  { icon: Compass, title: 'Local Knowledge', body: 'Based in Kandy and knowledgeable about the island, from hidden gems to the stories behind the famous sites.' },
  { icon: Languages, title: 'Five Spoken Languages', body: 'English, Arabic, Hindi, Sinhala and Tamil — so conversations flow, and doors open.' },
  { icon: Route, title: 'A Journey Built Around You', body: 'Honeymoons, first visits, friends on an adventure. The route bends around what you love, with personal attention throughout.' },
];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  useSeo('Private Sri Lanka Tours from Kandy', 'Explore the extraordinary with Chin, a Kandy-based personal tour guide and driver. Custom Sri Lanka itineraries in English, Arabic, Hindi, Sinhala and Tamil.');

  return (
    <div ref={root}>
      <Hero />

      {/* MEET CHIN */}
      <section className="relative bg-sand py-16 sm:py-24 md:py-36" aria-labelledby="meet-heading">
        <div className="mx-auto grid max-w-[1600px] gap-12 sm:gap-16 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pt-10">
            <GuidePortrait className="max-w-md" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Chapter n="01" label="Your local guide" />
            <h2 id="meet-heading" data-reveal className="display mt-6 sm:mt-8 text-[16vw] text-jungle sm:text-8xl md:text-[10rem]">Hi, I'm Chin.</h2>
            <p data-reveal className="editorial mt-4 text-2xl text-ocean sm:text-3xl md:text-4xl">Let me show you the Sri Lanka I know.</p>
            <p data-reveal className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-jungle/80">
              I'm based in Kandy, and I love introducing travellers to the landscapes, stories and everyday moments that make Sri Lanka special. Whether you're here for ancient cities, wildlife, mountain adventures or quiet days beside the ocean, let's create a journey around the things you love.
            </p>
            <div data-reveal className="mt-8 sm:mt-10"><Link to="/about" className={`${btnGhostDark} w-full sm:w-auto`} data-testid="button-more-about">More About Me <ArrowRight className="h-4 w-4" /></Link></div>
            <div className="mt-12 sm:mt-16"><Languages_ /></div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden bg-soft py-16 sm:py-24 md:py-36" aria-labelledby="why-heading">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chapter n="02" label="Why travel with Chin" />
              <h2 id="why-heading" data-reveal className="display mt-6 text-5xl text-jungle sm:text-7xl md:text-8xl">Good company<br />makes <span className="editorial normal-case tracking-normal text-ember">a great</span><br />journey.</h2>
              <div data-clip className="relative mt-12 hidden aspect-[3/4] max-w-sm overflow-hidden lg:block">
                <img src={img('images/viewpoint.jpg')} alt="Travellers at a mountain viewpoint" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7 lg:pt-24">
              {reasons.map((r, k) => (
                <li key={r.title} data-reveal className="group grid grid-cols-[auto_1fr] gap-4 sm:gap-6 border-t border-jungle/15 py-7 sm:py-10 last:border-b">
                  <span className="display text-5xl text-jungle/15 transition-colors group-hover:text-ember sm:text-6xl md:text-7xl">0{k + 1}</span>
                  <div>
                    <div className="flex items-center gap-2.5 sm:gap-3"><r.icon className="h-5 w-5 shrink-0 text-ember" strokeWidth={1.5} /><h3 className="display text-3xl text-jungle sm:text-4xl">{r.title}</h3></div>
                    <p className="mt-2.5 sm:mt-3 max-w-md text-sm sm:text-base leading-relaxed text-jungle/70">{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <TourShowcase />

      {/* INTERLUDE */}
      <section className="relative h-[78dvh] min-h-[480px] sm:h-[100dvh] sm:min-h-[560px] overflow-hidden bg-charcoal text-sand" aria-label="Interlude">
        <img data-parallax="12" src={img('images/ella-bridge.jpg')} alt="A train crossing the Nine Arch Bridge in the hills" loading="lazy" className="absolute inset-0 -top-[12%] h-[124%] w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/45" />
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-center px-5 md:px-10">
          <h2 data-reveal className="editorial max-w-4xl text-4xl leading-[1.06] sm:text-6xl md:text-[8rem]">The best stories<br /><span className="md:pl-32">happen along the way.</span></h2>
          <RouteLine className="mt-8 sm:mt-12 h-12 sm:h-16 w-full max-w-3xl" color="#D7AC62" />
        </div>
      </section>

      <DestinationExplorer />

      {/* REAL PEOPLE */}
      <section className="bg-soft py-16 sm:py-24 md:py-36" aria-labelledby="people-heading">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-6 sm:gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Chapter n="05" label="Real traveller experiences" />
              <h2 id="people-heading" data-reveal className="display mt-6 text-5xl text-jungle sm:text-7xl md:text-[8.5rem]">Real people.<br /><span className="text-ember">Unforgettable</span> journeys.</h2>
            </div>
            <p data-reveal className="md:col-span-4 md:col-start-9 text-jungle/70">Moments from the road — viewpoints, ocean terraces and long climbs into the sun.</p>
          </div>
          <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
            <figure className="col-span-2 md:col-span-6 md:row-span-2">
              <div data-clip className="img-zoom aspect-[4/5] overflow-hidden"><img src={img('images/viewpoint.jpg')} alt="Travellers standing at a mountain viewpoint" loading="lazy" className="h-full w-full object-cover" /></div>
              <figcaption className="hand mt-3 text-2xl text-jungle/70">Worth every step up.</figcaption>
            </figure>
            <figure className="md:col-span-3 md:mt-24">
              <div data-clip className="img-zoom aspect-[3/5] overflow-hidden"><img src={img('images/coastal-terrace.jpg')} alt="Ocean-facing seating under a wooden roof" loading="lazy" className="h-full w-full object-cover" /></div>
              <figcaption className="chapter mt-3 text-jungle/50">Ocean terrace</figcaption>
            </figure>
            <figure className="md:col-span-3">
              <div data-clip className="img-zoom aspect-[3/5] overflow-hidden"><img src={img('images/tower.jpg')} alt="Tall observation tower against sunlight" loading="lazy" className="h-full w-full object-cover" /></div>
              <figcaption className="chapter mt-3 text-jungle/50">Into the sun</figcaption>
            </figure>
            <div className="col-span-2 md:col-span-6 flex flex-col items-start justify-between gap-4 pt-4 sm:flex-row sm:items-end sm:gap-6 sm:pt-6">
              <p className="editorial text-2xl text-jungle md:text-3xl">Every trip leaves its own photographs.</p>
              <Link to="/gallery" className={`${btnPrimary} w-full sm:w-auto shrink-0`} data-testid="button-open-gallery">Open Gallery <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <ReviewsCarousel />
      <VehicleShowcase />

      {/* FAQ */}
      <section className="bg-sand py-16 sm:py-24 md:py-32" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-[1600px] gap-10 sm:gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Chapter n="07" label="Before you go" />
            <h2 id="faq-heading" data-reveal className="display mt-6 text-5xl text-jungle sm:text-7xl">Good<br />questions.</h2>
            <p className="hand mt-4 sm:mt-6 text-2xl text-ocean">Ask me anything else.</p>
            <Link to="/contact" className={`${btnGhostDark} mt-6 w-full sm:w-auto`}>Ask Chin</Link>
          </div>
          <div className="lg:col-span-8 text-jungle"><FaqList /></div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
