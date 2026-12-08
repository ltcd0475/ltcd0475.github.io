import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioCopy } from '../data/portfolioData';
import { SectionCrosshairs } from './SectionCrosshairs';

interface PerspectiveSectionProps {
  copy: PortfolioCopy['perspective'];
}

export function PerspectiveSection({ copy }: PerspectiveSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="perspective"
      className="relative py-24 md:py-32 border-t border-border"
    >
      <SectionCrosshairs />
      <motion.div
        className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="display-section font-semibold text-fg max-w-[26ch]">
          {copy.question}
        </h2>

        <div className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: personal voice & thesis */}
          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm md:text-base italic text-fg-secondary leading-[1.55] pb-1">
              {copy.quietLine}
            </p>
            <p className="prose-copy text-base md:text-lg text-fg mt-5">
              {copy.bioLine}
            </p>
          </div>

          {/* Right column: currently exploring */}
          <div className="lg:col-span-5 lg:col-start-8 min-w-0">
            <p className="font-mono text-xs text-fg-muted">
              {copy.exploringLabel}
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {copy.exploringItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm md:text-[15px] text-fg-secondary"
                >
                  <span
                    className="w-3 h-px bg-border-strong shrink-0"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 text-fg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
