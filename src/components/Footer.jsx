import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-black py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-10">
        <div className="flex items-center gap-4">
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.16em] text-white uppercase">
            {PROFILE.brand}
          </span>
          <span className="text-xs text-white/20">|</span>
          <p className="text-xs text-[#B0B0B0]">Designed &amp; Built by Yash Yaduvanshi</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B0B0B0] transition hover:border-white hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B0B0B0] transition hover:border-white hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yashyaduvanshi711@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Compose email to yashyaduvanshi711@gmail.com in Gmail"
            title="yashyaduvanshi711@gmail.com"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B0B0B0] transition hover:border-white hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-[#0A0A0A] px-3.5 font-mono text-[11px] tracking-widest text-white uppercase transition hover:bg-white hover:text-black"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
