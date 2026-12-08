import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from '@phosphor-icons/react';
import type { PortfolioCopy } from '../data/portfolioData';
import { SectionCrosshairs } from './SectionCrosshairs';

interface OpenSourceRowProps {
  copy: PortfolioCopy['openSource'];
}

export function OpenSourceRow({ copy }: OpenSourceRowProps) {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (cmd: string) => {
    navigator.clipboard
      ?.writeText(cmd)
      .then(() => {
        setCopiedCmd(cmd);
        window.setTimeout(() => {
          setCopiedCmd((cur) => (cur === cmd ? null : cur));
        }, 1800);
      })
      .catch(() => {});
  };

  return (
    <section
      id="open-source"
      className="relative py-24 md:py-32 border-t border-border"
    >
      <SectionCrosshairs />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="max-w-[680px]">
          <h2 className="display-section font-semibold text-fg">
            {copy.heading}
          </h2>
          <p className="prose-copy text-sm md:text-base text-fg-secondary mt-3">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {copy.items.map((item) => {
            const isCopied = copiedCmd === item.installCmd;
            return (
              <article
                key={item.name}
                className="rounded-2xl border border-border bg-surface/85 p-6 md:p-8 flex flex-col justify-between gap-7 min-w-0"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg md:text-xl font-semibold text-fg">
                      {item.name}
                    </h3>
                    <span className="font-mono text-xs text-fg-muted">
                      {item.kind}
                    </span>
                  </div>

                  <p className="prose-copy text-sm md:text-[15px] text-fg-secondary mt-3">
                    {item.summary}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-border flex flex-col gap-3">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-xs sm:text-sm text-fg-secondary leading-relaxed"
                      >
                        <span
                          className="w-2.5 h-px bg-border-strong mt-2.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 pt-2">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 min-w-0">
                    <code className="font-mono text-xs text-fg truncate min-w-0">
                      {item.installCmd}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.installCmd)}
                      aria-label={`${copy.copyCmd}: ${item.installCmd}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-secondary hover:text-fg shrink-0 cursor-pointer py-1 px-2 rounded-md"
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} weight="bold" aria-hidden="true" />
                          <span>{copy.copied}</span>
                        </>
                      ) : (
                        <Copy size={14} weight="regular" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 text-sm text-fg-secondary">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-fg transition-colors py-1"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={14}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
