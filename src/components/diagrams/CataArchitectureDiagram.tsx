import type { Lang } from '../../data/portfolioData';

interface CataArchitectureDiagramProps {
  lang: Lang;
}

export function CataArchitectureDiagram({ lang }: CataArchitectureDiagramProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-border">
        <p className="text-sm font-medium text-fg">
          {lang === 'en'
            ? 'CATA: Dual-Branch Topological Adaptation'
            : 'CATA: Thích nghi Tô-pô Hai nhánh'}
        </p>
        <span className="font-mono text-xs text-fg-muted">
          ViT/timm + GUDHI + Qwen2.5-3B
        </span>
      </div>

      <svg
        viewBox="0 0 640 280"
        className="w-full h-auto block mt-5"
        role="img"
        aria-label="CATA architecture diagram showing Endoscopy Image flowing through Frozen ViT and Patch-level TDA into Visual TDA Fusion and Gated TDA Adapters inside Qwen2.5-3B Decoder"
      >
        <defs>
          <marker
            id="cata-arrow"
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

        {/* Top Question input */}
        <rect x="444" y="10" width="160" height="36" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="524" y="32" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="500" fontFamily="var(--font-sans)">
          {lang === 'en' ? 'Clinical Question' : 'Câu hỏi lâm sàng'}
        </text>
        <line x1="524" y1="46" x2="524" y2="74" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        {/* Row 1: Main Visual -> Language stream */}
        <rect x="12" y="78" width="116" height="58" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="70" y="104" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Endoscopy
        </text>
        <text x="70" y="121" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="var(--font-mono)">
          Image I
        </text>

        <line x1="128" y1="107" x2="156" y2="107" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        <rect x="160" y="78" width="118" height="58" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="219" y="104" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Frozen ViT
        </text>
        <text x="219" y="121" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="var(--font-mono)">
          timm encoder
        </text>

        <line x1="278" y1="107" x2="306" y2="107" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        <rect x="310" y="78" width="122" height="58" rx="10" fill="var(--primary)" stroke="var(--primary)" strokeWidth="1.25" />
        <text x="371" y="104" textAnchor="middle" fill="var(--primary-fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Visual TDA
        </text>
        <text x="371" y="121" textAnchor="middle" fill="var(--primary-fg)" fontSize="10" fontFamily="var(--font-mono)" opacity="0.85">
          Gated Fusion
        </text>

        <line x1="432" y1="107" x2="458" y2="107" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        <rect x="462" y="78" width="164" height="58" rx="10" fill="var(--surface-elevated)" stroke="var(--fg)" strokeWidth="1.5" />
        <text x="544" y="104" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Qwen2.5-3B QLoRA
        </text>
        <text x="544" y="121" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="var(--font-mono)">
          r = 16, alpha = 32
        </text>

        {/* Row 2: Patch-level TDA Branch */}
        <path
          d="M 70 136 L 70 198 L 154 198"
          fill="none"
          stroke="var(--fg-secondary)"
          strokeWidth="1.25"
          markerEnd="url(#cata-arrow)"
        />

        <rect x="160" y="170" width="118" height="56" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="219" y="195" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Patch TDA
        </text>
        <text x="219" y="212" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="var(--font-mono)">
          Cubical PH
        </text>

        <line x1="278" y1="198" x2="306" y2="198" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        <rect x="310" y="170" width="122" height="56" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.15" />
        <text x="371" y="195" textAnchor="middle" fill="var(--fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          TDA Vector
        </text>
        <text x="371" y="212" textAnchor="middle" fill="var(--fg-muted)" fontSize="10" fontFamily="var(--font-mono)">
          Condition T
        </text>

        {/* TDA Vector -> Visual TDA Fusion */}
        <line x1="371" y1="170" x2="371" y2="140" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        {/* TDA Vector -> Gated TDA Adapter */}
        <line x1="432" y1="198" x2="458" y2="198" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        <rect x="462" y="170" width="164" height="56" rx="10" fill="var(--primary)" stroke="var(--primary)" strokeWidth="1.25" />
        <text x="544" y="195" textAnchor="middle" fill="var(--primary-fg)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
          Gated TDA Adapter
        </text>
        <text x="544" y="212" textAnchor="middle" fill="var(--primary-fg)" fontSize="10" fontFamily="var(--font-mono)" opacity="0.85">
          Last 8 layers (d = 32)
        </text>

        {/* Adapter injects into Qwen2.5-3B Decoder */}
        <line x1="544" y1="170" x2="544" y2="140" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />

        {/* Output strip */}
        <line x1="544" y1="226" x2="544" y2="246" stroke="var(--fg-secondary)" strokeWidth="1.25" markerEnd="url(#cata-arrow)" />
        <text x="544" y="264" textAnchor="middle" fill="var(--fg)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">
          {lang === 'en' ? 'Answer + Evidence Heatmap' : 'Câu trả lời + Bản đồ nhiệt'}
        </text>
      </svg>

      <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-fg-muted tabular-nums">
        <span>Baseline 0.354</span>
        <span>Visual TDA 0.373</span>
        <span>+ Adapter 0.451</span>
        <span className="text-fg font-semibold">Final 0.472 BLEU</span>
      </div>
    </div>
  );
}
