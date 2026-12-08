import { Moon, Sun } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  theme: 'light' | 'dark';
  copy: PortfolioCopy['nav'];
  onChangeLang: (next: Lang) => void;
  onToggleTheme: () => void;
}

export function Navbar({
  lang,
  theme,
  copy,
  onChangeLang,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 nav-glass">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12 min-h-[64px] py-2 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-fg whitespace-nowrap shrink-0 py-1"
        >
          Nguyen Minh Quang
        </a>

        <div className="flex items-center gap-2 sm:gap-5 min-w-0">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm text-fg-secondary">
            <a href="#work" className="hover:text-fg transition-colors py-1">
              {copy.work}
            </a>
            <a href="#projects" className="hover:text-fg transition-colors py-1">
              {copy.projects}
            </a>
            <a href="#publications" className="hover:text-fg transition-colors py-1">
              {copy.publications}
            </a>
            <a href="#about" className="hover:text-fg transition-colors py-1">
              {copy.about}
            </a>
          </nav>

          {/* Segmented EN | VI toggle */}
          <div
            role="group"
            aria-label={copy.langToggleLabel}
            className="inline-flex items-center rounded-full border border-border bg-surface p-0.5 text-xs font-mono"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 min-h-[32px] rounded-full cursor-pointer transition-colors ${
                lang === 'en'
                  ? 'bg-primary text-primary-fg font-medium'
                  : 'text-fg-secondary hover:text-fg'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`px-2.5 py-1.5 min-h-[32px] rounded-full cursor-pointer transition-colors ${
                lang === 'vi'
                  ? 'bg-primary text-primary-fg font-medium'
                  : 'text-fg-secondary hover:text-fg'
              }`}
            >
              VI
            </button>
          </div>

          {/* Monochrome Light / Dark toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? copy.switchToDark : copy.switchToLight}
            title={theme === 'light' ? copy.switchToDark : copy.switchToLight}
            className="btn-tactile inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-border bg-surface text-fg hover:border-border-strong cursor-pointer shrink-0"
          >
            {theme === 'light' ? (
              <Moon size={17} weight="regular" aria-hidden="true" />
            ) : (
              <Sun size={17} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
