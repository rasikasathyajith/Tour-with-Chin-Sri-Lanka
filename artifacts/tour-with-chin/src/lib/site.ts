import { useEffect } from 'react';
import { business } from '@/config/business';

export const img = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
export const pad = (n: number) => String(n).padStart(2, '0');

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo(title: string, description: string) {
  useEffect(() => {
    const full = `${title} | Tour with Chin – Sri Lanka`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('name', 'robots', business.allowIndexing ? 'index, follow' : 'noindex, nofollow');
  }, [title, description]);
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- localStorage: saved tours + planner preferences ONLY ---------- */
const SAVED_KEY = 'twc-saved-tours';
const PLANNER_KEY = 'twc-planner-v1';

export function getSavedTours(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
  } catch {
    return [];
  }
}
export function toggleSavedTour(slug: string) {
  const cur = getSavedTours();
  const next = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
  localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('twc-saved'));
  return next;
}

export function getPlannerStore<T>(): T | null {
  try {
    const raw = localStorage.getItem(PLANNER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
export function setPlannerStore(value: unknown) {
  localStorage.setItem(PLANNER_KEY, JSON.stringify(value));
}
export function addDestinationToTrip(slug: string) {
  const cur = getPlannerStore<{ state?: { destinations?: string[] } }>() || {};
  const state = cur.state || {};
  const dests = state.destinations || [];
  if (!dests.includes(slug)) dests.push(slug);
  setPlannerStore({ ...cur, state: { ...state, destinations: dests } });
  window.dispatchEvent(new Event('twc-trip'));
}
export function getTripDestinations(): string[] {
  return getPlannerStore<{ state?: { destinations?: string[] } }>()?.state?.destinations || [];
}
