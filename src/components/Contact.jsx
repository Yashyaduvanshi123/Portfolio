import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ScrollTextReveal from './cinematic/ScrollTextReveal';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-t border-white/10 bg-[#0A0A0A] py-32 text-white sm:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <p className="mb-5 font-mono text-xs tracking-[0.26em] text-[#B0B0B0] uppercase">
          05 — CONTACT
        </p>

        <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[0.98] font-bold tracking-tight text-white sm:text-6xl lg:text-8xl">
          <ScrollTextReveal>LET&apos;S BUILD</ScrollTextReveal>
          <ScrollTextReveal delay={0.08}>SOMETHING TOGETHER.</ScrollTextReveal>
        </h2>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-[#B0B0B0] sm:text-lg">
          Open to software engineering internships, full-stack projects, and building impactful
          products together.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yashyaduvanshi711@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Compose email to yashyaduvanshi711@gmail.com in Gmail"
            title="yashyaduvanshi711@gmail.com"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#EAEAEA]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black px-6 py-4 text-sm font-medium text-white transition hover:border-white hover:bg-[#141414]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black px-6 py-4 text-sm font-medium text-white transition hover:border-white hover:bg-[#141414]"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
