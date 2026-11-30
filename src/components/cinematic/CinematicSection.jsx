import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable cinematic section wrapper.
 * Supports optional GSAP ScrollTrigger pinning on desktop while keeping
 * natural scrolling and respecting prefers-reduced-motion.
 */
export default function CinematicSection({
  id,
  children,
  className = '',
  pin = false,
  pinDuration = '+=180%',
  onProgress,
  ariaLabel,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || (!pin && !onProgress)) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isMobileOrReduced: '(max-width: 1023px), (prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop } = context.conditions;

        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: isDesktop && pin ? pinDuration : 'bottom top',
          pin: Boolean(isDesktop && pin),
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (onProgress) onProgress(self.progress);
          },
        });
      }
    );

    return () => mm.revert();
  }, [pin, pinDuration, onProgress]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={ariaLabel}
      className={`relative w-full overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}
