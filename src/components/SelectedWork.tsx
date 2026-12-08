import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Pause, Play } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy, ProjectCaseStudy, ProjectId } from '../data/portfolioData';
import { ProvenBenchmarkChart } from './diagrams/ProvenBenchmarkChart';
import { CataArchitectureDiagram } from './diagrams/CataArchitectureDiagram';
import { SectionCrosshairs } from './SectionCrosshairs';

interface SelectedWorkProps {
  lang: Lang;
  copy: PortfolioCopy['work'];
  onOpenProject: (id: ProjectId) => void;
}

function ProjectMetaBlock({
  project,
  readArchitectureLabel,
  onOpenProject,
}: {
  project: ProjectCaseStudy;
  readArchitectureLabel: string;
  onOpenProject: (id: ProjectId) => void;
}) {
  return (
    <div className="flex flex-col items-start min-w-0">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="display-project font-semibold text-fg">{project.name}</h3>
        <span className="font-mono text-xs text-fg-muted tabular-nums">
          {project.period}
        </span>
      </div>

      <p className="text-sm font-medium text-fg-secondary mt-2">
        {project.tagline}
      </p>

      <p className="prose-copy text-sm md:text-base text-fg-secondary mt-4">
        {project.summary}
      </p>

      {/* Metrics row */}
      <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 w-full border-t border-border pt-5">
        {project.metrics.map((m) => (
          <div key={m.label} className="min-w-0">
            <dt className="text-xs text-fg-muted">{m.label}</dt>
            <dd className="mt-1 font-mono text-lg font-semibold text-fg tabular-nums">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenProject(project.id)}
          className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-fg px-5 py-2.5 min-h-[44px] text-sm font-medium cursor-pointer"
        >
          <span>{readArchitectureLabel}</span>
          <ArrowRight size={15} weight="regular" aria-hidden="true" />
        </button>

        {project.links.primaryUrl && project.links.primaryLabel && (
          <a
            href={project.links.primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-4 py-2.5 min-h-[44px] text-sm font-medium"
          >
            <span>{project.links.primaryLabel}</span>
            <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
          </a>
        )}

        {project.links.secondaryUrl && project.links.secondaryLabel && (
          <a
            href={project.links.secondaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg transition-colors px-2 py-2.5 min-h-[44px]"
          >
            <span>{project.links.secondaryLabel}</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
        )}

        {project.links.statusNote && (
          <span className="font-mono text-xs text-fg-muted px-2 py-2">
            {project.links.statusNote}
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectedWork({ lang, copy, onOpenProject }: SelectedWorkProps) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const lemma = copy.projects.find((p) => p.id === 'lemma')!;
  const proven = copy.projects.find((p) => p.id === 'proven')!;
  const cata = copy.projects.find((p) => p.id === 'cata')!;

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="work" className="relative py-24 md:py-36 border-t border-border">
      <SectionCrosshairs />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Eyebrow 2 of 2 allowed on the page */}
        <div className="max-w-[680px]">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-muted">
            {copy.eyebrow}
          </p>
          <h2 className="display-section font-semibold text-fg mt-3">
            {copy.heading}
          </h2>
        </div>

        {/* Project 1: Lemma - Wide Cinema Showcase (breaks zigzag monotony) */}
        <motion.article
          className="mt-16 md:mt-24 pt-12 border-t border-border"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="display-project font-semibold text-fg">{lemma.name}</h3>
                <span className="font-mono text-xs text-fg-muted tabular-nums">
                  {lemma.period}
                </span>
              </div>
              <p className="text-sm font-medium text-fg-secondary mt-2">
                {lemma.tagline}
              </p>
              <p className="prose-copy text-sm md:text-base text-fg-secondary mt-4">
                {lemma.summary}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onOpenProject('lemma')}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-fg px-5 py-2.5 min-h-[44px] text-sm font-medium cursor-pointer"
              >
                <span>{copy.readArchitecture}</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </button>
              <a
                href={lemma.links.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-4 py-2.5 min-h-[44px] text-sm font-medium"
              >
                <span>{lemma.links.primaryLabel}</span>
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
              <a
                href={lemma.links.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg transition-colors px-2 py-2.5 min-h-[44px]"
              >
                <span>{lemma.links.secondaryLabel}</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-border pt-6">
            {lemma.metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-xs text-fg-muted">{m.label}</dt>
                <dd className="mt-1 font-mono text-lg font-semibold text-fg tabular-nums">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Cinema video stage: monochrome at rest, authentic color on hover or play */}
          <div className="mt-8">
            <div className="rounded-2xl overflow-hidden border border-border bg-surface">
              <video
                ref={videoRef}
                src="./media/lemma-demo.mp4"
                poster="./media/lemma-poster.jpg"
                preload="metadata"
                playsInline
                muted
                loop
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                data-color-active={isPlaying ? 'true' : 'false'}
                className="media-mono-stage w-full aspect-video object-cover block cursor-pointer"
                onClick={toggleVideo}
                aria-label="Lemma interactive classroom demo video"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-xs text-fg-muted">{copy.openFullColorHint}</p>
              <button
                type="button"
                onClick={toggleVideo}
                className="btn-tactile inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-4 py-1.5 min-h-[36px] text-xs font-medium cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause size={14} weight="fill" aria-hidden="true" />
                    <span>{copy.pauseDemo}</span>
                  </>
                ) : (
                  <>
                    <Play size={14} weight="fill" aria-hidden="true" />
                    <span>{copy.playDemo}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.article>

        {/* Project 2: Proven - Asymmetric 5/7 Split (Text Left, Benchmark Visual Right) */}
        <motion.article
          className="mt-24 md:mt-32 pt-14 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="lg:col-span-5 min-w-0">
            <ProjectMetaBlock
              project={proven}
              readArchitectureLabel={copy.readArchitecture}
              onOpenProject={onOpenProject}
            />
          </div>
          <div className="lg:col-span-7 min-w-0">
            <ProvenBenchmarkChart lang={lang} />
          </div>
        </motion.article>

        {/* Project 3: CATA - Asymmetric 7/5 Split (Architecture Diagram Left, Text Right) */}
        <motion.article
          className="mt-24 md:mt-32 pt-14 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="lg:col-span-7 order-2 lg:order-1 min-w-0">
            <CataArchitectureDiagram lang={lang} />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 min-w-0">
            <ProjectMetaBlock
              project={cata}
              readArchitectureLabel={copy.readArchitecture}
              onOpenProject={onOpenProject}
            />
          </div>
        </motion.article>
      </div>
    </section>
  );
}
