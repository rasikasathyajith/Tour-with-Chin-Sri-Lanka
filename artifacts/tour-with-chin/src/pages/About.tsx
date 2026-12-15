import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { business } from '@/config/business';
import { img, useSeo } from '@/lib/site';
import { useReveals } from '@/lib/motion';
import { Chapter, RouteLine } from '@/components/site/Brand';
import { PageHero, btnGhostDark, btnPrimary } from '@/components/site/Shell';
import { FinalCta, VehicleShowcase } from '@/components/site/Sections';
import { GuidePortrait, Languages_ } from './Home';

const themes = ['Friendly personality', 'Professional service', 'Local knowledge', 'Memorable experiences', 'Personal attention', 'Honeymoon support', 'Going the extra mile', 'Great for first-timers'];

const steps = [
  { n: '01', t: 'Tell me what you love', b: 'Dates, who is travelling, what you want to feel. The planner or a quick message is enough to start.' },
  { n: '02', t: 'We shape the route', b: 'I suggest a realistic route and pace, and we adjust it together until it feels right.' },
  { n: '03', t: 'Hit the road', b: 'Then we go — with time for the detours, the roadside snacks and the views that were not on the plan.' },
];

export default function About() {
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  useSeo('Meet Chin, Your Kandy Tour Guide', 'Meet Chin, a Kandy-based Sri Lanka tour guide and driver speaking English, Arabic, Hindi, Sinhala and Tamil. Personal, private journeys around the island.');
  return (
    <div ref={root}>
      <PageHero image="images/mountain-road.jpg" chapter="Meet Chin · Kandy, Sri Lanka" title={<>A local<br /><span className="text-ember">who knows</span> the way.</>} sub={<span className="editorial text-2xl">Hidden gems, cultural heritage and authentic adventures — shared with good company.</span>} />

      <section className="bg-sand py-24 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5"><GuidePortrait className="max-w-md lg:sticky lg:top-28" /></div>
          <div className="lg:col-span-6 lg:col-start-7 text-jungle">
            <Chapter n="01" label="Hello" />
            <h2 data-reveal className="display mt-8 text-8xl md:text-9xl">Hi, I'm Chin.</h2>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-jungle/80">
              <p data-reveal>I'm based in Kandy, and I love introducing travellers to the landscapes, stories and everyday moments that make Sri Lanka special.</p>
              <p data-reveal>Some people come for the ancient cities. Some come for leopards and elephants, for mountain trails, or for quiet days beside the ocean. Most come for a bit of everything — and that is where a good local guide makes the difference.</p>
              <p data-reveal>I guide, I drive, and I help you plan. Tell me what you love, and let's build a journey around it.</p>
            </div>
            <p data-reveal className="editorial mt-10 text-3xl text-ocean">"Let me show you the Sri Lanka I know."</p>
            <div className="mt-16"><Languages_ /></div>
          </div>
        </div>
      </section>

      <section className="bg-jungle py-24 text-sand md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Chapter n="02" label="What travellers mention" light />
          <h2 data-reveal className="display mt-6 max-w-4xl text-6xl md:text-8xl">In their words, <span className="editorial normal-case tracking-normal text-sun">not mine.</span></h2>
          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4">
            {themes.map((t, k) => <li key={t} data-reveal data-delay={k * 0.05} className="display text-3xl text-sand/80 md:text-5xl"><span className="text-ember">/</span> {t}</li>)}
          </ul>
          <p className="mt-12 max-w-xl text-sand/60">Themes drawn from genuine Tripadvisor reviews.</p>
          <a href={business.tripadvisorUrl} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-6`} data-testid="link-about-tripadvisor">Read Reviews on Tripadvisor <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="bg-soft py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 text-jungle">
          <Chapter n="03" label="How it works" />
          <RouteLine className="mt-10 hidden h-16 w-full md:block" />
          <div className="mt-6 grid gap-12 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} data-reveal>
                <span className="display text-8xl text-ember">{s.n}</span>
                <h3 className="display mt-2 text-4xl">{s.t}</h3>
                <p className="mt-3 text-jungle/70 leading-relaxed">{s.b}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap gap-3">
            <Link to="/plan-your-trip" className={btnPrimary}>Start Planning <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/tours" className={btnGhostDark}>Browse Sample Tours</Link>
          </div>
        </div>
      </section>

      <section className="relative h-[70dvh] overflow-hidden">
        <img data-parallax="10" src={img('images/tea-hills.jpg')} alt="Misty tea plantations" loading="lazy" className="absolute inset-0 -top-[10%] h-[120%] w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/35" />
        <p className="hand absolute bottom-10 right-8 text-4xl text-sand md:text-5xl">Home is up here.</p>
      </section>

      <VehicleShowcase />
      <FinalCta />
    </div>
  );
}
