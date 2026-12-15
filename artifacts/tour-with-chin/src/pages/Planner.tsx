import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, ChevronDown, Download, Minus, Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import { business } from '@/config/business';
import { destBySlug, destinations } from '@/data/destinations';
import { interests } from '@/data/itinerarySuggestions';
import { tours } from '@/data/tours';
import { getPlannerStore, img, pad, setPlannerStore, useSeo } from '@/lib/site';
import { defaultState, generatePlan, orderRoute, tripDays, type PlanDay, type PlannerState } from '@/lib/itinerary';
import { exportItineraryPdf } from '@/lib/pdf';
import { buildWhatsappMessage } from '@/lib/whatsapp';
import LeafletMap from '@/components/site/LeafletMap';
import { DemoNotice, btnGhostDark, btnPrimary } from '@/components/site/Shell';
import { WhatsappPreview } from '@/components/site/Sections';

const STEPS = ['Travel dates', 'Who is travelling?', 'Your interests', 'Destinations', 'Travel style', 'Preferred language', 'Personalise', 'Your suggested journey'];
const PARTIES = ['Solo traveller', 'Couple', 'Honeymoon', 'Family', 'Friends', 'Group'];
const STYLES = [
  { id: 'Budget', note: 'Simple, value-focused choices.' },
  { id: 'Comfortable', note: 'Comfort without fuss.' },
  { id: 'Premium', note: 'A step up, with more space and polish.' },
  { id: 'Luxury', note: 'The finest stays and experiences you want.' },
];

type Stored = { state?: Partial<PlannerState>; days?: PlanDay[] };

function Tile({ active, onClick, children, testid }: { active: boolean; onClick: () => void; children: ReactNode; testid: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} data-testid={testid} className={`relative min-h-[56px] border px-4 py-3 text-left font-semibold transition-colors ${active ? 'border-ember bg-ember text-soft' : 'border-jungle/20 text-jungle hover:border-jungle'}`}>
      {children}
      {active && <Check className="absolute right-3 top-3 h-4 w-4" />}
    </button>
  );
}

