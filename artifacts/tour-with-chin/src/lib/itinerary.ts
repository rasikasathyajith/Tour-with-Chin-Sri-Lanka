import { activityPool, interests as interestList, lingerWeight, routeOrder } from '@/data/itinerarySuggestions';
import { destBySlug } from '@/data/destinations';

export interface PlannerState {
  arrival: string;
  departure: string;
  flexible: boolean;
  flexibleDays: number;
  party: string;
  adults: number;
  children: number;
  interests: string[];
  destinations: string[];
  style: string;
  language: string;
  pickup: string;
  dropoff: string;
  requests: string;
  preferences: string;
}

export interface PlanDay {
  id: string;
  dest: string;
  title: string;
  travel?: string;
  activities: string[];
}

export const defaultState: PlannerState = {
  arrival: '', departure: '', flexible: false, flexibleDays: 7,
  party: 'Couple', adults: 2, children: 0,
  interests: [], destinations: [], style: 'Comfortable', language: 'English',
  pickup: '', dropoff: '', requests: '', preferences: '',
};

export function tripDays(s: PlannerState): number {
  if (s.flexible || !s.arrival || !s.departure) return Math.max(1, Math.min(30, s.flexibleDays || 1));
  const a = new Date(s.arrival + 'T00:00:00').getTime();
  const d = new Date(s.departure + 'T00:00:00').getTime();
  if (isNaN(a) || isNaN(d) || d < a) return 0;
  return Math.min(30, Math.round((d - a) / 86400000) + 1);
}

export function orderRoute(slugs: string[]) {
  return [...slugs].sort((a, b) => routeOrder.indexOf(a) - routeOrder.indexOf(b));
}

export function suggestFromInterests(ints: string[]): string[] {
  const set = new Set<string>();
  ints.forEach((id) => interestList.find((x) => x.id === id)?.dests.forEach((d) => set.add(d)));
  if (set.size === 0) ['kandy', 'sigiriya', 'ella', 'mirissa'].forEach((d) => set.add(d));
  set.add('kandy');
  return orderRoute([...set]);
}

export interface PlanResult {
  days: PlanDay[];
  used: string[];
  dropped: string[];
  warning: string | null;
  pace: 'relaxed' | 'balanced' | 'brisk';
}

/** Far-flung stops cost extra time; a realistic maximum is roughly one new base per 1.5 days. */
export function generatePlan(s: PlannerState): PlanResult {
  const total = tripDays(s) || 1;
  const chosen = orderRoute(s.destinations.length ? s.destinations : suggestFromInterests(s.interests));
  const capacity = Math.max(1, Math.floor((total + 1) / 1.5));
  let used = chosen;
  let dropped: string[] = [];
  if (chosen.length > capacity) {
    // keep the stops that best match interests, then re-order geographically
    const score = (slug: string) =>
      (activityPool[slug] || []).filter((a) => a.tags.some((t) => s.interests.includes(t))).length + (slug === 'kandy' ? 2 : 0);
    const ranked = [...chosen].sort((a, b) => score(b) - score(a));
    used = orderRoute(ranked.slice(0, capacity));
    dropped = chosen.filter((c) => !used.includes(c));
  }

  // allocate days
  const alloc: Record<string, number> = {};
  used.forEach((d) => (alloc[d] = 1));
  let remaining = total - used.length;
  const relax = s.interests.includes('relaxation') || s.interests.includes('beaches');
  const weighted = [...used].sort((a, b) => {
    const wa = (lingerWeight[a] || 1) + (relax && ['mirissa', 'galle', 'trincomalee'].includes(a) ? 2 : 0);
    const wb = (lingerWeight[b] || 1) + (relax && ['mirissa', 'galle', 'trincomalee'].includes(b) ? 2 : 0);
    return wb - wa;
  });
  let k = 0;
  while (remaining > 0 && weighted.length) {
    alloc[weighted[k % weighted.length]]++;
    remaining--;
    k++;
  }

  const days: PlanDay[] = [];
  used.forEach((slug, idx) => {
    const pool = activityPool[slug] || [];
    const sorted = [...pool].sort((a, b) => {
      const sa = a.tags.filter((t) => s.interests.includes(t)).length;
      const sb = b.tags.filter((t) => s.interests.includes(t)).length;
      return sb - sa;
    });
    const n = alloc[slug] || 1;
    const name = destBySlug(slug)?.name || slug;
    for (let d = 0; d < n; d++) {
      const first = d === 0;
      const acts = sorted.slice(d * 2, d * 2 + (first && idx > 0 ? 2 : 3)).map((a) => a.text);
      if (acts.length === 0) acts.push(d === n - 1 && n > 2 ? 'Free time to rest and explore at your own pace' : 'Unhurried local exploring with Chin');
      days.push({
        id: `${slug}-${d}-${Math.random().toString(36).slice(2, 7)}`,
        dest: slug,
        title: first ? (idx === 0 ? `Arrive in ${name}` : `On to ${name}`) : `${name}, day ${d + 1}`,
        travel: first && idx > 0 ? `Road transfer from ${destBySlug(used[idx - 1])?.name}. Journey time confirmed with Chin.` : undefined,
        activities: acts,
      });
    }
  });
  if (days.length) {
    days[0].activities.unshift(`Pickup from ${s.pickup || 'your arrival point'}`);
    days[days.length - 1].activities.push(`Drop-off at ${s.dropoff || 'your departure point'}`);
  }

  const ratio = used.length / total;
  const pace = ratio > 0.6 ? 'brisk' : ratio > 0.35 ? 'balanced' : 'relaxed';
  let warning: string | null = null;
  if (dropped.length) {
    const extra = Math.ceil(chosen.length * 1.5 - 1) - total;
    warning = `${chosen.length} destinations is too many for ${total} day${total > 1 ? 's' : ''} without spending most of it in the car. We have kept the best matches and set aside ${dropped.map((d) => destBySlug(d)?.name).join(', ')}. Add about ${Math.max(1, extra)} more day${extra > 1 ? 's' : ''} to include them, or swap them in for another stop.`;
  } else if (pace === 'brisk' && total > 1) {
    warning = 'This is a full-paced route with a new stop most days. Consider an extra day or one fewer destination for more breathing room.';
  }
  return { days, used, dropped, warning, pace };
}
