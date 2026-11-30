import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, Clock, Download, ExternalLink } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolio';
import ScrollTextReveal from './cinematic/ScrollTextReveal';

export default function Certificates() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certificates"
      aria-label="Certificates"
      className="border-t border-white/10 bg-[#0A0A0A] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.24em] text-[#A0A0A0] uppercase">
              CERTIFICATES
            </p>
            <ScrollTextReveal>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Verified Credentials.
              </h2>
            </ScrollTextReveal>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Industry simulations and technical certifications across software engineering,
            databases, and SQL.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="group flex flex-col justify-between rounded-xl border border-[#222222] bg-black p-7 transition-colors duration-300 hover:border-white/25 hover:bg-[#111111]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-[#A0A0A0] uppercase">
                    {cert.platform}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#222222] bg-[#0A0A0A] text-white transition-colors group-hover:border-white/30">
                    <Award className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold leading-snug tracking-tight text-white">
                  {cert.title}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#A0A0A0]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-white/70" />
                    {cert.date}
                  </span>
                  {cert.duration && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-white/70" />
                      {cert.duration}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#EAEAEA]"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={cert.fileUrl}
                  download={cert.fileName}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-white transition hover:border-white hover:bg-[#141414]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
