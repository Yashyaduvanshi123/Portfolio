import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import ScrollVideo from './ScrollVideo';

/**
 * Monochrome Black & White project card with scroll-driven preview.
 */
export default function ProjectScene({ project, progress = 0.5 }) {
  return (
    <article className="relative flex w-full shrink-0 flex-col justify-center px-4 py-4 sm:px-8 lg:w-[84vw] lg:max-w-6xl lg:px-10">
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/12 bg-black p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-white/35 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Left: Scroll-controlled visual / video */}
        <div className="lg:col-span-7">
          <ScrollVideo
            src={project.videoUrl}
            poster={project.image}
            progress={progress}
            mode={project.visualMode}
            label={`PROJECT ${project.sceneNumber} // ${project.title}`}
            className="aspect-[16/10] w-full"
          />
        </div>

        {/* Right: Clean Dark Editorial Copy */}
        <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#B0B0B0] uppercase">
              <span className="font-semibold text-white">#{project.sceneNumber}</span>
              <span>—</span>
              <span>{project.category}</span>
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#B0B0B0] sm:text-base">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/12 bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-white"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/25 bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium text-white transition hover:border-white hover:bg-[#141414]"
            >
              <GithubIcon className="h-3.5 w-3.5 shrink-0" />
              <span>GitHub Repository</span>
            </a>

            {project.userPortalUrl && (
              <a
                href={project.userPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-[#EAEAEA]"
              >
                <span>Live Demo – User Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}

            {project.adminPortalUrl && (
              <a
                href={project.adminPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/25 bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium text-white transition hover:border-white hover:bg-[#141414]"
              >
                <span>Live Demo – Admin Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-[#EAEAEA]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
