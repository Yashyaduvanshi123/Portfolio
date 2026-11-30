import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ScrollTextReveal from './cinematic/ScrollTextReveal';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const line = lineRef.current;
    if (!el || !line) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Education"
      className="bg-black py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <p className="mb-3 font-mono text-xs font-medium tracking-[0.24em] text-[#B0B0B0] uppercase">
          04 — EDUCATION
        </p>

        <ScrollTextReveal className="mb-14">
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
            ACADEMIC TIMELINE.
          </h2>
        </ScrollTextReveal>

        <div className="relative pl-8 sm:pl-14">
          <div
            ref={lineRef}
            style={{ transformOrigin: 'top center' }}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[1.5px] bg-white/70 sm:left-5"
          />

          <div
            aria-hidden="true"
            className="absolute top-6 left-[7px] h-3.5 w-3.5 rounded-full border-2 border-white bg-black sm:left-[14px]"
          />

          <div className="rounded-3xl border border-white/12 bg-[#0A0A0A] p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-black text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs tracking-[0.18em] text-[#B0B0B0] uppercase">
                    {PROFILE.education.status}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                    {PROFILE.education.degree}
                  </h3>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black px-4 py-2 font-mono text-xs font-medium tracking-wider text-white uppercase">
                <Calendar className="h-3.5 w-3.5" />
                <span>Graduation: {PROFILE.education.graduation}</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
              {PROFILE.education.highlights.map((item) => (
                <p
                  key={item}
                  className="rounded-xl border border-white/10 bg-black p-4 text-sm leading-relaxed text-[#B0B0B0]"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
