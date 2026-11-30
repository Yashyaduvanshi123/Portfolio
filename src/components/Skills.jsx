import { motion } from 'framer-motion';
import {
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Send,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { TECH_STACK } from '../data/portfolio';
import ScrollTextReveal from './cinematic/ScrollTextReveal';

const SKILL_ICONS = {
  Java: Code2,
  C: Code2,
  JavaScript: Braces,
  HTML5: Code2,
  CSS3: Layers,
  React: Layers,
  'Tailwind CSS': Layers,
  'Node.js': Server,
  'Express.js': Server,
  'REST APIs': Server,
  MySQL: Database,
  MongoDB: Database,
  Git: GitBranch,
  GitHub: GitBranch,
  'VS Code': Wrench,
  'IntelliJ IDEA': Wrench,
  Postman: Send,
  'Data Structures & Algorithms': Terminal,
  'Object-Oriented Programming (OOP)': Boxes,
  DBMS: Database,
  'Operating Systems': Cpu,
  'Computer Networks': Network,
};

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="bg-black py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.24em] text-[#B0B0B0] uppercase">
              02 — SKILLS
            </p>
            <ScrollTextReveal>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                TECHNICAL TOOLKIT.
              </h2>
            </ScrollTextReveal>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B0B0B0]">
            Core languages, frameworks, databases, and problem-solving fundamentals I work with.
          </p>
        </div>

        {/* Monochrome Editorial Skill Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {TECH_STACK.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.name] || Code2;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.025, 0.35) }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0A0A] p-5 transition-all duration-300 hover:border-white hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#B0B0B0] transition-colors group-hover:text-zinc-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-4 w-4 text-white transition-colors group-hover:text-black" />
                </div>

                <div className="mt-7">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-white transition-colors group-hover:text-black sm:text-lg">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[#B0B0B0] uppercase transition-colors group-hover:text-zinc-600">
                    {skill.category}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
