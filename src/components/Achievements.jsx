import { motion, useReducedMotion } from 'framer-motion';
import { Award, Medal, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import ScrollTextReveal from './cinematic/ScrollTextReveal';

const ACHIEVEMENT_ICONS = {
  terminal: Terminal,
  trophy: Trophy,
  medal: Medal,
  award: Award,
};

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-label="Achievements"
      className="border-t border-white/10 bg-black py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.24em] text-[#A0A0A0] uppercase">
              ACHIEVEMENTS
            </p>
            <ScrollTextReveal>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Milestones That Matter.
              </h2>
            </ScrollTextReveal>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Recognition, competitions, and consistent progress in software development and
            problem-solving.
          </p>
        </div>

        {/* Balanced 2x2 Grid on Desktop & Tablet, 1-column on Mobile */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon] || Award;
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="group flex flex-col justify-between rounded-xl border border-[#222222] bg-[#0A0A0A] p-7 transition-colors duration-300 hover:border-white/25 hover:bg-[#111111] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-[#A0A0A0]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#222222] bg-black text-white transition-colors duration-300 group-hover:border-white/30">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
