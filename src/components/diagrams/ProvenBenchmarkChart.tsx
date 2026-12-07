import type { Lang } from '../../data/portfolioData';

interface ProvenBenchmarkChartProps {
  lang: Lang;
}

const ITEMS = [
  {
    nameEn: 'Gemini Pro + Proven',
    nameVi: 'Gemini Pro + Proven',
    pct: 100.0,
    subEn: '831/831 mutants · 15,278 lines',
    subVi: '831/831 đột biến · 15,278 dòng',
    emphasis: true,
  },
  {
    nameEn: 'Gemini Flash + Proven',
    nameVi: 'Gemini Flash + Proven',
    pct: 99.4,
    subEn: '826/831 mutants · 14,851 lines (-71.2%)',
    subVi: '826/831 đột biến · 14,851 dòng (-71.2%)',
    emphasis: true,
  },
  {
    nameEn: 'Gemini Pro Vanilla',
    nameVi: 'Gemini Pro thuần',
    pct: 93.14,
    subEn: '774/831 mutants · 51,632 lines',
    subVi: '774/831 đột biến · 51,632 dòng',
    emphasis: false,
  },
  {
    nameEn: 'Prompt-only skills ceiling',
    nameVi: 'Trần kỹ năng chỉ dùng prompt',
    pct: 87.71,
    subEn: '36-repo slice · 13,249 lines',
    subVi: 'Nhóm 36 repo · 13,249 dòng',
    emphasis: false,
  },
];

export function ProvenBenchmarkChart({ lang }: ProvenBenchmarkChartProps) {
  // Scale from 80% to 100% for crisp visual discrimination on high-accuracy bands
  const minVal = 80;
  const maxVal = 100;
  const toX = (v: number) => 24 + ((v - minVal) / (maxVal - minVal)) * 316;

  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-border">
        <p className="text-sm font-medium text-fg">
          {lang === 'en'
            ? 'AST Mutant Kill Rate across 120 OSS Repositories'
            : 'Tỷ lệ bắt đột biến AST trên 120 kho mã nguồn mở'}
        </p>
        <span className="font-mono text-xs text-fg-muted tabular-nums">
          {lang === 'en' ? '9 languages · 831 mutants' : '9 ngôn ngữ · 831 đột biến'}
        </span>
      </div>

      {/* Editorial monochrome lollipop/hairline comparison (no filled progress tracks) */}
      <div className="mt-6 flex flex-col gap-5">
        {ITEMS.map((item) => {
          const xEnd = toX(item.pct);
          return (
            <div key={item.nameEn} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span
                  className={`text-sm ${
                    item.emphasis ? 'font-semibold text-fg' : 'font-normal text-fg-secondary'
                  }`}
                >
                  {lang === 'en' ? item.nameEn : item.nameVi}
                </span>
                <span
                  className={`font-mono text-sm tabular-nums ${
                    item.emphasis ? 'font-semibold text-fg' : 'text-fg-secondary'
                  }`}
                >
                  {item.pct.toFixed(1)}%
                </span>
              </div>
              <svg
                viewBox="0 0 360 16"
                className="w-full h-4 block overflow-visible"
                aria-hidden="true"
              >
                {/* Thin baseline reference rule */}
                <line x1="24" y1="8" x2="340" y2="8" stroke="var(--border)" strokeWidth="1" />
                {/* Active stem */}
                <line
                  x1="24"
                  y1="8"
                  x2={xEnd}
                  y2="8"
                  stroke={item.emphasis ? 'var(--fg)' : 'var(--fg-muted)'}
                  strokeWidth={item.emphasis ? '2.5' : '1.5'}
                />
                {/* Terminal dot */}
                <circle
                  cx={xEnd}
                  cy="8"
                  r={item.emphasis ? '4.5' : '3.2'}
                  fill={item.emphasis ? 'var(--fg)' : 'var(--surface-elevated)'}
                  stroke={item.emphasis ? 'var(--fg)' : 'var(--fg-muted)'}
                  strokeWidth="1.5"
                />
              </svg>
              <p className="font-mono text-xs text-fg-muted tabular-nums">
                {lang === 'en' ? item.subEn : item.subVi}
              </p>
            </div>
          );
        })}
      </div>

      {/* Scale axis ticks */}
      <div className="mt-5 pt-3 border-t border-border flex items-center justify-between font-mono text-[11px] text-fg-muted tabular-nums">
        <span>80%</span>
        <span>85%</span>
        <span>90%</span>
        <span>95%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
