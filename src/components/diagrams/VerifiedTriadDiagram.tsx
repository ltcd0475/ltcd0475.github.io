import { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import type { ProjectId } from '../../data/portfolioData';

interface TriadNode {
  id: ProjectId;
  title: string;
  subtitle: string;
  tag: string;
}

interface VerifiedTriadDiagramProps {
  nodes: TriadNode[];
  coreLabel: string;
  caption: string;
  onSelectProject: (id: ProjectId) => void;
}

export function VerifiedTriadDiagram({
  nodes,
  coreLabel,
  caption,
  onSelectProject,
}: VerifiedTriadDiagramProps) {
  const [activeId, setActiveId] = useState<ProjectId | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
        <svg
          viewBox="0 0 420 230"
          className="w-full h-auto block"
          role="img"
          aria-label="Verified AI structural triad connecting Lemma, Proven, and CATA to a central model"
        >
          {/* Outer structural frame lines */}
          <line x1="80" y1="54" x2="210" y2="115" stroke="var(--border-strong)" strokeWidth="1.25" strokeDasharray="3 4" />
          <line x1="340" y1="54" x2="210" y2="115" stroke="var(--border-strong)" strokeWidth="1.25" strokeDasharray="3 4" />
          <line x1="210" y1="194" x2="210" y2="115" stroke="var(--border-strong)" strokeWidth="1.25" strokeDasharray="3 4" />

          {/* Connecting verification triangle */}
          <polygon
            points="80,54 340,54 210,194"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* Active highlight beam */}
          {activeId === 'lemma' && (
            <line x1="80" y1="54" x2="210" y2="115" stroke="var(--fg)" strokeWidth="2" />
          )}
          {activeId === 'proven' && (
            <line x1="340" y1="54" x2="210" y2="115" stroke="var(--fg)" strokeWidth="2" />
          )}
          {activeId === 'cata' && (
            <line x1="210" y1="194" x2="210" y2="115" stroke="var(--fg)" strokeWidth="2" />
          )}

          {/* Central Stochastic Model Node */}
          <circle cx="210" cy="115" r="46" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <circle cx="210" cy="115" r="54" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="2 3" />
          <text
            x="210"
            y="112"
            textAnchor="middle"
            fill="var(--fg)"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            {coreLabel}
          </text>
          <text
            x="210"
            y="127"
            textAnchor="middle"
            fill="var(--fg-muted)"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
          >
            LLM / VLM
          </text>

          {/* Top-Left: Lemma (Graph-RAG & SymPy) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveId('lemma')}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => onSelectProject('lemma')}
          >
            <rect
              x="16"
              y="26"
              width="128"
              height="52"
              rx="10"
              fill={activeId === 'lemma' ? 'var(--primary)' : 'var(--surface-elevated)'}
              stroke={activeId === 'lemma' ? 'var(--primary)' : 'var(--border-strong)'}
              strokeWidth="1.25"
            />
            <text
              x="80"
              y="48"
              textAnchor="middle"
              fill={activeId === 'lemma' ? 'var(--primary-fg)' : 'var(--fg)'}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Graph + SymPy
            </text>
            <text
              x="80"
              y="65"
              textAnchor="middle"
              fill={activeId === 'lemma' ? 'var(--primary-fg)' : 'var(--fg-muted)'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              opacity={activeId === 'lemma' ? 0.85 : 1}
            >
              Lemma
            </text>
          </g>

          {/* Top-Right: Proven (AST & Mutation) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveId('proven')}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => onSelectProject('proven')}
          >
            <rect
              x="276"
              y="26"
              width="128"
              height="52"
              rx="10"
              fill={activeId === 'proven' ? 'var(--primary)' : 'var(--surface-elevated)'}
              stroke={activeId === 'proven' ? 'var(--primary)' : 'var(--border-strong)'}
              strokeWidth="1.25"
            />
            <text
              x="340"
              y="48"
              textAnchor="middle"
              fill={activeId === 'proven' ? 'var(--primary-fg)' : 'var(--fg)'}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              AST + Mutation
            </text>
            <text
              x="340"
              y="65"
              textAnchor="middle"
              fill={activeId === 'proven' ? 'var(--primary-fg)' : 'var(--fg-muted)'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              opacity={activeId === 'proven' ? 0.85 : 1}
            >
              Proven
            </text>
          </g>

          {/* Bottom: CATA (Topology / TDA) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setActiveId('cata')}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => onSelectProject('cata')}
          >
            <rect
              x="140"
              y="168"
              width="140"
              height="50"
              rx="10"
              fill={activeId === 'cata' ? 'var(--primary)' : 'var(--surface-elevated)'}
              stroke={activeId === 'cata' ? 'var(--primary)' : 'var(--border-strong)'}
              strokeWidth="1.25"
            />
            <text
              x="210"
              y="189"
              textAnchor="middle"
              fill={activeId === 'cata' ? 'var(--primary-fg)' : 'var(--fg)'}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              Cubical TDA
            </text>
            <text
              x="210"
              y="206"
              textAnchor="middle"
              fill={activeId === 'cata' ? 'var(--primary-fg)' : 'var(--fg-muted)'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              opacity={activeId === 'cata' ? 0.85 : 1}
            >
              CATA
            </text>
          </g>
        </svg>

        {/* Accessible interactive list synced with SVG diagram */}
        <div className="mt-5 border-t border-border pt-4 flex flex-col gap-1">
          {nodes.map((node) => {
            const isActive = activeId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(node.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => onSelectProject(node.id)}
                className={`w-full text-left flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 cursor-pointer transition-colors ${
                  isActive ? 'bg-surface-elevated text-fg' : 'text-fg-secondary hover:bg-surface-elevated/70'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-sm font-medium text-fg">{node.title}</span>
                    <span className="font-mono text-xs text-fg-muted">{node.tag}</span>
                  </div>
                  <p className="text-xs text-fg-muted mt-0.5">{node.subtitle}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  weight="regular"
                  className="shrink-0 text-fg-muted"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-fg-muted px-1">{caption}</p>
    </div>
  );
}
