import { ArrowUpRight, Trophy } from '@phosphor-icons/react';
import { LINKS, type PortfolioCopy } from '../data/portfolioData';
import { SectionCrosshairs } from './SectionCrosshairs';

interface PublicationsSectionProps {
  copy: PortfolioCopy['publications'];
}

export function PublicationsSection({ copy }: PublicationsSectionProps) {
  return (
    <section id="publications" className="relative py-24 md:py-32 border-t border-border">
      <SectionCrosshairs />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="display-section font-semibold text-fg">{copy.heading}</h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-10 min-w-0">
          {/* Paper citation */}
          <article className="pb-10 border-b border-border">
            <h3 className="text-lg md:text-xl font-semibold text-fg leading-snug text-balance">
              {copy.paperTitle}
            </h3>
            <p className="text-sm text-fg mt-3 font-medium">{copy.authors}</p>
            <p className="prose-copy text-sm text-fg-secondary mt-2">
              {copy.venue}
            </p>
            <div className="mt-5">
              <a
                href={LINKS.cataPaper}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-4 py-2 min-h-[40px] text-sm font-medium"
              >
                <span>{copy.readPaper}</span>
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Award */}
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface shrink-0">
              <Trophy size={17} weight="regular" className="text-fg" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-semibold text-fg">{copy.awardLabel}</p>
              <p className="prose-copy text-sm text-fg-secondary mt-1">
                {copy.awardDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
