import type { Lang } from '../../data/portfolioData';

interface ProvenArchitectureDiagramProps {
  lang: Lang;
}

export function ProvenArchitectureDiagram({ lang }: ProvenArchitectureDiagramProps) {
  const steps = [
    {
      title: 'Blind Spec',
      sub: lang === 'en' ? 'Docs + git log' : 'Tài liệu + git',
      x: 12,
      emphasis: false,
    },
    {
      title: '3-Hop AST',
      sub: lang === 'en' ? '9 langs · -71%' : '9 ngôn ngữ',
      x: 170,
      emphasis: false,
    },
    {
      title: 'Mutation Gate',
      sub: lang === 'en' ? 'RAII live test' : 'Đột biến RAII',
      x: 328,
      emphasis: true,
    },
    {
      title: 'Failure Memory',
      sub: lang === 'en' ? '<80-tok rules' : 'Luật <80 tok',
      x: 486,
      emphasis: false,
    },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-border">
        <p className="text-sm font-medium text-fg">
          {lang === 'en'
            ? 'Proven: 4-Stage Rust Verification Pipeline'
            : 'Proven: Quy trình Kiểm chứng 4 Tầng bằng Rust'}
        </p>
        <span className="font-mono text-xs text-fg-muted">Rust · tree-sitter · Rayon</span>
      </div>

      <svg
        viewBox="0 0 640 120"
        className="w-full h-auto block mt-4"
        role="img"
        aria-label="Proven 4-stage pipeline: Blind Spec Discovery to 3-Hop AST to RAII Live Mutation Gate to Failure Memory"
      >
        <defs>
          <marker
            id="proven-arrow"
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

        {steps.map((s, idx) => (
          <g key={s.title}>
            <rect
              x={s.x}
              y={22}
              width={136}
              height={60}
              rx={10}
              fill={s.emphasis ? 'var(--primary)' : 'var(--surface-elevated)'}
              stroke={s.emphasis ? 'var(--primary)' : 'var(--border-strong)'}
              strokeWidth="1.25"
            />
            <text
              x={s.x + 68}
              y={48}
              textAnchor="middle"
              fill={s.emphasis ? 'var(--primary-fg)' : 'var(--fg)'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {s.title}
            </text>
            <text
              x={s.x + 68}
              y={66}
              textAnchor="middle"
              fill={s.emphasis ? 'var(--primary-fg)' : 'var(--fg-muted)'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              opacity={s.emphasis ? 0.85 : 1}
            >
              {s.sub}
            </text>
            {idx < steps.length - 1 && (
              <line
                x1={s.x + 136}
                y1={52}
                x2={steps[idx + 1].x - 4}
                y2={52}
                stroke="var(--fg-secondary)"
                strokeWidth="1.25"
                markerEnd="url(#proven-arrow)"
              />
            )}
          </g>
        ))}

        {/* Feedback loop from Failure Memory back to 3-Hop AST */}
        <path
          d="M 554 82 L 554 104 L 238 104 L 238 86"
          fill="none"
          stroke="var(--fg-muted)"
          strokeWidth="1.15"
          strokeDasharray="3 3"
          markerEnd="url(#proven-arrow)"
        />
      </svg>
    </div>
  );
}
