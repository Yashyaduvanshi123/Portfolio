import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial scene transition wipe between major story chapters.
 */
export default function SceneTransition({ sceneNumber, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const line = el.querySelector('[data-transition-line]');
      const badge = el.querySelector('[data-transition-badge]');

      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        badge,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-12 sm:px-10">
      <div
        data-transition-badge
        className="flex shrink-0 items-center gap-3 font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase"
      >
        <span className="text-violet-400">SCENE {sceneNumber}</span>
        <span>/</span>
        <span className="text-zinc-300">{label}</span>
      </div>
      <div
        data-transition-line
        style={{ transformOrigin: 'left center' }}
        className="h-[1px] w-full bg-gradient-to-r from-violet-500/50 via-white/15 to-transparent"
      />
    </div>
  );
}
