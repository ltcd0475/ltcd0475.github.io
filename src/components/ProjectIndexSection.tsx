import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { SectionCrosshairs } from './SectionCrosshairs';
import {
  LINKS,
  type PortfolioCopy,
  type ProjectCategory,
  type ProjectCategoryTab,
  type ProjectFilterTab,
  type ProjectId,
  type ProjectLifecycleStatus,
} from '../data/portfolioData';

interface ProjectIndexSectionProps {
  copy: PortfolioCopy['projectIndex'];
  onOpenProject: (id: ProjectId) => void;
}

const STATUS_STYLE: Record<
  ProjectLifecycleStatus,
  { pill: string; dot: string }
> = {
  completed: {
    pill: 'border-border-strong bg-surface-elevated text-fg',
    dot: 'bg-fg',
  },
  in_progress: {
    pill: 'border-border bg-surface text-fg-secondary',
    dot: 'border border-fg bg-transparent',
  },
  planned: {
    pill: 'border-border bg-transparent text-fg-muted',
    dot: 'bg-fg-muted/70',
  },
};

export function ProjectIndexSection({
  copy,
  onOpenProject,
}: ProjectIndexSectionProps) {
  const [activeTab, setActiveTab] = useState<ProjectFilterTab>('all');
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryTab>('all');

  const statusCounts = useMemo(() => {
    const res: Record<ProjectFilterTab, number> = {
      all: copy.items.length,
      completed: 0,
      in_progress: 0,
      planned: 0,
    };
    for (const item of copy.items) {
      res[item.status] += 1;
    }
    return res;
  }, [copy.items]);

  const categoryCounts = useMemo(() => {
    const res: Record<ProjectCategoryTab, number> = {
      all: copy.items.length,
      vlm: 0,
      agentic: 0,
      game: 0,
      ml: 0,
    };
    for (const item of copy.items) {
      for (const cat of item.categories) {
        res[cat] += 1;
      }
    }
    return res;
  }, [copy.items]);

  const handleSelectStatus = (nextStatus: ProjectFilterTab) => {
    setActiveTab(nextStatus);
    if (nextStatus !== 'all' && activeCategory !== 'all') {
      const hasMatch = copy.items.some(
        (item) =>
          item.status === nextStatus &&
          item.categories.includes(activeCategory as ProjectCategory)
      );
      if (!hasMatch) {
        setActiveCategory('all');
      }
    }
  };

  const handleSelectCategory = (nextCategory: ProjectCategoryTab) => {
    setActiveCategory(nextCategory);
    if (nextCategory !== 'all' && activeTab !== 'all') {
      const hasMatch = copy.items.some(
        (item) =>
          item.status === activeTab &&
          item.categories.includes(nextCategory as ProjectCategory)
      );
      if (!hasMatch) {
        setActiveTab('all');
      }
    }
  };

  const visibleItems = useMemo(() => {
    return copy.items.filter((item) => {
      const statusMatch = activeTab === 'all' || item.status === activeTab;
      const categoryMatch =
        activeCategory === 'all' ||
        item.categories.includes(activeCategory as ProjectCategory);
      return statusMatch && categoryMatch;
    });
  }, [activeCategory, activeTab, copy.items]);

  return (
    <section id="projects" className="relative py-24 md:py-32 border-t border-border">
      <SectionCrosshairs />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="max-w-[720px]">
          <h2 className="display-section font-semibold text-fg">
            {copy.heading}
          </h2>
          <p className="prose-copy text-sm md:text-base text-fg-secondary mt-3">
            {copy.subtitle}
          </p>
        </div>

        {/* Dual monochrome segmented filters: Status + Category */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label={copy.filterAriaLabel}
            className="flex flex-wrap sm:inline-flex items-center gap-1 rounded-2xl sm:rounded-full border border-border bg-surface p-1"
          >
            {copy.tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectStatus(tab.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 min-h-[36px] text-xs sm:text-sm cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-fg font-medium'
                      : 'text-fg-secondary hover:text-fg'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'opacity-80' : 'text-fg-muted'
                    }`}
                  >
                    {statusCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={copy.categoryFilterAriaLabel}
            className="flex flex-wrap sm:inline-flex items-center gap-1 rounded-2xl sm:rounded-full border border-border bg-surface p-1"
          >
            {copy.categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 min-h-[36px] text-xs cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-fg font-medium'
                      : 'text-fg-secondary hover:text-fg'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'opacity-80' : 'text-fg-muted'
                    }`}
                  >
                    {categoryCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial index rows */}
        <div className="mt-12 border-t border-border divide-y divide-border">
          {visibleItems.map((item) => {
            const style = STATUS_STYLE[item.status];
            return (
              <article
                key={item.id}
                className="py-7 md:py-9 grid grid-cols-1 lg:grid-cols-12 gap-y-3.5 lg:gap-x-8 items-start"
              >
                <div className="lg:col-span-4 min-w-0">
                  <h3 className="text-base md:text-lg font-semibold text-fg leading-snug">
                    {item.name}
                  </h3>

                  {/* Dedicated side-by-side status, category, and optional featured pills */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {item.featuredId && (
                      <span className="inline-flex items-center rounded-full border border-border-strong bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium leading-tight text-fg shrink-0">
                        {copy.featuredLabel}
                      </span>
                    )}

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-tight shrink-0 ${style.pill}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}
                        aria-hidden="true"
                      />
                      <span>{copy.statusLabels[item.status]}</span>
                    </span>

                    {item.categories.map((cat) => {
                      const isCatActive = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() =>
                            handleSelectCategory(isCatActive ? 'all' : cat)
                          }
                          aria-pressed={isCatActive}
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-tight shrink-0 cursor-pointer transition-colors ${
                            isCatActive
                              ? 'border-primary bg-primary text-primary-fg font-medium'
                              : 'border-border bg-transparent text-fg-secondary hover:border-border-strong hover:text-fg'
                          }`}
                        >
                          {copy.categoryLabels[cat]}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 font-mono text-xs text-fg-muted leading-relaxed">
                    {item.stack}
                  </p>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <p className="prose-copy text-sm md:text-[15px] text-fg-secondary leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-3 min-w-0 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-1.5 lg:text-right">
                  <p className="font-mono text-xs md:text-[13px] font-medium text-fg tabular-nums">
                    {item.evidence}
                  </p>
                  {(item.featuredId || (item.links && item.links.length > 0)) ? (
                    <div className="flex flex-wrap items-center sm:justify-end gap-x-4 gap-y-1">
                      {item.featuredId && (
                        <button
                          type="button"
                          onClick={() => onOpenProject(item.featuredId!)}
                          className="inline-flex items-center gap-1 text-sm font-medium text-fg hover:opacity-80 transition-opacity cursor-pointer py-1"
                        >
                          <span>{copy.openCaseStudyLabel}</span>
                          <ArrowRight size={14} weight="regular" aria-hidden="true" />
                        </button>
                      )}
                      {item.links?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg transition-colors py-1"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : item.repoNote ? (
                    <p className="font-mono text-xs text-fg-muted">
                      {item.repoNote}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        {/* Subtle collaboration invitation bar */}
        <div className="mt-10 rounded-2xl border border-border bg-surface/85 px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
            {copy.collabNote}
          </p>
          <a
            href={`mailto:${LINKS.email}?subject=Research%20%2F%20Engineering%20Collaboration`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-fg hover:opacity-80 transition-opacity shrink-0 py-1"
          >
            <span>{copy.collabAction}</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
