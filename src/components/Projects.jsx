import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/portfolio';
import ProjectScene from './cinematic/ProjectScene';
import ScrollTextReveal from './cinematic/ScrollTextReveal';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => setScrollProgress(self.progress),
        },
      });
    });

    return () => mm.revert();
  }, []);

  const total = PROJECTS.length;

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects"
      className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      {/* Header */}
      <div className="mx-auto mb-6 w-full max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-medium tracking-[0.24em] text-[#B0B0B0] uppercase">
              03 — PROJECTS
            </p>
            <ScrollTextReveal>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
                SELECTED WORK.
              </h2>
            </ScrollTextReveal>
          </div>

          <div className="hidden items-center gap-3 font-mono text-xs tracking-widest text-[#B0B0B0] uppercase lg:flex">
            <span>SCROLL TO EXPLORE</span>
            <span className="font-semibold text-white">
              {String(Math.min(Math.floor(scrollProgress * total) + 1, total)).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track on Desktop / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col gap-6 lg:w-max lg:flex-row lg:items-center lg:gap-4 lg:px-[7vw]"
      >
        {PROJECTS.map((project, idx) => {
          const segStart = idx / total;
          const segEnd = (idx + 1) / total;
          const localProgress = Math.min(
            Math.max((scrollProgress - segStart) / (segEnd - segStart), 0),
            1
          );

          return (
            <ProjectScene
              key={project.id}
              project={project}
              progress={scrollProgress === 0 ? 0.35 : localProgress}
            />
          );
        })}
      </div>
    </section>
  );
}
