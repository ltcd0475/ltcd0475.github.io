import type { Lang } from '../../data/portfolioData';

interface LemmaArchitectureDiagramProps {
  lang: Lang;
}

export function LemmaArchitectureDiagram({ lang }: LemmaArchitectureDiagramProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-border">
        <p className="text-sm font-medium text-fg">
          {lang === 'en'
            ? 'Lemma: Graph-RAG Blackboard & Call-Stack Runtime'
            : 'Lemma: Bảng chung Graph-RAG & Ngữ cảnh Call-Stack'}
        </p>
        <span className="font-mono text-xs text-fg-muted">Neo4j · Qdrant · SymPy</span>
      </div>

      <svg
        viewBox="0 0 640 250"
        className="w-full h-auto block mt-4"
        role="img"
        aria-label="Lemma architecture diagram showing document ingestion into Neo4j and Qdrant, Reverse-HyDE Graph-RAG retrieval, Tutor-Critic-Grader blackboard with SymPy, and Call-Stack dialogue state"
      >
        <defs>
          <marker
            id="lemma-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--fg-secondary)" />
          </marker>
        </defs>

        {/* Stage 1: Ingestion */}
        <rect x="12" y="22" width="132" height="62" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="78" y="47" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          PDF / PPTX / DOCX
        </text>
        <text x="78" y="65" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          Schema Tree
        </text>

        <line x1="144" y1="53" x2="176" y2="53" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#lemma-arrow)" />

        {/* Stage 2: Graph + Vector */}
        <rect x="180" y="14" width="174" height="78" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="267" y="40" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Neo4j + Qdrant
        </text>
        <text x="267" y="57" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          PREREQUISITE_OF DAG
        </text>
        <text x="267" y="74" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          Reverse-HyDE (1-3 hop)
        </text>

        <line x1="354" y1="53" x2="386" y2="53" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#lemma-arrow)" />

        {/* Stage 3: Shared Blackboard */}
        <rect x="390" y="14" width="236" height="128" rx="12" fill="var(--surface-elevated)" stroke="var(--fg)" strokeWidth="1.4" />
        <text x="508" y="36" textAnchor="middle" fill="var(--fg)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">
          SHARED BLACKBOARD
        </text>

        <rect x="406" y="48" width="64" height="40" rx="7" fill="var(--primary)" />
        <text x="438" y="72" textAnchor="middle" fill="var(--primary-fg)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">
          Tutor
        </text>

        <rect x="476" y="48" width="64" height="40" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="508" y="72" textAnchor="middle" fill="var(--fg)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">
          Critic
        </text>

        <rect x="546" y="48" width="64" height="40" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="578" y="72" textAnchor="middle" fill="var(--fg)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">
          Grader
        </text>

        <text x="508" y="110" textAnchor="middle" fill="var(--fg-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">
          ReAct SymPy Sandbox + Evidence Guard
        </text>
        <text x="508" y="126" textAnchor="middle" fill="var(--fg-muted)" fontSize="9" fontFamily="var(--font-mono)">
          Verbatim quote required for misconceptions
        </text>

        {/* Bottom Left: Graph-FSRS */}
        <rect x="180" y="148" width="174" height="72" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="267" y="176" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Graph-FSRS 4.5
        </text>
        <text x="267" y="195" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          0.35x credit to foundations
        </text>
        <line x1="267" y1="148" x2="267" y2="96" stroke="var(--fg-secondary)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#lemma-arrow)" />

        {/* Bottom Right: Call-Stack Dialogue State */}
        <rect x="390" y="164" width="236" height="56" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="508" y="188" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Call-Stack Dialogue State
        </text>
        <text x="508" y="206" textAnchor="middle" fill="var(--fg-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          Side Frame Digest + Playhead Rollback
        </text>

        <line x1="508" y1="164" x2="508" y2="146" stroke="var(--fg-secondary)" strokeWidth="1.2" markerEnd="url(#lemma-arrow)" />
        <line x1="390" y1="192" x2="358" y2="192" stroke="var(--fg-secondary)" strokeWidth="1.2" markerEnd="url(#lemma-arrow)" />
      </svg>
    </div>
  );
}
