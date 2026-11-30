import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Css3Logo,
  ExpressLogo,
  GithubLogo,
  GitLogo,
  Html5Logo,
  JavaLogo,
  JsLogo,
  MysqlLogo,
  NodeLogo,
  ReactLogo,
} from './ui/TechLogos';

gsap.registerPlugin(ScrollTrigger);

// Free-floating technology logos on the right (15-25% larger & brighter, no cards/boxes)
const FLOATING_TECH = [
  {
    id: 'react',
    Icon: ReactLogo,
    pos: 'top-[6%] left-[12%]',
    size: 'h-14 w-14 sm:h-16 sm:w-16',
    tone: 'text-[#61DAFB]',
    dx: -14,
    dy: -24,
    floatDuration: 4.4,
  },
  {
    id: 'node',
    Icon: NodeLogo,
    pos: 'top-[8%] left-[48%]',
    size: 'h-14 w-14 sm:h-16 sm:w-16',
    tone: 'text-[#68A063]',
    dx: 10,
    dy: -20,
    floatDuration: 5.1,
  },
  {
    id: 'js',
    Icon: JsLogo,
    pos: 'top-[14%] right-[12%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-[#F7DF1E]',
    dx: 18,
    dy: -18,
    floatDuration: 4.7,
  },
  {
    id: 'java',
    Icon: JavaLogo,
    pos: 'top-[36%] left-[6%]',
    size: 'h-14 w-14 sm:h-16 sm:w-16',
    tone: 'text-white',
    dx: -18,
    dy: -8,
    floatDuration: 5.4,
  },
  {
    id: 'express',
    Icon: ExpressLogo,
    pos: 'top-[38%] left-[42%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-white',
    dx: 6,
    dy: -14,
    floatDuration: 4.6,
  },
  {
    id: 'html5',
    Icon: Html5Logo,
    pos: 'top-[40%] right-[10%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-[#E34F26]',
    dx: 18,
    dy: 12,
    floatDuration: 4.9,
  },
  {
    id: 'css3',
    Icon: Css3Logo,
    pos: 'bottom-[24%] left-[14%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-[#38BDF8]',
    dx: -14,
    dy: 18,
    floatDuration: 4.3,
  },
  {
    id: 'mysql',
    Icon: MysqlLogo,
    pos: 'bottom-[22%] left-[48%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-[#7DD3FC]',
    dx: 10,
    dy: 18,
    floatDuration: 5.0,
  },
  {
    id: 'git',
    Icon: GitLogo,
    pos: 'bottom-[20%] right-[12%]',
    size: 'h-12 w-12 sm:h-14 sm:w-14',
    tone: 'text-[#F05032]',
    dx: 16,
    dy: 20,
    floatDuration: 4.8,
  },
  {
    id: 'github',
    Icon: GithubLogo,
    pos: 'bottom-[4%] left-[32%]',
    size: 'h-13 w-13 sm:h-15 sm:w-15',
    tone: 'text-white',
    dx: -6,
    dy: 24,
    floatDuration: 5.2,
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const textColRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 0.7,
        },
      });

      tl.fromTo(textColRef.current, { y: 18 }, { y: -14, ease: 'none' }, 0);

      const icons = section.querySelectorAll('[data-tech-orbit]');
      icons.forEach((iconEl) => {
        const dx = parseFloat(iconEl.getAttribute('data-dx') || '0');
        const dy = parseFloat(iconEl.getAttribute('data-dy') || '0');
        tl.fromTo(
          iconEl,
          { x: 0, y: 0, opacity: 0.9 },
          { x: dx, y: dy, opacity: 1, ease: 'none' },
          0
        );
      });
    });

    return () => mm.revert();
  }, []);

  const boxVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const boxHover = prefersReducedMotion ? undefined : { y: -2 };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      className="relative flex min-h-screen items-center overflow-hidden bg-black py-24 sm:py-32"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Side: Subtle Bento-Style Text Boxes */}
        <div ref={textColRef} className="z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {/* Box 1 — Main About Box */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={boxVariants}
            whileHover={boxHover}
            className="rounded-xl border border-[#222222] bg-[#0A0A0A] p-7 transition-colors duration-300 hover:border-white/25 hover:bg-[#111111] sm:col-span-2 sm:p-8"
          >
            <p className="font-mono text-xs font-medium tracking-[0.28em] text-[#A0A0A0] uppercase">
              ABOUT ME
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Turning ideas into code.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-[17px]">
              I&apos;m a Computer Science Engineering student and aspiring Software Developer
              passionate about building practical applications, solving real-world problems, and
              exploring modern technologies.
            </p>
          </motion.div>

          {/* Box 2 — Developer Focus */}
          <motion.div
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={boxVariants}
            whileHover={boxHover}
            className="rounded-xl border border-[#222222] bg-[#0A0A0A] p-6 transition-colors duration-300 hover:border-white/25 hover:bg-[#111111]"
          >
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">
              Developer Focus
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
              I enjoy working across frontend and backend development, creating responsive user
              interfaces, developing APIs, working with databases, and turning ideas into functional
              projects.
            </p>
          </motion.div>

          {/* Box 3 — Career Goal */}
          <motion.div
            custom={0.14}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={boxVariants}
            whileHover={boxHover}
            className="rounded-xl border border-[#222222] bg-[#0A0A0A] p-6 transition-colors duration-300 hover:border-white/25 hover:bg-[#111111]"
          >
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">
              Career Goal
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
              I&apos;m focused on becoming a Software Developer and building reliable, scalable
              applications while continuously improving my problem-solving and development skills.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Free-Floating Technology Logos (No Boxes/Cards) */}
        <div
          aria-hidden="true"
          className="relative mx-auto min-h-[380px] w-full max-w-[480px] sm:min-h-[440px] lg:col-span-6 lg:max-w-[540px]"
        >
          {FLOATING_TECH.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.id}
                data-tech-orbit
                data-dx={item.dx}
                data-dy={item.dy}
                className={`absolute ${item.pos}`}
              >
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                >
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
                    transition={{
                      duration: item.floatDuration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`${item.tone} brightness-110`}
                  >
                    <Icon className={item.size} />
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
