import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const textColRef = useRef(null);
  const avatarScrollRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const rotateX = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 10;
      const ny = (0.5 - e.clientY / window.innerHeight) * 8;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
        .to(textColRef.current, { y: -60, opacity: 0.15, ease: 'none' }, 0)
        .to(
          avatarScrollRef.current,
          { y: 55, scale: 1.08, rotation: -3, ease: 'none' },
          0
        );
    });

    return () => mm.revert();
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black pt-24 pb-16"
    >
      {/* Subtle Dark Grid */}
      <div
        aria-hidden="true"
        className="bg-editorial-paper pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: White Editorial Typography */}
        <div ref={textColRef} className="z-10 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 font-mono text-xs font-medium tracking-[0.26em] text-[#B0B0B0] uppercase"
          >
            {PROFILE.greeting}
          </motion.p>

          <h1 className="font-[family-name:var(--font-display)] text-5xl leading-[0.95] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            {PROFILE.heroLines.map((line, i) => (
              <span key={line} className="reveal-mask">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.75, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-6 font-mono text-xs font-medium tracking-[0.16em] text-[#B0B0B0] uppercase sm:text-sm"
          >
            {PROFILE.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-4 max-w-lg text-base leading-relaxed text-[#B0B0B0] sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#EAEAEA]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.contact.resumeUrl}
              download="Yash_Yaduvanshi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0A0A0A] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-[#141414]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Prominent Stylized 3D Cartoon Avatar */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div ref={avatarScrollRef} className="relative w-full max-w-[440px] lg:max-w-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                perspective: 900,
                rotateY,
                rotateX,
              }}
              className="relative z-10"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.015, 1],
                }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <img
                  src={PROFILE.avatarUrl}
                  alt="Yash Yaduvanshi stylized 3D student developer mascot"
                  className="mx-auto w-full object-contain select-none"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
