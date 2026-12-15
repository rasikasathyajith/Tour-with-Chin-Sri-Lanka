import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { useSeo } from '@/lib/site';
import { ISLAND_PATH } from '@/components/site/Brand';
import { btnGhostLight, btnPrimary } from '@/components/site/Shell';

export default function NotFound() {
  useSeo('Off the map', 'This page could not be found.');
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-jungle text-sand">
      <svg viewBox="0 0 200 300" className="absolute -right-10 top-1/2 h-[90%] -translate-y-1/2 opacity-20 md:right-10" aria-hidden="true">
        <path d={ISLAND_PATH} fill="none" stroke="#F4EFE5" strokeWidth="1" />
        <path d="M60 190 C80 170 70 140 100 130 C130 120 120 90 160 70 C180 60 190 40 200 20" fill="none" stroke="#E8733F" strokeWidth="1.5" className="route-flow" />
      </svg>
      <div className="relative mx-auto w-full max-w-[1600px] px-5 md:px-10">
        <p className="chapter flex items-center gap-3 text-sun"><Compass className="h-4 w-4" /> Error 404</p>
        <h1 className="display mt-6 text-[24vw] md:text-[14rem]">Off the<br /><span className="text-ember">map.</span></h1>
        <p className="editorial mt-4 max-w-lg text-3xl">Even the best guides take a wrong turn sometimes.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className={btnPrimary} data-testid="link-404-home">Back to the start <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/destinations" className={btnGhostLight}>Explore destinations</Link>
        </div>
      </div>
    </section>
  );
}