function Counter({ label, value, min, onChange }: { label: string; value: number; min: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between border-b border-jungle/15 py-4">
      <span className="font-semibold">{label}</span>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid h-10 w-10 place-items-center border border-jungle/25" aria-label={`Fewer ${label}`} data-testid={`button-${label.toLowerCase()}-minus`}><Minus className="h-4 w-4" /></button>
        <span className="display w-8 text-center text-3xl" data-testid={`text-${label.toLowerCase()}`}>{value}</span>
        <button type="button" onClick={() => onChange(Math.min(30, value + 1))} className="grid h-10 w-10 place-items-center border border-jungle/25" aria-label={`More ${label}`} data-testid={`button-${label.toLowerCase()}-plus`}><Plus className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

const inputCls = 'w-full border-0 border-b border-jungle/25 bg-transparent px-0 py-3 text-lg focus:border-ember focus:outline-none';

export default function Planner() {
  useSeo('Plan Your Sri Lanka Trip – Interactive Planner', 'Build a custom Sri Lanka itinerary in eight steps: dates, travellers, interests, destinations, style and language. Download a PDF and send it to Chin.');
  const [params] = useSearchParams();
  const [s, setS] = useState<PlannerState>(defaultState);
  const [step, setStep] = useState(0);
  const [days, setDays] = useState<PlanDay[]>([]);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [newAct, setNewAct] = useState<Record<string, string>>({});
  const [pdfBusy, setPdfBusy] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const loaded = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);

  // load: tour prefill > saved store
  useEffect(() => {
    const stored = getPlannerStore<Stored>();
    let next: PlannerState = { ...defaultState, ...(stored?.state || {}) };
    const tour = tours.find((t) => t.slug === params.get('tour'));
    if (tour) next = { ...next, destinations: [...tour.route], flexible: true, flexibleDays: tour.days };
    setS(next);
    if (stored?.days?.length && !tour) setDays(stored.days);
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // autosave preferences (never contact details)
  useEffect(() => {
    if (!loaded.current) return;
    const cur = getPlannerStore<Stored>() || {};
    setPlannerStore({ ...cur, state: s });
  }, [s]);

  const up = <K extends keyof PlannerState>(k: K, v: PlannerState[K]) => setS((p) => ({ ...p, [k]: v }));
  const toggle = (k: 'interests' | 'destinations', v: string) => setS((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  const n = tripDays(s);
  const plan = useMemo(() => generatePlan(s), [s]);
  const dateError = !s.flexible && s.arrival && s.departure && n === 0 ? 'Departure must be on or after arrival.' : null;

  const goto = (k: number) => {
    if (k === 7 && (days.length === 0 || step !== 7)) setDays(plan.days);
    setStep(k);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const canNext = step === 0 ? (s.flexible ? s.flexibleDays > 0 : !!s.arrival && !!s.departure && !dateError) : step === 1 ? s.adults > 0 : true;

  const routeSlugs = step === 7 && days.length ? [...new Set(days.map((d) => d.dest))] : orderRoute(s.destinations.length ? s.destinations : []);
  const routePoints = routeSlugs.map((x) => destBySlug(x)!).filter(Boolean);
  const heroImg = destBySlug(routeSlugs[routeSlugs.length - 1] || '')?.image || interests.find((i) => i.id === s.interests[s.interests.length - 1])?.image || 'images/mountain-road.jpg';

  // itinerary editing
  const moveDay = (i: number, dir: number) => setDays((d) => { const c = [...d]; const j = i + dir; if (j < 0 || j >= c.length) return d; [c[i], c[j]] = [c[j], c[i]]; return c; });
  const removeDay = (i: number) => setDays((d) => d.filter((_, k) => k !== i));
  const editDay = (i: number, patch: Partial<PlanDay>) => setDays((d) => d.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const moveAct = (i: number, a: number, dir: number) => setDays((d) => d.map((x, k) => { if (k !== i) return x; const acts = [...x.activities]; const j = a + dir; if (j < 0 || j >= acts.length) return x; [acts[a], acts[j]] = [acts[j], acts[a]]; return { ...x, activities: acts }; }));
  const removeAct = (i: number, a: number) => setDays((d) => d.map((x, k) => (k === i ? { ...x, activities: x.activities.filter((_, q) => q !== a) } : x)));
  const addAct = (i: number, id: string) => {
    const t = (newAct[id] || '').trim();
    if (!t) return;
    setDays((d) => d.map((x, k) => (k === i ? { ...x, activities: [...x.activities, t] } : x)));
    setNewAct((m) => ({ ...m, [id]: '' }));
  };
  const regenerate = () => setDays(generatePlan(s).days);
  const toggleDestAndRegen = (slug: string) => {
    const next = { ...s, destinations: s.destinations.includes(slug) ? s.destinations.filter((x) => x !== slug) : [...s.destinations, slug] };
    setS(next);
    setDays(generatePlan(next).days);
  };
  const save = () => {
    setPlannerStore({ state: s, days });
    setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };
  const reset = () => {
    setS(defaultState);
    setDays([]);
    setStep(0);
    setPlannerStore({ state: defaultState });
  };
  const pdf = async () => {
    setPdfBusy(true);
    try { await exportItineraryPdf(s, days); } finally { setPdfBusy(false); }
  };

  const message = buildWhatsappMessage({
    arrival: s.flexible ? '' : s.arrival,
    departure: s.flexible ? '' : s.departure,
    travellers: `${s.adults} adult${s.adults !== 1 ? 's' : ''}${s.children ? `, ${s.children} child${s.children > 1 ? 'ren' : ''}` : ''} (${s.party})`,
    language: s.language,
    destinations: [...new Set(days.map((d) => destBySlug(d.dest)?.name))].join(', '),
    interests: s.interests.map((i) => interests.find((x) => x.id === i)?.label).join(', '),
    requests: [s.requests, s.preferences].filter(Boolean).join(' / '),
    extra: [`Trip length: about ${n} days${s.flexible ? ' (flexible dates)' : ''}`, `Travel style: ${s.style}`, s.pickup && `Pickup: ${s.pickup}`, s.dropoff && `Drop-off: ${s.dropoff}`, 'Draft plan:', ...days.map((d, k) => `Day ${k + 1}: ${d.title}`)].filter(Boolean).join('\n'),
  });

  return (
    <div className="bg-soft text-jungle">
      <section className="relative overflow-hidden bg-jungle pb-10 pt-28 text-sand sm:pb-14 sm:pt-32">
        <img src={img('images/viewpoint.jpg')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
          <p className="chapter text-sun">Interactive trip planner · 8 steps</p>
          <h1 className="display mt-4 sm:mt-5 text-[14vw] sm:text-[15vw] md:text-[9rem]">Let's build<br /><span className="text-ember">your adventure.</span></h1>
        </div>
      </section>

      {/* Mobile live trip summary toggle */}
      <div className="border-b border-sand/15 bg-jungle text-sand lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen((o) => !o)}
          aria-expanded={mobileSummaryOpen}
          data-testid="button-mobile-summary-toggle"
          className="flex w-full items-center justify-between px-5 py-3.5 text-left"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-sun">
            Trip Summary · {n > 0 ? `${n}d` : 'Dates'} · {s.adults + s.children} {s.adults + s.children === 1 ? 'guest' : 'guests'} · {routePoints.length || 'Auto'} stops
          </span>
          <ChevronDown className={`h-4 w-4 text-sand transition-transform ${mobileSummaryOpen ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence initial={false}>
          {mobileSummaryOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-sand/15">
              <div className="space-y-4 px-5 py-5 text-sm">
                <Row k="Dates" v={s.flexible ? `Flexible · about ${n} days` : s.arrival && s.departure && n ? `${s.arrival} → ${s.departure} · ${n} days` : '—'} />
                <Row k="Travellers" v={`${s.party} · ${s.adults} adult${s.adults !== 1 ? 's' : ''}${s.children ? ` · ${s.children} child${s.children > 1 ? 'ren' : ''}` : ''}`} />
                <Row k="Route" v={routePoints.length ? routePoints.map((p) => p.name).join(' → ') : 'Suggested from interests'} />
                <Row k="Style" v={`${s.style} · ${s.language}`} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div ref={topRef} className="scroll-mt-[72px]" />
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
        {/* LEFT */}
        <div className="px-5 py-8 sm:py-12 md:px-10 lg:col-span-7 lg:py-16">
          <nav aria-label="Planner steps" className="mb-8 sm:mb-10">
            <div className="flex items-center justify-between">
              <span className="chapter text-ember">Step {pad(step + 1)} / 08</span>
              <button onClick={reset} className="chapter inline-flex min-h-[36px] items-center gap-1 text-jungle/50 hover:text-ember" data-testid="button-planner-reset"><RotateCcw className="h-3 w-3" /> Start over</button>
            </div>
            <div className="mt-3 h-[2px] bg-jungle/10"><motion.div className="h-full origin-left bg-ember" animate={{ scaleX: (step + 1) / 8 }} transition={{ duration: 0.6 }} /></div>
            <ol className="no-scrollbar -mx-5 mt-4 flex gap-4 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              {STEPS.map((t, k) => (
                <li key={t}><button onClick={() => (k <= step || canNext ? goto(k) : null)} className={`chapter min-h-[36px] whitespace-nowrap ${k === step ? 'text-jungle' : 'text-jungle/40 hover:text-jungle'}`} data-testid={`button-step-${k + 1}`}>{pad(k + 1)} {t}</button></li>
              ))}
            </ol>
          </nav>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
              <h2 className="display text-4xl sm:text-6xl md:text-7xl">{STEPS[step]}</h2>

              {step === 0 && (
                <div className="mt-10 space-y-8">
                  <label className="flex cursor-pointer items-center gap-3 font-semibold">
                    <input type="checkbox" checked={s.flexible} onChange={(e) => up('flexible', e.target.checked)} className="h-5 w-5 accent-[#E8733F]" data-testid="checkbox-flexible" /> My dates are flexible
                  </label>
                  {s.flexible ? (
                    <div>
                      <label htmlFor="p-days" className="chapter text-jungle/60">Roughly how many days?</label>
                      <div className="mt-4 flex items-center gap-6">
                        <input id="p-days" type="range" min={1} max={21} value={s.flexibleDays} onChange={(e) => up('flexibleDays', Number(e.target.value))} className="flex-1 accent-[#E8733F]" data-testid="input-flexible-days" />
                        <span className="display text-5xl">{s.flexibleDays}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div><label htmlFor="p-arr" className="chapter text-jungle/60">Arrival date</label><input id="p-arr" type="date" min={new Date().toISOString().slice(0, 10)} value={s.arrival} onChange={(e) => up('arrival', e.target.value)} className={inputCls} data-testid="input-arrival" /></div>
                      <div><label htmlFor="p-dep" className="chapter text-jungle/60">Departure date</label><input id="p-dep" type="date" min={s.arrival || undefined} value={s.departure} onChange={(e) => up('departure', e.target.value)} className={inputCls} data-testid="input-departure" /></div>
                    </div>
                  )}
                  {dateError && <p className="font-semibold text-[#b84a1f]" role="alert">{dateError}</p>}
                  {n > 0 && !dateError && (s.flexible || (s.arrival && s.departure)) && <p className="editorial text-3xl" data-testid="text-trip-duration">That's {n} day{n > 1 ? 's' : ''} in Sri Lanka.</p>}
                </div>
              )}

              {step === 1 && (
                <div className="mt-10">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{PARTIES.map((p) => <Tile key={p} active={s.party === p} onClick={() => up('party', p)} testid={`tile-party-${p.split(' ')[0].toLowerCase()}`}>{p}</Tile>)}</div>
                  <div className="mt-8"><Counter label="Adults" value={s.adults} min={1} onChange={(v) => up('adults', v)} /><Counter label="Children" value={s.children} min={0} onChange={(v) => up('children', v)} /></div>
                </div>
              )}

              {step === 2 && (
                <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                  {interests.map((it) => {
                    const on = s.interests.includes(it.id);
                    return (
                      <button key={it.id} type="button" onClick={() => toggle('interests', it.id)} aria-pressed={on} className={`group relative aspect-[3/4] overflow-hidden text-left ${on ? 'ring-4 ring-ember ring-offset-2 ring-offset-soft' : ''}`} data-testid={`tile-interest-${it.id}`}>
                        <img src={img(it.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <span className={`absolute inset-0 transition-colors ${on ? 'bg-ember/45' : 'bg-gradient-to-t from-charcoal/85 to-transparent'}`} />
                        <span className="display absolute bottom-3 left-3 right-3 text-2xl text-sand">{it.label}</span>
                        {on && <Check className="absolute right-3 top-3 h-5 w-5 text-sand" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 3 && (
                <div className="mt-6">
                  <p className="text-jungle/70">Tap the map or the grid. Leave it empty and we will suggest a route from your interests.</p>
                  <LeafletMap points={destinations} activeSlug={null} onSelect={(x) => toggle('destinations', x)} className="mt-6 h-[320px] w-full border border-jungle/15 lg:hidden" />
                  <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {destinations.map((d) => {
                      const on = s.destinations.includes(d.slug);
                      return (
                        <button key={d.slug} type="button" onClick={() => toggle('destinations', d.slug)} aria-pressed={on} className={`group relative flex h-24 items-end overflow-hidden p-3 text-left ${on ? 'ring-4 ring-ember' : ''}`} data-testid={`tile-dest-${d.slug}`}>
                          <img src={img(d.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                          <span className={`absolute inset-0 ${on ? 'bg-ember/55' : 'bg-charcoal/50 group-hover:bg-charcoal/30'}`} />
                          <span className="display relative text-2xl text-sand">{d.name}</span>
                          {on && <Check className="absolute right-2 top-2 h-4 w-4 text-sand" />}
                        </button>
                      );
                    })}
                  </div>
                  {plan.warning && s.destinations.length > 0 && <Warning text={plan.warning} />}
                </div>
              )}

              {step === 4 && (
                <div className="mt-10 grid gap-2 sm:grid-cols-2">
                  {STYLES.map((st) => <Tile key={st.id} active={s.style === st.id} onClick={() => up('style', st.id)} testid={`tile-style-${st.id.toLowerCase()}`}><span className="display block text-3xl">{st.id}</span><span className="text-sm font-normal opacity-80">{st.note}</span></Tile>)}
                </div>
              )}

              {step === 5 && (
                <div className="mt-10 grid gap-2 sm:grid-cols-2">
                  {business.spokenLanguages.map((l) => <Tile key={l.name} active={s.language === l.name} onClick={() => up('language', l.name)} testid={`tile-lang-${l.name.toLowerCase()}`}><span className="block text-2xl" dir={l.dir}>{l.native}</span><span className="chapter">{l.name}</span></Tile>)}
                </div>
              )}

              {step === 6 && (
                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div><label htmlFor="p-pick" className="chapter text-jungle/60">Pickup location</label><input id="p-pick" value={s.pickup} onChange={(e) => up('pickup', e.target.value)} placeholder="e.g. Colombo airport, Kandy hotel" className={inputCls} data-testid="input-pickup" /></div>
                  <div><label htmlFor="p-drop" className="chapter text-jungle/60">Drop-off location</label><input id="p-drop" value={s.dropoff} onChange={(e) => up('dropoff', e.target.value)} placeholder="e.g. Colombo airport" className={inputCls} data-testid="input-dropoff" /></div>
                  <div className="sm:col-span-2"><label htmlFor="p-req" className="chapter text-jungle/60">Special requests</label><textarea id="p-req" rows={3} value={s.requests} onChange={(e) => up('requests', e.target.value)} placeholder="Anniversary, dietary needs, mobility, a place you have dreamed of..." className={`${inputCls} resize-none`} data-testid="input-requests" /></div>
                  <div className="sm:col-span-2"><label htmlFor="p-pref" className="chapter text-jungle/60">Additional preferences</label><textarea id="p-pref" rows={2} value={s.preferences} onChange={(e) => up('preferences', e.target.value)} placeholder="Early starts or slow mornings? Busy or quiet places?" className={`${inputCls} resize-none`} data-testid="input-preferences" /></div>
                </div>
              )}

              {step === 7 && (
                <div className="mt-8">
                  <DemoNotice>Sample itinerary generated in your browser. Your final route, timings and inclusions will be confirmed with Chin. No reservation has been made.</DemoNotice>
                  {plan.warning && <Warning text={plan.warning} />}
                  <dl className="mt-8 grid grid-cols-2 gap-px bg-jungle/15 sm:grid-cols-4">
                    {[['Duration', `${n} days`], ['Travellers', `${s.adults + s.children} · ${s.party}`], ['Style', s.style], ['Language', s.language]].map(([k, v]) => (
                      <div key={k} className="bg-soft p-4"><dt className="chapter text-jungle/50">{k}</dt><dd className="display mt-1 text-2xl">{v}</dd></div>
                    ))}
                  </dl>
                  {s.interests.length > 0 && <p className="mt-4 text-sm text-jungle/70">Interests: {s.interests.map((i) => interests.find((x) => x.id === i)?.label).join(', ')}</p>}

                  <div className="mt-8">
                    <p className="chapter text-jungle/60">Destinations — add or remove (rebuilds the plan)</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {destinations.map((d) => {
                        const on = days.some((x) => x.dest === d.slug);
                        return <button key={d.slug} onClick={() => toggleDestAndRegen(d.slug)} className={`inline-flex min-h-[36px] items-center gap-1.5 border px-3 text-[13px] font-bold ${on ? 'border-jungle bg-jungle text-sand' : 'border-jungle/20 text-jungle/70 hover:border-jungle'}`} data-testid={`chip-dest-${d.slug}`}>{on ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}{d.name}</button>;
                      })}
                    </div>
                  </div>

                  <ol className="relative mt-10 border-l border-jungle/15 pl-6 md:pl-10">
                    {days.map((d, i) => (
                      <motion.li layout key={d.id} className="relative mb-8" data-testid={`card-plan-day-${i + 1}`}>
                        <span className="absolute -left-[33px] top-3 h-4 w-4 rounded-full border-2 border-ember bg-soft md:-left-[49px]" />
                        <div className="flex flex-wrap items-start gap-3">
                          <span className="display text-4xl text-ember">{pad(i + 1)}</span>
                          <div className="min-w-0 flex-1">
                            <input value={d.title} onChange={(e) => editDay(i, { title: e.target.value })} aria-label={`Day ${i + 1} title`} className="display w-full border-0 border-b border-transparent bg-transparent p-0 text-3xl hover:border-jungle/20 focus:border-ember focus:outline-none" />
                            <p className="chapter text-jungle/50">{destBySlug(d.dest)?.name}</p>
                            {d.travel && <p className="mt-1 text-sm text-ocean">{d.travel}</p>}
                          </div>
                          <div className="flex gap-1">
                            <IconBtn label="Move day up" onClick={() => moveDay(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
                            <IconBtn label="Move day down" onClick={() => moveDay(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
                            <IconBtn label="Remove day" onClick={() => removeDay(i)}><Trash2 className="h-4 w-4" /></IconBtn>
                          </div>
                        </div>
                        <ul className="mt-3 space-y-1">
                          {d.activities.map((a, k) => (
                            <li key={`${a}-${k}`} className="group flex items-center gap-2 border-b border-jungle/10 py-2 text-[15px]">
                              <span className="h-px w-4 shrink-0 bg-ember" />
                              <span className="flex-1">{a}</span>
                              <button onClick={() => moveAct(i, k, -1)} aria-label="Move activity up" className="p-1 text-jungle/40 hover:text-jungle"><ArrowUp className="h-3.5 w-3.5" /></button>
                              <button onClick={() => moveAct(i, k, 1)} aria-label="Move activity down" className="p-1 text-jungle/40 hover:text-jungle"><ArrowDown className="h-3.5 w-3.5" /></button>
                              <button onClick={() => removeAct(i, k)} aria-label="Remove activity" className="p-1 text-jungle/40 hover:text-[#b84a1f]"><X className="h-3.5 w-3.5" /></button>
                            </li>
                          ))}
                        </ul>
                        <form onSubmit={(e) => { e.preventDefault(); addAct(i, d.id); }} className="mt-2 flex gap-2">
                          <input value={newAct[d.id] || ''} onChange={(e) => setNewAct((m) => ({ ...m, [d.id]: e.target.value }))} placeholder="Add an activity" aria-label={`Add activity to day ${i + 1}`} className="flex-1 border-0 border-b border-dashed border-jungle/25 bg-transparent py-1.5 text-sm focus:border-ember focus:outline-none" />
                          <button type="submit" className="chapter text-ember">Add</button>
                        </form>
                      </motion.li>
                    ))}
                    {days.length === 0 && <p className="text-jungle/60">No days left. <button onClick={regenerate} className="font-semibold text-ember underline">Rebuild the plan</button></p>}
                  </ol>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <button onClick={save} className={btnGhostDark} data-testid="button-save-plan">{savedAt ? <><Check className="h-4 w-4 text-ember" /> Saved {savedAt}</> : <><Save className="h-4 w-4" /> Save Trip</>}</button>
                    <button onClick={pdf} disabled={pdfBusy || !days.length} className={`${btnPrimary} disabled:opacity-60`} data-testid="button-download-pdf"><Download className="h-4 w-4" /> {pdfBusy ? 'Preparing…' : 'Download PDF'}</button>
                    <button onClick={() => window.print()} className={btnGhostDark} data-testid="button-print">Print</button>
                    <button onClick={regenerate} className={btnGhostDark} data-testid="button-regenerate"><RotateCcw className="h-4 w-4" /> Rebuild</button>
                  </div>
                  <p className="mt-3 text-xs text-jungle/50">Saving keeps your trip preferences in this browser only.</p>

                  <div className="mt-12">
                    <p className="chapter mb-4 text-jungle/60">Prepare a WhatsApp enquiry</p>
                    <WhatsappPreview message={message} />
                    <p className="mt-3 text-sm text-jungle/60">Prefer a form? <Link to="/contact" className="font-semibold text-ember underline">Go to the contact page</Link>.</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-14 flex items-center justify-between border-t border-jungle/15 pt-6">
            <button onClick={() => goto(step - 1)} disabled={step === 0} className="inline-flex min-h-[48px] items-center gap-2 font-bold disabled:opacity-30" data-testid="button-planner-back"><ArrowLeft className="h-4 w-4" /> Back</button>
            {step < 7 && (
              <button onClick={() => canNext && goto(step + 1)} disabled={!canNext} className={`${btnPrimary} disabled:opacity-40`} data-testid="button-planner-next">
                {step === 6 ? 'Build My Journey' : 'Continue'} <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <aside className="bg-jungle text-sand lg:col-span-5">
          <div className="lg:sticky lg:top-[72px] lg:max-h-[calc(100dvh-72px)] lg:overflow-y-auto">
            <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.img key={heroImg} src={img(heroImg)} alt="" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }} className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-jungle to-transparent" />
              <p className="hand absolute bottom-3 left-5 text-3xl">Your trip, so far</p>
            </div>
            <div className="space-y-5 p-6 md:p-8">
              <Row k="Dates" v={s.flexible ? `Flexible · about ${n} days` : s.arrival && s.departure && n ? `${s.arrival} → ${s.departure} · ${n} days` : '—'} />
              <Row k="Travellers" v={`${s.party} · ${s.adults} adult${s.adults !== 1 ? 's' : ''}${s.children ? ` · ${s.children} child${s.children > 1 ? 'ren' : ''}` : ''}`} />
              <Row k="Interests" v={s.interests.length ? s.interests.map((i) => interests.find((x) => x.id === i)?.label).join(', ') : '—'} />
              <Row k="Route" v={routePoints.length ? routePoints.map((p) => p.name).join(' → ') : 'Suggested from interests'} />
              <Row k="Style · Language" v={`${s.style} · ${s.language}`} />
              {s.destinations.length > 0 && step < 7 && (
                <p className="chapter text-sun">Pace: {plan.pace}{plan.dropped.length ? ` · ${plan.dropped.length} won't fit` : ''}</p>
              )}
            </div>
            <LeafletMap points={routePoints} route numbered className="h-[300px] w-full lg:h-[340px]" />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 border-b border-sand/10 pb-4">
      <span className="chapter text-sand/50">{k}</span>
      <span className="font-semibold text-sand/90">{v}</span>
    </div>
  );
}
function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return <button type="button" onClick={onClick} aria-label={label} title={label} className="grid h-9 w-9 place-items-center border border-jungle/20 hover:bg-jungle hover:text-sand">{children}</button>;
}
function Warning({ text }: { text: string }) {
  return (
    <div className="mt-6 flex gap-3 border-l-2 border-ember bg-ember/10 p-4 text-sm leading-relaxed" role="status" data-testid="text-pacing-warning">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-ember" /> {text}
    </div>
  );
}
