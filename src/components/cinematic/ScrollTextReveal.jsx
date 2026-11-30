import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked editorial text reveal driven by GSAP ScrollTrigger.
 */
export default function ScrollTextReveal({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
  scrub = false,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const inner = el.querySelector('[data-reveal-inner]');
      if (!inner) return;

      gsap.fromTo(
        inner,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: scrub ? 'top 45%' : undefined,
            scrub: scrub ? 0.6 : false,
            once: !scrub,
          },
        }
      );
    });

    return () => mm.revert();
  }, [delay, scrub]);

  return (
    <Tag ref={containerRef} className={`reveal-mask ${className}`}>
      <span data-reveal-inner className="block will-change-transform">
        {children}
      </span>
    </Tag>
  );
}
