import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FilePdf } from '@phosphor-icons/react';
import { LINKS, type PortfolioCopy } from '../data/portfolioData';

interface FoundationFooterProps {
  copy: PortfolioCopy['foundation'];
}

export function FoundationFooter({ copy }: FoundationFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(LINKS.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  return (
    <footer id="about" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Education + Technical Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-border">
          <div className="lg:col-span-5 min-w-0">
            <h2 className="text-base font-semibold text-fg">{copy.educationHeading}</h2>
            <p className="text-lg font-semibold text-fg mt-5">{copy.school}</p>
            <p className="text-sm text-fg-secondary mt-1.5">{copy.degree}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-fg-muted tabular-nums">
              <span>{copy.period}</span>
              <span className="text-fg font-medium">{copy.gpa}</span>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <h2 className="text-base font-semibold text-fg">{copy.skillsHeading}</h2>
            <dl className="mt-5 flex flex-col gap-5">
              {copy.skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-xs font-mono text-fg-muted pt-0.5">
                    {group.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-fg">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Contact Block */}
        <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 min-w-0">
            <h2 className="display-section font-semibold text-fg">
              {copy.contactHeading}
            </h2>
            <p className="prose-copy text-sm md:text-base text-fg-secondary mt-4">
              {copy.contactNote}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-fg px-5 py-3 min-h-[44px] text-sm font-medium cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} weight="bold" aria-hidden="true" />
                    <span>{copy.copiedEmail}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="regular" aria-hidden="true" />
                    <span>{copy.copyEmail}</span>
                  </>
                )}
              </button>

              <a
                href={LINKS.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-5 py-3 min-h-[44px] text-sm font-medium"
              >
                <FilePdf size={16} weight="regular" aria-hidden="true" />
                <span>{copy.downloadCv}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-2.5 text-sm text-fg-secondary">
            <a
              href={`mailto:${LINKS.email}`}
              className="font-mono text-sm text-fg hover:underline"
            >
              {LINKS.email}
            </a>
            <span className="font-mono text-xs text-fg-muted tabular-nums">
              {LINKS.phone}
            </span>
            <div className="mt-2 flex flex-wrap items-center gap-5">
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
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-fg-muted">
          <span>{copy.footerLine}</span>
          <span className="font-mono tabular-nums">2026</span>
        </div>
      </div>
    </footer>
  );
}
