import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, FilePdf } from '@phosphor-icons/react';
import { LINKS, type PortfolioCopy, type ProjectId } from '../data/portfolioData';
import { VerifiedTriadDiagram } from './diagrams/VerifiedTriadDiagram';

interface HeroProps {
  copy: PortfolioCopy['hero'];
  onOpenProject: (id: ProjectId) => void;
}

export function Hero({ copy, onOpenProject }: HeroProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="min-h-[84dvh] flex items-center pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div className="max-w-[1160px] w-full mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left column: Max 4 text elements */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start min-w-0"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow 1 of 2 allowed on the page */}
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-muted">
            {copy.eyebrow}
          </p>

          <h1 className="display-hero font-semibold text-fg mt-5">
            {copy.headline}
          </h1>

          <p className="prose-copy text-base md:text-lg text-fg-secondary mt-6">
            {copy.subtext}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-fg px-6 py-3 min-h-[44px] text-sm font-medium"
            >
              <span>{copy.primaryCta}</span>
              <ArrowDown size={15} weight="regular" aria-hidden="true" />
            </a>

            <a
              href={LINKS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-6 py-3 min-h-[44px] text-sm font-medium"
            >
              <FilePdf size={16} weight="regular" aria-hidden="true" />
              <span>{copy.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-secondary">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-fg transition-colors py-1"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-fg transition-colors py-1"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${LINKS.email}`}
              className="inline-flex items-center gap-1 hover:text-fg transition-colors py-1 font-mono text-xs sm:text-sm"
            >
              <span>{LINKS.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right column: Interactive Monochrome Verified AI Triad */}
        <motion.div
          className="lg:col-span-5 min-w-0"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <VerifiedTriadDiagram
            nodes={copy.triadNodes}
            coreLabel={copy.triadCore}
            caption={copy.triadCaption}
            onSelectProject={onOpenProject}
          />
        </motion.div>
      </div>
    </section>
  );
}
