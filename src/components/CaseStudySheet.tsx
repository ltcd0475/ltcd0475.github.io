import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  X,
} from '@phosphor-icons/react';
import type {
  Lang,
  PortfolioCopy,
  ProjectCaseStudy,
  ProjectId,
} from '../data/portfolioData';
import { LemmaArchitectureDiagram } from './diagrams/LemmaArchitectureDiagram';
import { ProvenArchitectureDiagram } from './diagrams/ProvenArchitectureDiagram';
import { CataArchitectureDiagram } from './diagrams/CataArchitectureDiagram';

interface CaseStudySheetProps {
  lang: Lang;
  projects: ProjectCaseStudy[];
  activeProjectId: ProjectId | null;
  ui: PortfolioCopy['sheetUi'];
  onClose: () => void;
  onSelectProject: (id: ProjectId) => void;
}

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayerDialog(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  if (dialog.open) {
    dialog.close();
  }
}

export function CaseStudySheet({
  lang,
  projects,
  activeProjectId,
  ui,
  onClose,
  onSelectProject,
}: CaseStudySheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const projectIndex = activeProjectId
    ? projects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const prevProject =
    projectIndex >= 0
      ? projects[(projectIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  // Open or close native <dialog> when activeProjectId changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProjectId) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
      if (scrollBodyRef.current) {
        scrollBodyRef.current.scrollTop = 0;
      }
    } else if (dialog.open) {
      void closeTopLayerDialog(dialog);
    }
  }, [activeProjectId]);

  // Attach native close, cancel (Esc), and Safari light-dismiss fallback listeners
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeTopLayerDialog(dialog);
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    // Light-dismiss coordinate fallback for browsers lacking closedBy
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          void closeTopLayerDialog(dialog);
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      cleanupFallback?.();
    };
  }, [onClose]);

  const handleRequestClose = () => {
    if (dialogRef.current) {
      void closeTopLayerDialog(dialogRef.current);
    }
  };

  const handleCopyInstall = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).then(() => {
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    }).catch(() => {});
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-sheet"
      aria-labelledby="sheet-project-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          {/* Sticky Sheet Header */}
          <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-border bg-bg">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h1
                  id="sheet-project-title"
                  className="text-lg sm:text-xl font-semibold text-fg"
                >
                  {project.name}
                </h1>
                <span className="font-mono text-xs text-fg-muted tabular-nums">
                  {project.period}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-fg-secondary truncate">
                {project.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-block font-mono text-[11px] text-fg-muted border border-border rounded-md px-2 py-0.5">
                {ui.escHint}
              </span>
              <button
                type="button"
                onClick={handleRequestClose}
                aria-label={ui.close}
                className="btn-tactile inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border bg-surface text-fg hover:border-fg cursor-pointer"
              >
                <X size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Case Study Content */}
          <div
            ref={scrollBodyRef}
            className="flex-1 overflow-y-auto px-5 sm:px-8 md:px-10 py-8 md:py-10"
          >
            <div className="max-w-[700px] mx-auto flex flex-col gap-10">
              {/* Top Actions & Stack */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.links.primaryUrl && project.links.primaryLabel && (
                    <a
                      href={project.links.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-fg px-5 py-2.5 min-h-[40px] text-sm font-medium"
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
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated text-fg hover:border-fg px-4 py-2.5 min-h-[40px] text-sm font-medium"
                    >
                      <span>{project.links.secondaryLabel}</span>
                      <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                    </a>
                  )}

                  {project.links.statusNote && (
                    <span className="font-mono text-xs text-fg-muted px-2 py-2">
                      {project.links.statusNote}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-fg-secondary border border-border bg-surface rounded-full px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key metrics */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-border py-5">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-xs text-fg-muted">{m.label}</dt>
                      <dd className="mt-1 font-mono text-lg font-semibold text-fg tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* 1. Problem */}
              <section className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-fg">
                  {project.sheet.problemTitle}
                </h2>
                <p className="prose-copy text-sm md:text-base text-fg-secondary">
                  {project.sheet.problemBody}
                </p>
              </section>

              {/* 2. Architecture SVG + Points */}
              <section className="flex flex-col gap-6">
                <h2 className="text-lg font-semibold text-fg">
                  {project.sheet.architectureTitle}
                </h2>

                {project.id === 'lemma' && <LemmaArchitectureDiagram lang={lang} />}
                {project.id === 'proven' && <ProvenArchitectureDiagram lang={lang} />}
                {project.id === 'cata' && <CataArchitectureDiagram lang={lang} />}

                <div className="flex flex-col gap-5 pt-2">
                  {project.sheet.architecturePoints.map((pt) => (
                    <div key={pt.title} className="pl-4 border-l border-border-strong">
                      <h3 className="text-sm font-semibold text-fg">{pt.title}</h3>
                      <p className="prose-copy text-sm text-fg-secondary mt-1.5">
                        {pt.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Results, Empirical Table & Full-Color Authentic Media */}
              <section className="flex flex-col gap-5">
                <h2 className="text-lg font-semibold text-fg">
                  {project.sheet.resultsTitle}
                </h2>
                <p className="prose-copy text-sm md:text-base text-fg-secondary">
                  {project.sheet.resultsSummary}
                </p>

                {project.sheet.tableHeaders && project.sheet.tableRows && (
                  <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-border bg-surface text-fg-muted font-mono text-[11px]">
                          <th className="py-3 px-3.5 font-medium">
                            {project.sheet.tableHeaders[0]}
                          </th>
                          <th className="py-3 px-3 font-medium text-right">
                            {project.sheet.tableHeaders[1]}
                          </th>
                          <th className="py-3 px-3 font-medium text-right">
                            {project.sheet.tableHeaders[2]}
                          </th>
                          <th className="py-3 px-3.5 font-medium text-right">
                            {project.sheet.tableHeaders[3]}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.sheet.tableRows.map((row) => (
                          <tr
                            key={row.config}
                            className={`border-b border-border last:border-b-0 ${
                              row.highlight ? 'bg-surface/70 font-medium text-fg' : 'text-fg-secondary'
                            }`}
                          >
                            <td className="py-3 px-3.5">{row.config}</td>
                            <td className="py-3 px-3 text-right font-mono tabular-nums">
                              {row.col1}
                            </td>
                            <td className="py-3 px-3 text-right font-mono tabular-nums">
                              {row.col2}
                            </td>
                            <td className="py-3 px-3.5 text-right font-mono tabular-nums">
                              {row.col3}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {project.sheet.installCommand && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3">
                    <code className="font-mono text-xs text-fg truncate min-w-0">
                      {project.sheet.installCommand}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyInstall(project.sheet.installCommand!)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-secondary hover:text-fg shrink-0 cursor-pointer py-1 px-2 rounded-md"
                    >
                      {copiedCmd ? (
                        <>
                          <Check size={14} weight="bold" aria-hidden="true" />
                          <span>{ui.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} weight="regular" aria-hidden="true" />
                          <span>{ui.copyCommand}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Full authentic color media inside the sheet */}
                {project.id === 'lemma' && (
                  <figure className="flex flex-col gap-2.5">
                    <div className="rounded-2xl overflow-hidden border border-border bg-surface">
                      <video
                        src="./media/lemma-demo.mp4"
                        poster="./media/lemma-poster.jpg"
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full aspect-video block"
                      />
                    </div>
                    {project.sheet.mediaCaption && (
                      <figcaption className="text-xs text-fg-muted">
                        {project.sheet.mediaCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {project.id === 'cata' && (
                  <figure className="flex flex-col gap-2.5">
                    <div className="rounded-2xl overflow-hidden border border-border bg-surface-elevated p-2">
                      <img
                        src="./media/cata-qualitative.png"
                        alt="CATA qualitative gastrointestinal endoscopy examples and saliency heatmaps"
                        loading="lazy"
                        className="w-full h-auto block rounded-xl"
                      />
                    </div>
                    {project.sheet.mediaCaption && (
                      <figcaption className="text-xs text-fg-muted">
                        {project.sheet.mediaCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </section>
            </div>
          </div>

          {/* Sticky Sheet Footer: Prev / Next Project Switcher */}
          {prevProject && nextProject && (
            <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-t border-border bg-bg">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject.id)}
                className="inline-flex items-center gap-2 text-sm text-fg-secondary hover:text-fg transition-colors py-1.5 min-h-[40px] cursor-pointer"
              >
                <ArrowLeft size={15} weight="regular" aria-hidden="true" />
                <span>
                  {ui.previousProject}: <strong className="font-medium text-fg">{prevProject.name}</strong>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject.id)}
                className="inline-flex items-center gap-2 text-sm text-fg-secondary hover:text-fg transition-colors py-1.5 min-h-[40px] cursor-pointer"
              >
                <span>
                  {ui.nextProject}: <strong className="font-medium text-fg">{nextProject.name}</strong>
                </span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
