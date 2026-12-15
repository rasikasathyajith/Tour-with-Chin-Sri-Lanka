import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { prefersReducedMotion } from './site';

gsap.registerPlugin(ScrollTrigger);

export const lenisRef: { current: Lenis | null } = { current: null };

/** Attaches GSAP scroll reveals to [data-reveal], [data-parallax], [data-draw], [data-clip] inside root. */
export function useReveals(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => {
        gsap.fromTo(node, { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          delay: Number(node.dataset.delay || 0),
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
        });
      });
      el.querySelectorAll<HTMLElement>('[data-clip]').forEach((node) => {
        gsap.fromTo(node, { clipPath: 'inset(18% 0% 18% 0%)', scale: 1.04 }, {
          clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.5, ease: 'expo.out',
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
        });
      });
      el.querySelectorAll<HTMLElement>('[data-parallax]').forEach((node) => {
        const amt = Number(node.dataset.parallax || 12);
        gsap.fromTo(node, { yPercent: -amt }, {
          yPercent: amt, ease: 'none',
          scrollTrigger: { trigger: node.parentElement || node, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      el.querySelectorAll<SVGPathElement>('path[data-draw]').forEach((p) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
          strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut',
          scrollTrigger: { trigger: p, start: 'top 90%', once: true },
        });
      });
    }, el);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
