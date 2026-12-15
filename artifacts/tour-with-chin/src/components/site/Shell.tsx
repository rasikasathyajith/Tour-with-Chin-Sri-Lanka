import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { business, isValidWhatsapp } from '@/config/business';
import { tours } from '@/data/tours';
import { destinations } from '@/data/destinations';
import { img } from '@/lib/site';
import { lenisRef } from '@/lib/motion';
import { whatsappLink } from '@/lib/whatsapp';
import { IslandMark, Logo } from './Brand';

const NAV = [
  { to: '/about', label: 'Meet Chin' },
  { to: '/tours', label: 'Tours' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reviews', label: 'Reviews' },
];

export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: MouseEvent<HTMLSpanElement>) => {
    if (!ref.current || !window.matchMedia('(pointer: fine)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.22;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <span ref={ref} onMouseMove={move} onMouseLeave={leave} className={`inline-block transition-transform duration-300 ease-out ${className}`}>
      {children}
    </span>
  );
}

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 bg-ember text-soft px-6 py-3.5 text-sm font-bold tracking-wide hover:bg-[#d4622f] transition-colors min-h-[48px]';
export const btnGhostLight =
  'inline-flex items-center justify-center gap-2 border border-sand/50 text-sand px-6 py-3.5 text-sm font-bold tracking-wide hover:bg-sand hover:text-jungle transition-colors min-h-[48px]';
export const btnGhostDark =
  'inline-flex items-center justify-center gap-2 border border-jungle/30 text-jungle px-6 py-3.5 text-sm font-bold tracking-wide hover:bg-jungle hover:text-sand transition-colors min-h-[48px]';

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'bg-charcoal/95 backdrop-blur-sm border-b border-sand/10' : 'bg-gradient-to-b from-charcoal/50 to-transparent'}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 md:px-10">
          <Link to="/" aria-label="Tour with Chin home" data-testid="link-home">
            <Logo className="h-9 w-auto md:h-10" />
          </Link>
          <nav aria-label="Main" className="hidden lg:flex items-center gap-9">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="u-link text-[13px] font-semibold tracking-wide text-sand/90 hover:text-sand" data-testid={`link-nav-${n.label.toLowerCase().replace(/\s/g, '-')}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/plan-your-trip" className="inline-flex min-h-[38px] items-center gap-1.5 bg-ember px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-soft hover:bg-[#d4622f] transition-colors sm:hidden" data-testid="button-nav-plan-mobile">
              Plan <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <div className="hidden sm:block">
              <Magnetic>
                <Link to="/plan-your-trip" className={`${btnPrimary} !py-2.5 !min-h-[42px]`} data-testid="button-nav-plan">
                  Plan My Trip <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </div>
            <button onClick={() => setOpen(true)} className="lg:hidden grid h-11 w-11 shrink-0 place-items-center text-sand" aria-label="Open menu" data-testid="button-menu-open">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-jungle text-sand overflow-y-auto"
            initial={{ clipPath: 'circle(0% at 95% 4%)' }}
            animate={{ clipPath: 'circle(150% at 95% 4%)' }}
            exit={{ clipPath: 'circle(0% at 95% 4%)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <img src={img('images/tea-hills.jpg')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-jungle via-jungle/80 to-jungle/40" />
            <div className="relative flex min-h-[100dvh] flex-col px-6 pb-10">
              <div className="flex h-[72px] items-center justify-between">
                <Logo className="h-9 w-auto" />
                <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center border border-sand/30" aria-label="Close menu" data-testid="button-menu-close">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-0.5 sm:mt-10 sm:gap-1" aria-label="Mobile">
                {[{ to: '/', label: 'Home' }, ...NAV, { to: '/plan-your-trip', label: 'Plan My Trip' }, { to: '/contact', label: 'Contact' }].map((n, i) => (
                  <motion.div key={n.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.04, duration: 0.55 }}>
                    <Link to={n.to} className="group flex items-baseline gap-4 py-1">
                      <span className="chapter text-ember">{String(i + 1).padStart(2, '0')}</span>
                      <span className="display text-[10.5vw] sm:text-7xl group-hover:text-ember transition-colors">{n.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto pt-8 space-y-5">
                {whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.") && (
                  <a
                    href={whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.")!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnPrimary} w-full justify-between`}
                    data-testid="button-mobile-menu-whatsapp"
                  >
                    <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp Chin ({business.whatsappNumber})</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <div className="flex items-end justify-between">
                  <p className="hand text-2xl text-sun">Let's find your road.</p>
                  <IslandMark className="h-20 w-auto sm:h-24" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div ref={bar} className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-ember" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />;
}

