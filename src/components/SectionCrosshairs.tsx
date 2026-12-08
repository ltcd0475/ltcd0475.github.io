export function SectionCrosshairs() {
  return (
    <div
      aria-hidden="true"
      className="hidden xl:block pointer-events-none absolute inset-x-0 top-0 z-20"
    >
      <div className="max-w-[1160px] mx-auto relative">
        <svg
          width="9"
          height="9"
          viewBox="0 0 9 9"
          fill="none"
          className="absolute -left-[4px] -top-[5px] text-fg-muted/65"
        >
          <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          width="9"
          height="9"
          viewBox="0 0 9 9"
          fill="none"
          className="absolute -right-[4px] -top-[5px] text-fg-muted/65"
        >
          <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
