import { useCallback, useEffect, useState } from 'react';
import {
  PORTFOLIO_COPY,
  type Lang,
  type ProjectId,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { BlueprintBackdrop } from './components/BlueprintBackdrop';
import { Hero } from './components/Hero';
import { PerspectiveSection } from './components/PerspectiveSection';
import { SelectedWork } from './components/SelectedWork';
import { OpenSourceRow } from './components/OpenSourceRow';
import { ProjectIndexSection } from './components/ProjectIndexSection';
import { PublicationsSection } from './components/PublicationsSection';
import { FoundationFooter } from './components/FoundationFooter';
import { CaseStudySheet } from './components/CaseStudySheet';

const VALID_PROJECTS = new Set<ProjectId>(['lemma', 'proven', 'cata']);

function getInitialLang(): Lang {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'vi' || urlLang === 'en') return urlLang;
  const saved = localStorage.getItem('nmq-lang');
  if (saved === 'vi' || saved === 'en') return saved;
  return 'en';
}

function getInitialTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem('nmq-theme');
  return saved === 'dark' ? 'dark' : 'light';
}

function getProjectFromUrl(): ProjectId | null {
  const params = new URLSearchParams(window.location.search);
  const p = params.get('project');
  return p && VALID_PROJECTS.has(p as ProjectId) ? (p as ProjectId) : null;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeProject, setActiveProject] = useState<ProjectId | null>(
    getProjectFromUrl
  );

  // Sync theme to documentElement + <meta name="color-scheme">
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nmq-theme', theme);
    const meta = document.getElementById('color-scheme-meta');
    if (meta) {
      meta.setAttribute('content', theme);
    }
  }, [theme]);

  // Sync language to <html lang="..."> + title
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('nmq-lang', lang);
    document.title =
      lang === 'en'
        ? 'Nguyen Minh Quang | AI Engineer & Applied Researcher'
        : 'Nguyễn Minh Quang | Kỹ sư AI & Nghiên cứu Ứng dụng';
  }, [lang]);

  // Keep ?project= in sync with browser Back/Forward
  useEffect(() => {
    const onPopState = () => {
      setActiveProject(getProjectFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleChangeLang = useCallback((next: Lang) => {
    if (next === lang) return;
    const apply = () => setLang(next);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }, [lang]);

  const handleToggleTheme = useCallback(() => {
    setTheme((cur) => (cur === 'light' ? 'dark' : 'light'));
  }, []);

  const handleOpenProject = useCallback((id: ProjectId) => {
    const url = new URL(window.location.href);
    url.searchParams.set('project', id);
    window.history.pushState({ project: id }, '', url.toString());
    setActiveProject(id);
  }, []);

  const handleCloseProject = useCallback(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has('project')) {
      url.searchParams.delete('project');
      window.history.replaceState({}, '', url.toString());
    }
    setActiveProject(null);
  }, []);

  const copy = PORTFOLIO_COPY[lang];

  return (
    <div className="min-h-[100dvh] bg-bg text-fg">
      <BlueprintBackdrop />
      <Navbar
        lang={lang}
        theme={theme}
        copy={copy.nav}
        onChangeLang={handleChangeLang}
        onToggleTheme={handleToggleTheme}
      />

      <main className="relative z-10">
        <Hero copy={copy.hero} onOpenProject={handleOpenProject} />
        <PerspectiveSection copy={copy.perspective} />
        <SelectedWork
          lang={lang}
          copy={copy.work}
          onOpenProject={handleOpenProject}
        />
        <OpenSourceRow copy={copy.openSource} />
        <ProjectIndexSection
          copy={copy.projectIndex}
          onOpenProject={handleOpenProject}
        />
        <PublicationsSection copy={copy.publications} />
      </main>

      <FoundationFooter copy={copy.foundation} />

      <CaseStudySheet
        lang={lang}
        projects={copy.work.projects}
        activeProjectId={activeProject}
        ui={copy.sheetUi}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />
    </div>
  );
}