export function Footer() {
  const toTop = () => (lenisRef.current ? lenisRef.current.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }));
  const directWa = whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.");
  const contacts = [
    directWa && { label: `WhatsApp: ${business.whatsappNumber}`, href: directWa, external: true },
    business.email && { label: business.email, href: `mailto:${business.email}`, external: false },
    business.phoneNumber && { label: business.phoneNumber, href: `tel:${business.phoneNumber}`, external: false },
    business.instagramUrl && { label: 'Instagram', href: business.instagramUrl, external: true },
    business.facebookUrl && { label: 'Facebook', href: business.facebookUrl, external: true },
  ].filter(Boolean) as { label: string; href: string; external: boolean }[];

  return (
    <footer className="relative bg-jungle text-sand overflow-hidden">
      <svg className="absolute -right-20 top-10 h-[120%] w-auto opacity-[0.06]" viewBox="0 0 200 300" aria-hidden="true">
        <path d="M86 14 C76 16 68 24 74 34 C80 44 92 52 98 66 C110 88 130 108 145 136 C160 164 171 194 167 224 C163 254 141 277 112 283 C84 289 61 278 51 255 C41 231 39 203 43 175 C47 145 55 118 67 96 C75 80 82 64 78 50 C74 40 66 32 68 24 C71 16 80 12 86 14 Z" fill="#F4EFE5" />
      </svg>
      <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-sand/70 leading-relaxed">
              Personal tour guiding, driving and bespoke travel from Kandy. Hidden gems, cultural heritage and authentic Sri Lankan adventures, shaped around you.
            </p>
            <p className="chapter mt-6 text-sun">{business.location}</p>
            <p className="mt-4 text-sm text-sand/60">Spoken languages: {business.spokenLanguages.map((l) => l.name).join(' · ')}</p>
          </div>
          <div className="md:col-span-2">
            <h3 className="chapter text-sand/50 mb-5">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {[...NAV, { to: '/plan-your-trip', label: 'Plan My Trip' }, { to: '/contact', label: 'Contact' }].map((n) => (
                <li key={n.to}><Link className="hover:text-ember" to={n.to}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="chapter text-sand/50 mb-5">Tour Collections</h3>
            <ul className="space-y-2.5 text-sm">
              {tours.map((t) => (
                <li key={t.slug}><Link className="hover:text-ember" to={`/tours/${t.slug}`}>{t.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="chapter text-sand/50 mb-5">Destinations</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {destinations.map((d) => (
                <li key={d.slug}><Link className="hover:text-ember" to={`/destinations/${d.slug}`}>{d.name}</Link></li>
              ))}
            </ul>
            <a href={business.tripadvisorUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sun hover:text-ember" data-testid="link-footer-tripadvisor">
              Tour with Chin on Tripadvisor <ArrowUpRight className="h-4 w-4" />
            </a>
            {contacts.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm">
                {contacts.map((c) => (
                  <li key={c.href}>
                    <a
                      className="inline-flex items-center gap-1.5 hover:text-ember"
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {c.label}
                      {c.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-sand/15 pt-6 text-xs text-sand/50 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {business.businessName}</p>
            <p>
              Website designed by{' '}
              {business.agencyWebsite ? <a className="underline hover:text-ember" href={business.agencyWebsite} target="_blank" rel="noopener noreferrer">{business.agencyName}</a> : business.agencyName}
            </p>
            {business.demoMode && <p className="text-sun/80">Prototype for demonstration. Sample itineraries only; no bookings are made through this site.</p>}
          </div>
          <button onClick={toTop} className="inline-flex items-center gap-3 self-start text-sand/80 hover:text-ember" data-testid="button-back-to-top">
            <span className="chapter">Back to top</span>
            <span className="grid h-11 w-11 place-items-center border border-sand/30"><ArrowUp className="h-4 w-4" /></span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const t = setTimeout(() => doneRef.current(), 1750);
    return () => clearTimeout(t);
  }, []);
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-jungle text-sand"
      initial={{ opacity: 1 }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.65, ease: [0.7, 0, 0.2, 1] }}
      aria-hidden="true"
    >
      <IslandMark draw duration={0.95} className="h-[34vh] max-h-72 w-auto" />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.5 }} className="mt-6">
        <Logo className="h-11 w-auto" />
      </motion.div>
      <motion.p initial={{ opacity: 0, letterSpacing: '0.1em' }} animate={{ opacity: 1, letterSpacing: '0.5em' }} transition={{ delay: 1.0, duration: 0.7 }} className="chapter mt-5 text-ember">
        The journey begins
      </motion.p>
    </motion.div>
  );
}

export function DemoNotice({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-3 border-l-2 border-sun bg-sun/10 px-4 py-3 text-sm leading-relaxed ${className}`} data-testid="text-sample-notice">
      {children}
    </p>
  );
}

export function PageHero({ image, chapter, title, sub, children, height = 'min-h-[60dvh] md:min-h-[78dvh]' }: { image: string; chapter: string; title: ReactNode; sub?: ReactNode; children?: ReactNode; height?: string }) {
  return (
    <section className={`relative ${height} flex items-end overflow-hidden bg-charcoal text-sand`}>
      <div className="absolute inset-0 overflow-hidden">
        <img data-parallax="8" src={img(image)} alt="" className="absolute inset-0 h-[120%] w-full object-cover -top-[10%]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/30" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 md:px-10 pb-10 pt-28 md:pb-16 md:pt-32">
        <p className="chapter text-sun mb-4 md:mb-6">{chapter}</p>
        <motion.h1 initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.2, 0.7, 0.1, 1] }} className="display text-[13.5vw] sm:text-[13vw] lg:text-[10rem] max-w-6xl">
          {title}
        </motion.h1>
        {sub && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-4 md:mt-6 max-w-xl text-base md:text-lg text-sand/85">{sub}</motion.div>}
        {children}
      </div>
    </section>
  );
}

export function FloatingWhatsapp() {
  const { pathname } = useLocation();
  if (!isValidWhatsapp(business.whatsappNumber)) return null;
  const href = whatsappLink("Hello Chin! I'm interested in planning a trip to Sri Lanka.");
  if (!href) return null;
  const onTourDetail = /^\/tours\/[^/]+/.test(pathname);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact Chin on WhatsApp at ${business.whatsappNumber}`}
      data-testid="button-floating-whatsapp"
      className={`group fixed right-4 z-40 inline-flex items-center gap-2.5 border border-sand/20 bg-jungle px-3.5 py-2.5 text-sand shadow-lg transition-all duration-300 hover:border-ember hover:bg-ember hover:text-soft sm:gap-3 md:bottom-8 md:right-8 md:px-5 md:py-3 ${onTourDetail ? 'bottom-[84px] lg:bottom-8' : 'bottom-5'}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-ember group-hover:text-soft" />
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] sm:text-xs sm:tracking-[0.16em]">WhatsApp<span className="hidden sm:inline"> Chin</span></span>
    </a>
  );
}

export function useSavedTours() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const read = () => {
      try { setSaved(JSON.parse(localStorage.getItem('twc-saved-tours') || '[]')); } catch { setSaved([]); }
    };
    read();
    window.addEventListener('twc-saved', read);
    window.addEventListener('storage', read);
    return () => {
      window.removeEventListener('twc-saved', read);
      window.removeEventListener('storage', read);
    };
  }, []);
  return saved;
}
