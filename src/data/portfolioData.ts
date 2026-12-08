export type Lang = 'en' | 'vi';
export type ProjectId = 'lemma' | 'proven' | 'cata';
export type ProjectLifecycleStatus = 'completed' | 'in_progress' | 'planned';
export type ProjectFilterTab = 'all' | ProjectLifecycleStatus;
export type ProjectCategory = 'vlm' | 'agentic' | 'game' | 'ml';
export type ProjectCategoryTab = 'all' | ProjectCategory;

export interface ProjectIndexItem {
  id: string;
  featuredId?: ProjectId;
  name: string;
  status: ProjectLifecycleStatus;
  categories: ProjectCategory[];
  stack: string;
  summary: string;
  evidence: string;
  links?: { label: string; url: string }[];
  repoNote?: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface BenchmarkRow {
  config: string;
  col1: string;
  col2: string;
  col3: string;
  highlight?: boolean;
}

export interface ProjectCaseStudy {
  id: ProjectId;
  name: string;
  period: string;
  tagline: string;
  summary: string;
  stack: string[];
  metrics: MetricItem[];
  links: {
    primaryLabel?: string;
    primaryUrl?: string;
    secondaryLabel?: string;
    secondaryUrl?: string;
    statusNote?: string;
  };
  sheet: {
    problemTitle: string;
    problemBody: string;
    architectureTitle: string;
    architecturePoints: { title: string; detail: string }[];
    resultsTitle: string;
    resultsSummary: string;
    tableHeaders?: [string, string, string, string];
    tableRows?: BenchmarkRow[];
    installCommand?: string;
    mediaCaption?: string;
  };
}

export interface OpenSourceItem {
  name: string;
  kind: string;
  summary: string;
  highlights: string[];
  installCmd: string;
  links: { label: string; url: string }[];
}

export interface PortfolioCopy {
  nav: {
    work: string;
    projects: string;
    publications: string;
    about: string;
    switchToDark: string;
    switchToLight: string;
    langToggleLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    triadCaption: string;
    triadNodes: { id: ProjectId; title: string; subtitle: string; tag: string }[];
    triadCore: string;
  };
  perspective: {
    question: string;
    quietLine: string;
    bioLine: string;
    exploringLabel: string;
    exploringItems: string[];
  };
  work: {
    eyebrow: string;
    heading: string;
    readArchitecture: string;
    playDemo: string;
    pauseDemo: string;
    openFullColorHint: string;
    projects: ProjectCaseStudy[];
  };
  openSource: {
    heading: string;
    subtitle: string;
    copyCmd: string;
    copied: string;
    items: OpenSourceItem[];
  };
  projectIndex: {
    heading: string;
    subtitle: string;
    filterAriaLabel: string;
    categoryFilterAriaLabel: string;
    tabs: { id: ProjectFilterTab; label: string }[];
    categoryTabs: { id: ProjectCategoryTab; label: string }[];
    statusLabels: Record<ProjectLifecycleStatus, string>;
    categoryLabels: Record<ProjectCategory, string>;
    featuredLabel: string;
    openCaseStudyLabel: string;
    collabNote: string;
    collabAction: string;
    items: ProjectIndexItem[];
  };
  publications: {
    heading: string;
    paperTitle: string;
    authors: string;
    venue: string;
    readPaper: string;
    awardLabel: string;
    awardDetail: string;
  };
  foundation: {
    educationHeading: string;
    school: string;
    degree: string;
    period: string;
    gpa: string;
    skillsHeading: string;
    skillGroups: { label: string; items: string }[];
    contactHeading: string;
    contactNote: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    footerLine: string;
  };
  sheetUi: {
    close: string;
    escHint: string;
    previousProject: string;
    nextProject: string;
    copyCommand: string;
    copied: string;
  };
}

export const LINKS = {
  email: 'nmquang0475@gmail.com',
  phone: '(+84) 774 184 071',
  github: 'https://github.com/ltcd0475',
  linkedin: 'https://www.linkedin.com/in/quangnguyen0475/',
  cvPdf: './Nguyen_Minh_Quang_CV.pdf',
  lemmaLive: 'https://lemma-production-8b4a45fd.up.railway.app/',
  lemmaRepo: 'https://github.com/ltcd0475/lemma',
  provenRepo: 'https://github.com/ltcd0475/proven',
  provenBenchmark:
    'https://github.com/ltcd0475/proven/blob/main/docs/EMPIRICAL_BENCHMARK_RESULTS.md',
  cataPaper: 'https://2026.multimediaeval.com/paper41.pdf',
  runprintRepo: 'https://github.com/ltcd0475/Runprint',
  runprintPypi: 'https://pypi.org/project/runprint/',
  myagniRepo: 'https://github.com/ltcd0475/m-yagni',
  darkFactoryBandRepo: 'https://github.com/ltcd0475/dark-factory-band',
} as const;

export const PORTFOLIO_COPY: Record<Lang, PortfolioCopy> = {
  en: {
    nav: {
      work: 'Work',
      projects: 'Index',
      publications: 'Publications',
      about: 'About',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      langToggleLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'AI ENGINEER · MATHEMATICS & CS',
      headline: 'Building reliable AI through explicit structure and verification.',
      subtext:
        'Mathematics & Computer Science student at VNU-HCM. I build medical vision-language models, graph-grounded agents, and static analysis tools in Python and Rust.',
      primaryCta: 'Selected work',
      secondaryCta: 'Download CV',
      triadCaption: 'Click any system to inspect its architecture and benchmarks',
      triadCore: 'AI Output',
      triadNodes: [
        {
          id: 'lemma',
          title: 'Prerequisite Graph & SymPy',
          subtitle: 'Checks math steps and keeps tutoring grounded',
          tag: 'Lemma',
        },
        {
          id: 'proven',
          title: 'AST Slice & Mutation Tests',
          subtitle: 'Catches tests that pass on broken code',
          tag: 'Proven',
        },
        {
          id: 'cata',
          title: 'Topological Features (TDA)',
          subtitle: 'Reduces counting and shape errors in medical VQA',
          tag: 'CATA',
        },
      ],
    },
    perspective: {
      question:
        'Can we give models better structure instead of expecting scale to discover everything?',
      quietLine:
        'just a man trying to understand structure in a universe full of noise.',
      bioLine:
        'I study Mathematics & Computer Science and spend most of my time understanding how systems see, reason, remember, and fail.',
      exploringLabel: 'currently exploring',
      exploringItems: [
        'medical vision-language models',
        'topological & structural reasoning',
        'graph-based intelligence',
        'agentic systems',
        '3D, spatial & multimodal reasoning',
      ],
    },
    work: {
      eyebrow: 'SELECTED WORK',
      heading: 'Systems and research projects',
      readArchitecture: 'Read architecture',
      playDemo: 'Play demo',
      pauseDemo: 'Pause demo',
      openFullColorHint: 'Hover or play to view live UI colors',
      projects: [
        {
          id: 'lemma',
          name: 'Lemma',
          period: 'Feb 2026 - Present',
          tagline: '1-on-1 AI tutor with Neo4j prerequisite graphs and symbolic math grading',
          summary:
            'Merges textbooks and slides into a prerequisite-ordered course, spots student stalls proactively, teaches on a reversible live board with interactive simulations, and checks algebra line by line with SymPy.',
          stack: ['Python', 'FastAPI', 'React 19 / TS', 'Neo4j', 'Qdrant', 'SymPy'],
          metrics: [
            { value: '129K LOC', label: 'Full-stack Python & React/TS, 460+ tests' },
            { value: '3 agents', label: 'Tutor, Critic, and Grader verification' },
            { value: '67 UI ops', label: 'Reversible live board & simulations' },
          ],
          links: {
            primaryLabel: 'Live app',
            primaryUrl: LINKS.lemmaLive,
            secondaryLabel: 'GitHub',
            secondaryUrl: LINKS.lemmaRepo,
          },
          sheet: {
            problemTitle: 'Why standard AI tutors break down',
            problemBody:
              'Generic chatbots print full answers that create an illusion of understanding, make quiet algebra mistakes, lose track of the main lesson when students ask side questions, and save unverified guesses into learner memory.',
            architectureTitle: 'How Lemma works',
            architecturePoints: [
              {
                title: 'Multi-Source Syllabus Merger & Prerequisite Graph',
                detail:
                  'Parses PDF, PPTX, and DOCX textbooks and slides into a schema-validated Neo4j prerequisite graph, merges cross-source concepts with sibling contrast edges, and matches bilingual queries via Qdrant Graph-RAG.',
              },
              {
                title: 'Proactive Struggle Gate & 67-Op Reversible Board',
                detail:
                  'Tracks student idle or stall signals with zero extra LLM tokens, teaches beat by beat with live interactive simulations on a shared board, and executes 67 typed reversible UI operations.',
              },
              {
                title: 'Tutor, Critic, and Grader with SymPy AST Sandbox',
                detail:
                  'Tutor pauses at Socratic checkpoints while a restricted SymPy AST sandbox checks algebra steps. Critic audits drafts against source chapters, and Grader flags handwritten or typed slips only with a verbatim quote guard.',
              },
              {
                title: 'Call-Stack Dialogue, Graph-FSRS & Project Studio',
                detail:
                  'Side questions run in isolated context frames before returning to the main derivation, Graph-FSRS spreads review stability credit along prerequisites, and Project Studio checks student work against rubrics without ghostwriting.',
              },
            ],
            resultsTitle: 'Live deployment & walkthrough',
            resultsSummary:
              'Deployed publicly on Railway with dual local storage (offline JSON graph + embedded Qdrant) and a React 19 studio frontend so the full stack runs cleanly with or without external database containers.',
            mediaCaption: 'Recorded session from Lemma live classroom (original colors).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Mar 2026 - Present',
          tagline: 'Rust CLI, MCP server, and agent hooks that stop coding agents from writing false-green tests',
          summary:
            'Slices 3-hop AST call-graph context across 9 languages (-71.2% lines read), enforces sub-50ms static guards, and runs live RAII code mutations via CLI, MCP, and lifecycle hooks to reject shallow tests.',
          stack: ['Rust', 'tree-sitter', 'MCP Server', 'Rayon', 'Mutation Testing'],
          metrics: [
            { value: '99.4%', label: 'Mutants killed across 120 OSS repos' },
            { value: '-71.2%', label: 'Fewer source lines read by agents' },
            { value: '2.1x', label: 'Gain over Flash-to-Pro model scaling' },
          ],
          links: {
            primaryLabel: 'GitHub',
            primaryUrl: LINKS.provenRepo,
            secondaryLabel: 'Benchmark report',
            secondaryUrl: LINKS.provenBenchmark,
          },
          sheet: {
            problemTitle: 'Why AI-written tests pass on broken code',
            problemBody:
              'Without deterministic tooling, coding agents read whole files (wasting over 70% of context) and write shallow tests that exit 0 while missing edge cases or locking in existing bugs as expected behavior.',
            architectureTitle: 'Four-stage Rust verification pipeline',
            architecturePoints: [
              {
                title: 'Blind Spec Discovery & Spec-in-Graph Contracts',
                detail:
                  'Collects requirements from docs, docstrings, git history, sibling guards, and 8-field Spec-in-Graph contracts before showing implementation code, preventing agents from mirroring broken logic.',
              },
              {
                title: '9-Language Scoped AST & Sub-50ms Static Guards',
                detail:
                  'Uses tree-sitter and Rayon across Python, Rust, Go, TypeScript, JavaScript, C, C++, Java, and C# to return 3-hop neighbors (-71.2% lines read) while flagging SQL, env, and concurrency bugs in under 50ms.',
              },
              {
                title: 'RAII Live AST Mutation Gate',
                detail:
                  'Injects small operator bugs on disk, runs the native test suite or test slice, feeds surviving mutants back to the agent, and guarantees file restoration via Rust RAII.',
              },
              {
                title: 'MCP Server, Lifecycle Hooks & Failure Memory',
                detail:
                  'Integrates natively via stdio MCP (proven mcp), Claude/Cursor/Git lifecycle hooks (proven hook), and <80-token cross-repo rules distilled from past surviving mutants.',
              },
            ],
            resultsTitle: 'Benchmarks across 120 OSS and 36 fault-seeded repos',
            resultsSummary:
              'On 120 open-source repositories (831 AST mutants, 100% native pass baseline), Gemini Flash with Proven beat unassisted Gemini Pro while reading 71.2% fewer lines. On 36 fault-seeded repos, Flash + Proven caught 36/36 real bugs with 0% false-green tests.',
            tableHeaders: ['Configuration', 'Mutants Killed', 'Full-Kill Repos', 'Lines Read'],
            tableRows: [
              { config: 'Gemini Pro Vanilla (120 repos)', col1: '93.14% (774/831)', col2: '76.7% (92/120)', col3: '51,632' },
              { config: 'Gemini Flash + Proven (120 repos)', col1: '99.40% (826/831)', col2: '96.7% (116/120)', col3: '14,851 (-71.2%)', highlight: true },
              { config: 'Gemini Pro + Proven (120 repos)', col1: '100.00% (831/831)', col2: '100.0% (120/120)', col3: '15,278 (-70.4%)', highlight: true },
              { config: 'Prompt-only skill ceiling (36 repos)', col1: '87.71% (257/293)', col2: '61.1% (22/36)', col3: '13,249' },
              { config: 'Flash + Proven (36-repo slice)', col1: '98.98% (290/293)', col2: '94.4% (34/36)', col3: '4,791', highlight: true },
            ],
            installCommand: 'cargo install --git https://github.com/ltcd0475/proven',
          },
        },
        {
          id: 'cata',
          name: 'CATA',
          period: 'Apr 2026 - Jun 2026',
          tagline: 'Medical vision-language model with topological features for GI endoscopy',
          summary:
            'Adds patch-level topological descriptors (GUDHI) into ViT visual tokens and the last 8 decoder layers of Qwen2.5-3B (QLoRA) to fix counting and shape errors on endoscopic images.',
          stack: ['PyTorch', 'Qwen2.5-3B', 'QLoRA', 'ViT/timm', 'GUDHI (TDA)'],
          metrics: [
            { value: 'Top 2', label: 'MediaEval 2026 Task 2' },
            { value: '0.472', label: 'BLEU on 15,955 test samples' },
            { value: '8.47/10', label: 'Private judge on 3,768 samples' },
          ],
          links: {
            primaryLabel: 'Read paper (PDF)',
            primaryUrl: LINKS.cataPaper,
            statusNote: 'Research Code · Upon Request',
          },
          sheet: {
            problemTitle: 'Counting and shape blind spots in medical VLMs',
            problemBody:
              'Generative vision-language models often write fluent clinical descriptions while miscounting polyps, missing lesion boundaries, or confusing instrument shapes in endoscopy images.',
            architectureTitle: 'Clinical-Aware Topological Adaptation',
            architecturePoints: [
              {
                title: 'Patch-Level Persistent Homology (GUDHI)',
                detail:
                  'Extracts cubical topological descriptors across image patches to capture connected regions and loops that stay stable under lighting and camera angle shifts.',
              },
              {
                title: 'Gated Visual TDA Fusion',
                detail:
                  'A residual gated layer fuses patch-level topological vectors directly into visual tokens from a frozen ViT/timm encoder before language projection.',
              },
              {
                title: 'Gated TDA Adapters in the Last 8 Decoder Layers',
                detail:
                  'Fine-tunes Qwen2.5-3B-Instruct with QLoRA (r = 16, alpha = 32) while conditioning the final 8 decoder layers through bottleneck TDA adapters (dim = 32).',
              },
            ],
            resultsTitle: 'Ablation & official MediaEval 2026 results',
            resultsSummary:
              'In ablation on Kvasir-VQA-x1, adding topological conditioning lifted BLEU from 0.354 to 0.451. The final model reached BLEU 0.472 and ROUGE-L 0.687 on the 15,955-sample test set, scored 8.47/10 overall (9.84 clarity) on 3,768 unseen private samples, and reached 9.21 factual correctness on Task 2 explanations.',
            tableHeaders: ['Model Variant', 'BLEU', 'ROUGE-L', 'METEOR'],
            tableRows: [
              { config: 'Image-only Baseline (Qwen2.5-3B QLoRA)', col1: '0.354', col2: '0.570', col3: '0.586' },
              { config: '+ Visual TDA Fusion', col1: '0.373', col2: '0.604', col3: '0.619' },
              { config: '+ Visual TDA + Gated TDA Adapter', col1: '0.451', col2: '0.677', col3: '0.687' },
              { config: 'Final CATA (15,955-sample Full Test)', col1: '0.472', col2: '0.687', col3: '0.692', highlight: true },
            ],
            mediaCaption: 'Endoscopy examples and CATA topological saliency heatmaps (original medical colors).',
          },
        },
      ],
    },
    openSource: {
      heading: 'Open-source tools',
      subtitle:
        'Lightweight utilities built to fix recurring friction in ML experiments and AI-assisted software engineering.',
      copyCmd: 'Copy install command',
      copied: 'Copied',
      items: [
        {
          name: 'Runprint (qr)',
          kind: 'Python CLI & SDK · PyPI v0.1.14 · 129 tests',
          summary:
            'Local-first ML experiment supervisor that wraps any training command (qr run -- python train.py) or Python script with zero cloud accounts, Docker, or telemetry.',
          highlights: [
            'Snapshots exact Git commit, uncommitted git.diff patches, AST-detected imports, pip-freeze locks, and GPU/CPU specs into a local .qr/ SQLite store.',
            'Scans logs for swallowed CUDA fatal errors and OOM crashes hidden inside try/except blocks so broken runs never report a false exit 0.',
            'Replays any past experiment in one command (qr rerun <id> --reproduce) inside an isolated Git worktree, with a built-in web UI (qr ui) for side-by-side diffs.',
          ],
          installCmd: 'pip install runprint',
          links: [
            { label: 'PyPI', url: LINKS.runprintPypi },
            { label: 'GitHub', url: LINKS.runprintRepo },
          ],
        },
        {
          name: 'M-YAGNI',
          kind: 'Coding Agent Skill · 6 Rules',
          summary:
            'Installable engineering ruleset for AI coding agents (Claude Code, Cursor, Codex, Antigravity) that stops models from generating speculative abstractions and dead wrapper layers.',
          highlights: [
            'Enforces Concrete First and the Rule of Three: duplicate simple logic across 1-2 call sites before abstracting, banning premature generic interfaces.',
            'Draws thin boundaries only around real external edges (databases, APIs, frameworks) while keeping core domain control flow flat and explicit.',
            'Requires contract and edge-case tests for behavior that exists today, forbidding tests or config flags built for hypothetical future features.',
          ],
          installCmd: 'npx skills add ltcd0475/m-yagni --skill m-yagni',
          links: [{ label: 'GitHub', url: LINKS.myagniRepo }],
        },
      ],
    },
    projectIndex: {
      heading: 'Project index & research pipeline',
      subtitle:
        'Shipped engineering systems, active research threads, and upcoming investigations. Several active tracks are open to research or engineering collaboration.',
      filterAriaLabel: 'Filter projects by status',
      categoryFilterAriaLabel: 'Filter projects by category',
      tabs: [
        { id: 'all', label: 'All' },
        { id: 'completed', label: 'Completed' },
        { id: 'in_progress', label: 'In Progress' },
        { id: 'planned', label: 'Planned' },
      ],
      categoryTabs: [
        { id: 'all', label: 'All types' },
        { id: 'vlm', label: 'VLM' },
        { id: 'agentic', label: 'Agentic AI' },
        { id: 'game', label: 'Game' },
        { id: 'ml', label: 'ML' },
      ],
      statusLabels: {
        completed: 'Completed',
        in_progress: 'In Progress',
        planned: 'Planned',
      },
      categoryLabels: {
        vlm: 'VLM',
        agentic: 'Agentic AI',
        game: 'Game',
        ml: 'ML',
      },
      featuredLabel: 'Featured',
      openCaseStudyLabel: 'Architecture',
      collabNote:
        'Working on a related problem in medical VLMs, agent verification, or 3D spatial systems? Always happy to exchange ideas or collaborate.',
      collabAction: 'Reach out to collaborate',
      items: [
        {
          id: 'lemma',
          featuredId: 'lemma',
          name: 'Lemma',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · FastAPI · React 19 / TS · Neo4j · Qdrant · SymPy',
          summary:
            '1-on-1 Socratic AI tutor grounded in Neo4j prerequisite graphs with zero-token struggle detection, a 67-op reversible live board, SymPy AST grading, and an anti-ghostwriting Project Studio.',
          evidence: '129K LOC · 460+ tests · 67 UI ops',
          links: [
            { label: 'Live app', url: LINKS.lemmaLive },
            { label: 'GitHub', url: LINKS.lemmaRepo },
          ],
        },
        {
          id: 'proven',
          featuredId: 'proven',
          name: 'Proven',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Rust · tree-sitter · MCP Server · Rayon · Mutation Testing',
          summary:
            'Rust CLI, stdio MCP server, and agent lifecycle hooks combining 9-language 3-hop AST context slicing (-71.2% lines read), sub-50ms static guards, and live RAII mutation checks to eliminate false-green tests.',
          evidence: '99.4% mutants killed · 120 OSS repos',
          links: [{ label: 'GitHub', url: LINKS.provenRepo }],
        },
        {
          id: 'cata',
          featuredId: 'cata',
          name: 'CATA',
          status: 'completed',
          categories: ['vlm'],
          stack: 'PyTorch · Qwen2.5-3B · QLoRA · ViT/timm · GUDHI (TDA)',
          summary:
            'Clinical-aware topological conditioning for generative gastrointestinal endoscopy VQA, fusing patch-level topological descriptors into ViT tokens and the final 8 decoder layers to cut counting and lesion-shape errors.',
          evidence: 'MediaEval 2026 Top 2 · BLEU 0.472',
          links: [{ label: 'Paper (PDF)', url: LINKS.cataPaper }],
        },
        {
          id: 'ielts-studio',
          name: 'IELTS Agentic Writing Studio',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · FastAPI · Vision OCR · SQLite · SSE',
          summary:
            'Six-stage IELTS Writing evaluator that pairs an arithmetic and spatial chart checker across 340 prompts (stopping models from inventing numbers) with blind rewrite verification and 19-skill longitudinal tracking.',
          evidence: '32K LOC · 78/78 tests passing',
          repoNote: 'Private Repo · Demo Upon Request',
        },
        {
          id: 'dark-factory-band',
          name: 'Dark Factory BAND Harness',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · Proven MCP · Multi-Agent CLI · Docker',
          summary:
            'Multi-agent software harness built on Proven that splits execution across four role-isolated seats (Architect, Implementer, Blind Verifier, Release Gate) with automated preflight checks and tool-call guards for smaller models.',
          evidence: '3K LOC · 18 automated tests',
          links: [{ label: 'GitHub', url: LINKS.darkFactoryBandRepo }],
        },
        {
          id: 'dental-vlm',
          name: 'Multi-View Dental Diagnosis VLM',
          status: 'in_progress',
          categories: ['vlm'],
          stack: 'PyTorch · Vision-Language Models · Clinical Imaging',
          summary:
            'Real clinical exams mix unlabelled intraoral photos, panoramic X-rays, and bilingual notes where dominant textbook priors drown out rare pathologies. Lifted patient-disjoint macro-F1 from 60.9% to 82.6% across 264 controlled GPU runs.',
          evidence: '16.4K clinical cases · 264 GPU runs',
          repoNote: 'Paper in Prep · Open to Clinical AI Collab',
        },
        {
          id: 'puppeteer-lab',
          name: 'The Puppeteer',
          status: 'in_progress',
          categories: ['game', 'agentic'],
          stack: 'Python · FastAPI · Local LLMs · Agent Simulation',
          summary:
            'Can 24 local-LLM agents inhabit a multi-day town where nobody knows more than what they personally witnessed and rumors mutate across hops? Engine and live web workbench enforce strict epistemic firewalls while cutting prompt tokens by 62%.',
          evidence: '33K LOC · 478 tests · -62% tokens',
          repoNote: 'v0.1 Engine · Open to Agent & Game Collab',
        },
        {
          id: 'medvlm-synthesis',
          name: 'Million-Scale Medical VLM Synthesis & CATA Next',
          status: 'in_progress',
          categories: ['vlm'],
          stack: 'Python · PyTorch · Literature Mining · Med-VQA',
          summary:
            'Fluent medical VLMs still miscount lesions and misread boundaries. Built an automated PRISMA-2020 screening pipeline across 1.09M scholarly records (21 databases) to map structural blind spots, alongside zero-leakage VQA generalization benchmarks.',
          evidence: '1.09M records -> 3,701 core · 160 tests',
          repoNote: 'Survey & Follow-up · Open to Research Collab',
        },
        {
          id: 'morpho-decay',
          name: 'Morpho-Decay',
          status: 'in_progress',
          categories: ['game'],
          stack: 'TypeScript · Three.js · Unity 6 · Custom Shaders',
          summary:
            'What if 3D spatial geometry itself acted as the combat and movement language? Exploring procedural polyhedral arenas, high-speed spatial motion, and custom HLSL/GLSL shaders across playable WebGL and Unity 6 vertical slices.',
          evidence: '25K LOC · Playable WebGL & Unity 6',
          repoNote: 'Vertical Slice · Open to 3D / Shader Collab',
        },
        {
          id: 'slm-context-compression',
          name: 'Long-Context Compression for Sub-3B Multimodal Models',
          status: 'planned',
          categories: ['ml'],
          stack: 'Compact Multimodal Models (0.5B-3B) · Memory & Efficiency',
          summary:
            'Naive context compression on small models quietly spikes prefill FLOPs and hurts multi-step reasoning. Following a quantitative audit of 82 papers, preparing a proof-of-concept for low-overhead long-horizon memory under tight GPU budgets.',
          evidence: '82-paper FLOPs & KV-cache study',
          repoNote: 'PoC Next · Open to Efficiency Research Collab',
        },
        {
          id: 'visual-structural-probe',
          name: 'Structural Fidelity Probes for Pretrained Vision Encoders',
          status: 'planned',
          categories: ['vlm', 'ml'],
          stack: 'Vision Backbones · Spatial & Counting Benchmarks',
          summary:
            'When a vision-language model miscounts objects or loses thin boundaries, did the visual encoder drop the structure early or did language alignment overwrite it? Designing controlled probes to separate true visual geometry from language priors.',
          evidence: 'Controlled evaluation protocol',
          repoNote: 'Protocol Design · Open to Multimodal Collab',
        },
        {
          id: 'adaptive-tutor-planner',
          name: 'Real-Time Learner State & Pacing Planner',
          status: 'planned',
          categories: ['ml'],
          stack: 'Prerequisite Graphs · Cognitive Pacing · Low-Latency CPU',
          summary:
            'A strong human tutor senses the exact moment to stay quiet, offer a small hint, or step back to a shaky foundation. Designing a sub-25ms CPU estimator over prerequisite graphs to optimize multi-step pacing for long-term retention.',
          evidence: '<25ms CPU latency budget',
          repoNote: 'Next Lemma Milestone · Open to EdTech Collab',
        },
      ],
    },
    publications: {
      heading: 'Publications & recognition',
      paperTitle: 'CATA: Clinical-Aware Topological Adaptation for Generative Medical VQA',
      authors: 'Quang Nguyen, Binh T. Nguyen',
      venue:
        'Working Notes of the Multimedia Evaluation Benchmark Workshop (MediaEval 2026), co-located with ACM ICMR 2026. Amsterdam, Netherlands.',
      readPaper: 'Read paper (PDF)',
      awardLabel: 'MediaEval 2026 Medico VQA Challenge',
      awardDetail: 'Top 2 in Task 2 (Explanation) and Top 4 in Task 1 (Answer) with CATA.',
    },
    foundation: {
      educationHeading: 'Education',
      school: 'University of Science, VNU-HCM',
      degree: 'B.S. in Mathematics & Computer Science',
      period: 'Oct 2023 - Expected 2027',
      gpa: 'GPA 8.6 / 10.0',
      skillsHeading: 'Technical focus',
      skillGroups: [
        { label: 'Languages', items: 'Python, Rust, SQL / Cypher' },
        { label: 'ML & Multimodal', items: 'PyTorch, Vision-Language Models, QLoRA, Topological Data Analysis' },
        { label: 'LLM & Data Systems', items: 'Graph-RAG, Multi-Agent Systems, Neo4j, Qdrant, SymPy, Docker' },
      ],
      contactHeading: 'Get in touch',
      contactNote:
        'Open to AI Engineer and Applied Research roles (Intern, Fresher, Junior) as well as research collaborations.',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      downloadCv: 'Download CV',
      footerLine: 'Nguyen Minh Quang · Ho Chi Minh City, Vietnam',
    },
    sheetUi: {
      close: 'Close case study',
      escHint: 'Esc',
      previousProject: 'Previous',
      nextProject: 'Next',
      copyCommand: 'Copy command',
      copied: 'Copied',
    },
  },
  vi: {
    nav: {
      work: 'Dự án',
      projects: 'Danh mục',
      publications: 'Công bố',
      about: 'Hồ sơ',
      switchToDark: 'Chuyển sang nền tối',
      switchToLight: 'Chuyển sang nền sáng',
      langToggleLabel: 'Đổi ngôn ngữ',
    },
    hero: {
      eyebrow: 'AI ENGINEER · TOÁN - TIN HỌC',
      headline: 'Xây dựng hệ thống AI đáng tin cậy bằng cấu trúc tường minh và kiểm chứng.',
      subtext:
        'Sinh viên Toán - Tin học tại ĐHKHTN (ĐHQG-HCM). Tôi phát triển mô hình thị giác - ngôn ngữ y khoa, hệ thống agent neo trên đồ thị và công cụ phân tích code bằng Python, Rust.',
      primaryCta: 'Dự án tiêu biểu',
      secondaryCta: 'Tải CV (PDF)',
      triadCaption: 'Bấm vào từng hệ thống để xem kiến trúc và kết quả thực nghiệm',
      triadCore: 'Đầu ra AI',
      triadNodes: [
        {
          id: 'lemma',
          title: 'Đồ thị tiên quyết & SymPy',
          subtitle: 'Kiểm tra từng bước biến đổi toán và bám sát giáo trình',
          tag: 'Lemma',
        },
        {
          id: 'proven',
          title: 'Cắt lát AST & Mutation Test',
          subtitle: 'Loại bỏ các bài test xanh giả trên code lỗi',
          tag: 'Proven',
        },
        {
          id: 'cata',
          title: 'Đặc trưng Tô-pô (TDA)',
          subtitle: 'Giảm lỗi đếm và hình dạng trên ảnh nội soi y khoa',
          tag: 'CATA',
        },
      ],
    },
    perspective: {
      question:
        'Liệu ta có thể đưa cấu trúc tốt hơn vào mô hình, thay vì chờ quy mô tự học ra mọi thứ?',
      quietLine:
        'chỉ là một người đang tìm cách hiểu cấu trúc giữa một thế giới đầy nhiễu.',
      bioLine:
        'Tôi học Toán - Tin học và dành phần lớn thời gian tìm hiểu cách một hệ thống nhìn, suy luận, ghi nhớ và sai ở đâu.',
      exploringLabel: 'đang tìm hiểu sâu',
      exploringItems: [
        'mô hình thị giác - ngôn ngữ trong y khoa',
        'suy luận dựa trên tô-pô và cấu trúc',
        'trí tuệ dựa trên đồ thị (graph intelligence)',
        'hệ thống đa tác tử (agentic systems)',
        'suy luận không gian 3D và đa phương thức',
      ],
    },
    work: {
      eyebrow: 'DỰ ÁN TRỌNG TÂM',
      heading: 'Các hệ thống và nghiên cứu tiêu biểu',
      readArchitecture: 'Xem kiến trúc',
      playDemo: 'Phát video',
      pauseDemo: 'Tạm dừng',
      openFullColorHint: 'Di chuột hoặc phát video để xem màu giao diện thật',
      projects: [
        {
          id: 'lemma',
          name: 'Lemma',
          period: 'Thg 2 2026 - Hiện tại',
          tagline: 'Gia sư AI 1-kèm-1 dùng đồ thị tiên quyết Neo4j và chấm toán bằng SymPy',
          summary:
            'Gộp giáo trình và slide thành lộ trình theo kiến thức nền, chủ động nhận biết khi người học bí bài, giảng trực tiếp trên bảng tương tác kèm mô phỏng và chấm biến đổi đại số từng dòng bằng SymPy.',
          stack: ['Python', 'FastAPI', 'React 19 / TS', 'Neo4j', 'Qdrant', 'SymPy'],
          metrics: [
            { value: '129K LOC', label: 'Full-stack Python & React/TS, 460+ bài test' },
            { value: '3 agents', label: 'Tutor, Critic và Grader kiểm chéo' },
            { value: '67 UI ops', label: 'Thao tác bảng & mô phỏng có hoàn tác' },
          ],
          links: {
            primaryLabel: 'Dùng thử Live',
            primaryUrl: LINKS.lemmaLive,
            secondaryLabel: 'GitHub',
            secondaryUrl: LINKS.lemmaRepo,
          },
          sheet: {
            problemTitle: 'Vì sao chatbot dạy học thường dễ sai',
            problemBody:
              'Chatbot thông thường hay đổ ra toàn bộ lời giải tạo cảm giác đã hiểu bài, tự biến đổi sai các bước đại số, mất mạch bài chính khi người học hỏi rẽ nhánh và lưu suy đoán thiếu căn cứ vào hồ sơ học tập.',
            architectureTitle: 'Cách Lemma vận hành',
            architecturePoints: [
              {
                title: 'Gộp đa giáo trình & đồ thị tiên quyết Neo4j',
                detail:
                  'Phân tách PDF, PPTX và DOCX thành đồ thị kiến thức tiên quyết có kiểm chứng schema, gộp khái niệm xuyên nhiều nguồn kèm cạnh đối chiếu các khái niệm dễ nhầm và truy xuất song ngữ qua Qdrant Graph-RAG.',
              },
              {
                title: 'Nhận biết bí bài 0-token & Bảng tương tác 67 thao tác',
                detail:
                  'Theo dõi tín hiệu ngập ngừng của người học mà không tốn thêm LLM token, giảng từng nhịp nhỏ kèm mô phỏng trực quan trên bảng và hỗ trợ 67 thao tác UI có thể hoàn tác tức thì.',
              },
              {
                title: 'Tutor, Critic, Grader & Hộp cát toán học SymPy AST',
                detail:
                  'Tutor dừng ở các điểm kiểm tra Socratic trong khi hộp cát SymPy AST kiểm chứng từng bước biến đổi đại số. Critic đối chiếu giáo trình gốc và Grader chỉ ghi nhận lỗi hiểu sai khi trích được nguyên văn câu trả lời sai.',
              },
              {
                title: 'Hội thoại Call-Stack, Graph-FSRS & Project Studio',
                detail:
                  'Câu hỏi phụ chạy trong khung ngữ cảnh tách riêng trước khi quay lại bài chính, Graph-FSRS lan truyền điểm ôn tập về kiến thức nền, và Project Studio chấm bài làm theo rubric mà không viết hộ người học.',
              },
            ],
            resultsTitle: 'Sản phẩm chạy thật & video minh họa',
            resultsSummary:
              'Đã triển khai công khai trên Railway với giao diện React 19 và cơ chế lưu trữ kép (đồ thị JSON cục bộ + Qdrant nhúng), giúp toàn bộ hệ thống chạy ổn định cả khi không dùng container cơ sở dữ liệu ngoài.',
            mediaCaption: 'Video quay trực tiếp phiên học thực tế trên Lemma (màu gốc).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Thg 3 2026 - Hiện tại',
          tagline: 'Công cụ Rust CLI, MCP server và hook ngăn coding agent viết các bài test xanh giả',
          summary:
            'Trích xuất ngữ cảnh AST 3 bước trên 9 ngôn ngữ (giảm 71.2% dòng code phải đọc), kiểm tra tĩnh dưới 50ms và chạy đột biến code an toàn qua CLI, MCP cùng hook để chặn các bài test sơ sài.',
          stack: ['Rust', 'tree-sitter', 'MCP Server', 'Phân tích AST', 'Mutation Testing'],
          metrics: [
            { value: '99.4%', label: 'Đột biến bị bắt trên 120 repo OSS' },
            { value: '-71.2%', label: 'Giảm số dòng code agent phải đọc' },
            { value: '2.1x', label: 'Hiệu quả hơn nâng cấp Flash lên Pro' },
          ],
          links: {
            primaryLabel: 'GitHub',
            primaryUrl: LINKS.provenRepo,
            secondaryLabel: 'Báo cáo benchmark',
            secondaryUrl: LINKS.provenBenchmark,
          },
          sheet: {
            problemTitle: 'Vì sao test do AI viết vẫn xanh trên code lỗi',
            problemBody:
              'Khi thiếu công cụ phân tích tĩnh, coding agent phải đọc toàn bộ tệp mã nguồn (lãng phí hơn 70% ngữ cảnh) và dễ viết các bài test sơ sài chạy qua (exit 0) nhưng bỏ lọt ca biên hoặc hợp thức hóa luôn bug đang có.',
            architectureTitle: 'Quy trình kiểm chứng bằng Rust',
            architecturePoints: [
              {
                title: 'Đọc đặc tả trước khi xem code & Hợp đồng Spec-in-Graph',
                detail:
                  'Thu thập yêu cầu từ tài liệu, docstring, git log, các hàm kiểm tra lân cận và hợp đồng Spec-in-Graph 8 trường trước khi cho agent xem mã cài đặt, tránh chép ngược bug làm đáp án đúng.',
              },
              {
                title: 'Cắt lát AST 9 ngôn ngữ & Kiểm tra tĩnh dưới 50ms',
                detail:
                  'Dùng tree-sitter và Rayon trên Python, Rust, Go, TypeScript, JavaScript, C, C++, Java và C# để trả về đúng lân cận 3 bước (giảm 71.2% dòng code đọc), đồng thời bắt lỗi SQL, biến môi trường và đồng thời dưới 50ms.',
              },
              {
                title: 'Cổng Mutation Testing trực tiếp an toàn bằng RAII',
                detail:
                  'Tự tạo lỗi đột biến toán tử ngay trên đĩa, chạy bộ test gốc hoặc lát cắt test liên quan, gửi các lỗi sống sót về cho agent vá và tự hoàn nguyên mã nguồn nhờ cơ chế RAII của Rust.',
              },
              {
                title: 'MCP Server, Lifecycle Hooks & Bộ nhớ lỗi liên dự án',
                detail:
                  'Tích hợp trực tiếp qua stdio MCP (proven mcp), lifecycle hook cho Claude/Cursor/Git (proven hook) và bộ nhớ quy tắc ngắn dưới 80 token rút ra từ các lỗi từng bỏ sót.',
              },
            ],
            resultsTitle: 'Thực nghiệm trên 120 repo OSS và 36 repo cấy lỗi thật',
            resultsSummary:
              'Trên 120 repo mã nguồn mở (831 đột biến AST, mốc cơ sở 100% test chạy qua), Gemini Flash dùng kèm Proven vượt qua cả Gemini Pro chạy độc lập trong khi đọc ít hơn 71.2% số dòng code. Trên 36 repo cấy lỗi thật, Flash + Proven bắt trọn 36/36 lỗi với 0% test xanh giả.',
            tableHeaders: ['Cấu hình đánh giá', 'Đột biến bị bắt', 'Repo đạt 100%', 'Dòng code đọc'],
            tableRows: [
              { config: 'Gemini Pro thuần (120 repo)', col1: '93.14% (774/831)', col2: '76.7% (92/120)', col3: '51,632' },
              { config: 'Gemini Flash + Proven (120 repo)', col1: '99.40% (826/831)', col2: '96.7% (116/120)', col3: '14,851 (-71.2%)', highlight: true },
              { config: 'Gemini Pro + Proven (120 repo)', col1: '100.00% (831/831)', col2: '100.0% (120/120)', col3: '15,278 (-70.4%)', highlight: true },
              { config: 'Trần kỹ năng chỉ dùng prompt (36 repo)', col1: '87.71% (257/293)', col2: '61.1% (22/36)', col3: '13,249' },
              { config: 'Flash + Proven (nhóm 36 repo)', col1: '98.98% (290/293)', col2: '94.4% (34/36)', col3: '4,791', highlight: true },
            ],
            installCommand: 'cargo install --git https://github.com/ltcd0475/proven',
          },
        },
        {
          id: 'cata',
          name: 'CATA',
          period: 'Thg 4 2026 - Thg 6 2026',
          tagline: 'Mô hình thị giác - ngôn ngữ y khoa tích hợp đặc trưng tô-pô cho ảnh nội soi',
          summary:
            'Đưa đặc trưng hình học tô-pô cục bộ (GUDHI) vào nhánh ảnh ViT và 8 tầng decoder cuối của Qwen2.5-3B (QLoRA), giảm rõ rệt lỗi đếm polyp và nhận diện hình dạng tổn thương nội soi.',
          stack: ['PyTorch', 'Qwen2.5-3B', 'QLoRA', 'ViT/timm', 'GUDHI (TDA)'],
          metrics: [
            { value: 'Top 2', label: 'MediaEval 2026 Task 2' },
            { value: '0.472', label: 'BLEU trên 15,955 mẫu test' },
            { value: '8.47/10', label: 'Điểm giám khảo trên 3,768 mẫu ẩn' },
          ],
          links: {
            primaryLabel: 'Đọc bài báo (PDF)',
            primaryUrl: LINKS.cataPaper,
            statusNote: 'Mã nguồn nghiên cứu · Cung cấp theo yêu cầu',
          },
          sheet: {
            problemTitle: 'Lỗi đếm số lượng và hình dạng ở VLM y khoa',
            problemBody:
              'Các mô hình VLM sinh câu trả lời y khoa thường viết khá trôi chảy nhưng lại dễ đếm nhầm số lượng polyp, nhận sai đường viền tổn thương hoặc nhầm lẫn dụng cụ trên ảnh nội soi tiêu hóa.',
            architectureTitle: 'Kiến trúc CATA (Clinical-Aware Topological Adaptation)',
            architecturePoints: [
              {
                title: 'Đặc trưng tô-pô cục bộ trên từng vùng ảnh (GUDHI)',
                detail:
                  'Tính toán đặc trưng tô-pô dạng khối (cubical persistent homology) trên các mảng ảnh nội soi để giữ lại cấu trúc thành phần liên thông và vòng kín bền vững trước thay đổi ánh sáng, góc chụp.',
              },
              {
                title: 'Khối Gated Visual TDA Fusion',
                detail:
                  'Dùng lớp hợp nhất thặng dư có cổng để trộn trực tiếp vector tô-pô vào các visual token từ bộ mã hóa ViT/timm đóng băng trước khi đưa vào mô hình ngôn ngữ.',
              },
              {
                title: 'Gated TDA Adapter ở 8 tầng decoder cuối + QLoRA',
                detail:
                  'Fine-tune Qwen2.5-3B-Instruct bằng QLoRA (r = 16, alpha = 32), đồng thời điều kiện hóa 8 tầng decoder cuối qua Gated TDA Adapter kích thước nút cổ chai 32.',
              },
            ],
            resultsTitle: 'Thử nghiệm tách thành phần (Ablation) & Kết quả MediaEval 2026',
            resultsSummary:
              'Trong thử nghiệm ablation trên Kvasir-VQA-x1, đặc trưng tô-pô nâng BLEU từ 0.354 lên 0.451. Mô hình hoàn chỉnh đạt BLEU 0.472 và ROUGE-L 0.687 trên 15,955 mẫu test, đạt 8.47/10 tổng thể (9.84 độ rõ ràng) từ giám khảo Qwen3.6-27B trên 3,768 mẫu tập ẩn và 9.21 độ chính xác thực tế ở Task 2.',
            tableHeaders: ['Biến thể mô hình', 'BLEU', 'ROUGE-L', 'METEOR'],
            tableRows: [
              { config: 'Baseline chỉ dùng ảnh (Qwen2.5-3B QLoRA)', col1: '0.354', col2: '0.570', col3: '0.586' },
              { config: '+ Visual TDA Fusion', col1: '0.373', col2: '0.604', col3: '0.619' },
              { config: '+ Visual TDA + Gated TDA Adapter', col1: '0.451', col2: '0.677', col3: '0.687' },
              { config: 'CATA hoàn chỉnh (15,955 mẫu test)', col1: '0.472', col2: '0.687', col3: '0.692', highlight: true },
            ],
            mediaCaption: 'Các mẫu ảnh nội soi tiêu hóa và bản đồ nhiệt tô-pô của CATA (màu y khoa gốc).',
          },
        },
      ],
    },
    openSource: {
      heading: 'Công cụ mã nguồn mở',
      subtitle:
        'Các công cụ nhỏ gọn tôi xây dựng để xử lý những bất tiện lặp đi lặp lại khi chạy thí nghiệm ML và làm việc cùng coding agent.',
      copyCmd: 'Sao chép lệnh cài',
      copied: 'Đã chép',
      items: [
        {
          name: 'Runprint (qr)',
          kind: 'Python CLI & SDK · PyPI v0.1.14 · 129 tests',
          summary:
            'Công cụ quản lý và tái lập thí nghiệm ML chạy hoàn toàn cục bộ: bọc trực tiếp lệnh train (qr run -- python train.py) hoặc gọi qua Python SDK mà không cần tài khoản cloud hay Docker.',
          highlights: [
            'Tự động lưu mã commit, cả các sửa đổi chưa commit (git.diff), danh sách thư viện theo AST, pip-freeze và thông số GPU/CPU vào kho SQLite trong thư mục .qr/.',
            'Quét log phát hiện lỗi CUDA ngầm hoặc tràn bộ nhớ (OOM) bị nuốt trong khối try/except, chặn tình trạng script báo hoàn tất giả (exit 0).',
            'Tái chạy chính xác thí nghiệm cũ bằng một lệnh (qr rerun <id> --reproduce) trên Git worktree cô lập, kèm giao diện web cục bộ (qr ui) để so sánh chéo các lần chạy.',
          ],
          installCmd: 'pip install runprint',
          links: [
            { label: 'PyPI', url: LINKS.runprintPypi },
            { label: 'GitHub', url: LINKS.runprintRepo },
          ],
        },
        {
          name: 'M-YAGNI',
          kind: 'Coding Agent Skill · 6 Quy tắc',
          summary:
            'Bộ quy tắc kỹ thuật cài trực tiếp cho các coding agent (Claude Code, Cursor, Codex, Antigravity), ngăn LLM đẻ thêm tầng trừu tượng thừa và các lớp bọc dự phòng không ai dùng.',
          highlights: [
            'Áp dụng Concrete First và Quy tắc số 3 (Rule of Three): ưu tiên viết thẳng, chỉ tách hàm/lớp dùng chung khi mẫu lặp lại từ 3 nơi trở lên.',
            'Chỉ đặt ranh giới mỏng quanh các kết nối ngoài (database, API, framework), giữ luồng xử lý nghiệp vụ phẳng và dễ đọc.',
            'Chỉ viết test kiểm tra hợp đồng dữ liệu và ca biên có thật ở hiện tại, cấm viết cờ cấu hình hay nhánh code cho tính năng giả định tương lai.',
          ],
          installCmd: 'npx skills add ltcd0475/m-yagni --skill m-yagni',
          links: [{ label: 'GitHub', url: LINKS.myagniRepo }],
        },
      ],
    },
    projectIndex: {
      heading: 'Danh mục dự án & hướng nghiên cứu',
      subtitle:
        'Các hệ thống kỹ thuật đã hoàn thiện, nhánh nghiên cứu đang triển khai và hướng thử nghiệm sắp tới. Nhiều hướng đang mở cho trao đổi chuyên môn và hợp tác nghiên cứu.',
      filterAriaLabel: 'Lọc dự án theo trạng thái',
      categoryFilterAriaLabel: 'Lọc dự án theo thể loại',
      tabs: [
        { id: 'all', label: 'Tất cả' },
        { id: 'completed', label: 'Đã xong' },
        { id: 'in_progress', label: 'Đang làm' },
        { id: 'planned', label: 'Dự kiến' },
      ],
      categoryTabs: [
        { id: 'all', label: 'Mọi thể loại' },
        { id: 'vlm', label: 'VLM' },
        { id: 'agentic', label: 'Agentic AI' },
        { id: 'game', label: 'Game' },
        { id: 'ml', label: 'ML' },
      ],
      statusLabels: {
        completed: 'Đã xong',
        in_progress: 'Đang làm',
        planned: 'Dự kiến',
      },
      categoryLabels: {
        vlm: 'VLM',
        agentic: 'Agentic AI',
        game: 'Game',
        ml: 'ML',
      },
      featuredLabel: 'Tiêu biểu',
      openCaseStudyLabel: 'Kiến trúc',
      collabNote:
        'Bạn đang giải bài toán tương tự về VLM y khoa, kiểm chứng agent hay hệ thống hình học 3D? Rất sẵn lòng trao đổi chuyên môn hoặc hợp tác cùng làm.',
      collabAction: 'Liên hệ hợp tác',
      items: [
        {
          id: 'lemma',
          featuredId: 'lemma',
          name: 'Lemma',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · FastAPI · React 19 / TS · Neo4j · Qdrant · SymPy',
          summary:
            'Gia sư AI 1-kèm-1 trên đồ thị tiên quyết Neo4j với cơ chế nhận biết bí bài 0-token, bảng tương tác 67 thao tác hoàn tác, chấm toán bằng hộp cát SymPy AST và Project Studio chống làm hộ bài.',
          evidence: '129K LOC · 460+ bài test · 67 UI ops',
          links: [
            { label: 'Live', url: LINKS.lemmaLive },
            { label: 'GitHub', url: LINKS.lemmaRepo },
          ],
        },
        {
          id: 'proven',
          featuredId: 'proven',
          name: 'Proven',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Rust · tree-sitter · MCP Server · Rayon · Mutation Testing',
          summary:
            'Rust CLI, stdio MCP server và lifecycle hook kết hợp cắt lát AST 3 bước trên 9 ngôn ngữ (giảm 71.2% dòng code đọc), kiểm tra tĩnh dưới 50ms và đột biến code an toàn qua RAII để chặn test xanh giả.',
          evidence: 'Bắt 99.4% đột biến · 120 repo OSS',
          links: [{ label: 'GitHub', url: LINKS.provenRepo }],
        },
        {
          id: 'cata',
          featuredId: 'cata',
          name: 'CATA',
          status: 'completed',
          categories: ['vlm'],
          stack: 'PyTorch · Qwen2.5-3B · QLoRA · ViT/timm · GUDHI (TDA)',
          summary:
            'Tích hợp đặc trưng tô-pô cục bộ vào token ảnh ViT và 8 tầng decoder cuối của Qwen2.5-3B (QLoRA) cho VQA nội soi tiêu hóa, giảm rõ rệt lỗi đếm số lượng polyp và nhận diện hình dạng tổn thương.',
          evidence: 'MediaEval 2026 Top 2 · BLEU 0.472',
          links: [{ label: 'Bài báo (PDF)', url: LINKS.cataPaper }],
        },
        {
          id: 'ielts-studio',
          name: 'IELTS Agentic Writing Studio',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · FastAPI · Vision OCR · SQLite · SSE',
          summary:
            'Hệ thống chấm và sửa bài viết IELTS gồm 6 tầng xử lý: kết hợp bộ kiểm tra số liệu biểu đồ tất định trên 340 đề để chặn lỗi bịa số, cơ chế chấm mù bản viết lại và bộ nhớ theo dõi 19 kỹ năng.',
          evidence: '32K LOC · 78/78 bài test đạt',
          repoNote: 'Repo riêng tư · Demo theo yêu cầu',
        },
        {
          id: 'dark-factory-band',
          name: 'Dark Factory BAND Harness',
          status: 'completed',
          categories: ['agentic'],
          stack: 'Python · Proven MCP · Multi-Agent CLI · Docker',
          summary:
            'Khung điều phối phát triển phần mềm đa tác tử xây trên Proven, tách biệt quyền hạn qua 4 ghế độc lập (Architect, Implementer, Blind Verifier, Release Gate) kèm cổng kiểm định tự động cho mô hình nhỏ.',
          evidence: '3K LOC · 18 bài test tự động',
          links: [{ label: 'GitHub', url: LINKS.darkFactoryBandRepo }],
        },
        {
          id: 'dental-vlm',
          name: 'Mô hình VLM chẩn đoán nha khoa đa góc chụp',
          status: 'in_progress',
          categories: ['vlm'],
          stack: 'PyTorch · Vision-Language Models · Clinical Imaging',
          summary:
            'Hồ sơ nha khoa thực tế trộn ảnh trong miệng, phim X-quang chưa gán nhãn góc chụp và bệnh án song ngữ khiến mô hình dễ bỏ sót bệnh lý hiếm. Đã nâng Macro-F1 từ 60.9% lên 82.6% qua 264 lần chạy GPU độc lập theo bệnh nhân.',
          evidence: '16.4K ca lâm sàng · 264 runs GPU',
          repoNote: 'Đang viết bài báo · Mở hợp tác AI y khoa',
        },
        {
          id: 'puppeteer-lab',
          name: 'The Puppeteer',
          status: 'in_progress',
          categories: ['game', 'agentic'],
          stack: 'Python · FastAPI · Local LLMs · Agent Simulation',
          summary:
            'Làm sao để 24 nhân vật AI chạy mô hình cục bộ sống qua nhiều ngày mà không ai biết vượt quá điều mình chứng kiến và tin đồn tự biến dạng khi truyền miệng? Engine kèm giao diện web kiểm thử giúp khóa rò rỉ thông tin và giảm 62% token.',
          evidence: '33K LOC · 478 bài test · giảm 62% token',
          repoNote: 'Engine v0.1 · Mở hợp tác Agent & Game',
        },
        {
          id: 'medvlm-synthesis',
          name: 'Tổng hợp tri thức Medical VLM quy mô lớn & CATA Next',
          status: 'in_progress',
          categories: ['vlm'],
          stack: 'Python · PyTorch · Literature Mining · Med-VQA',
          summary:
            'VLM y khoa viết trôi chảy nhưng vẫn đếm sai tổn thương và nhầm đường biên. Đang vận hành hệ thống sàng lọc chuẩn PRISMA-2020 trên 1.09 triệu bài báo từ 21 nguồn để lập bản đồ điểm mù cấu trúc, song hành cùng bộ benchmark VQA chống rò rỉ ảnh.',
          evidence: '1.09M bài -> 3,701 bài lõi · 160 tests',
          repoNote: 'Khảo sát & mở rộng · Mở hợp tác nghiên cứu',
        },
        {
          id: 'morpho-decay',
          name: 'Morpho-Decay',
          status: 'in_progress',
          categories: ['game'],
          stack: 'TypeScript · Three.js · Unity 6 · Custom Shaders',
          summary:
            'Điều gì xảy ra khi chính hình học không gian 3D trở thành ngôn ngữ di chuyển và chiến đấu? Đang thử nghiệm đấu trường đa diện sinh thủ tục, chuyển động tốc độ cao và shader HLSL/GLSL tùy biến trên hai bản chơi thử WebGL và Unity 6.',
          evidence: '25K LOC · Bản chơi thử WebGL & Unity 6',
          repoNote: 'Đã có bản chơi thử · Mở hợp tác 3D / Shader',
        },
        {
          id: 'slm-context-compression',
          name: 'Nén ngữ cảnh dài cho mô hình đa phương thức dưới 3B',
          status: 'planned',
          categories: ['ml'],
          stack: 'Compact Multimodal Models (0.5B-3B) · Memory & Efficiency',
          summary:
            'Nén ngữ cảnh theo hướng ngây thơ trên mô hình nhỏ dễ làm vọt chi phí prefill và giảm khả năng suy luận nhiều bước. Sau khi phân tích định lượng 82 bài báo, đang chuẩn bị PoC bộ nhớ hội thoại dài gọn nhẹ cho ngân sách GPU hạn hẹp.',
          evidence: 'Hoàn tất phân tích định lượng 82 bài báo',
          repoNote: 'Chuẩn bị PoC · Mở hợp tác nghiên cứu',
        },
        {
          id: 'visual-structural-probe',
          name: 'Bộ đo độ bảo toàn cấu trúc của Vision Encoder',
          status: 'planned',
          categories: ['vlm', 'ml'],
          stack: 'Vision Backbones · Spatial & Counting Benchmarks',
          summary:
            'Khi VLM đếm sai vật thể hoặc mất biên mảnh, thông tin cấu trúc bị rơi ngay từ bộ mã hóa ảnh hay bị tầng ngôn ngữ ghi đè? Đang thiết kế bộ đo kiểm có kiểm soát để tách bạch khả năng giữ hình học thực sự khỏi suy đoán ngôn ngữ.',
          evidence: 'Đang hoàn thiện giao thức đo kiểm',
          repoNote: 'Thiết kế giao thức · Mở hợp tác nghiên cứu',
        },
        {
          id: 'adaptive-tutor-planner',
          name: 'Mô hình ước lượng trạng thái người học & điều nhịp dạy',
          status: 'planned',
          categories: ['ml'],
          stack: 'Prerequisite Graphs · Cognitive Pacing · Low-Latency CPU',
          summary:
            'Gia sư giỏi luôn biết đúng khoảnh khắc nào nên im lặng chờ học viên tự nghĩ, gợi ý nhẹ hay lùi về vá kiến thức nền. Đang thiết kế bộ ước lượng dưới 25ms trên CPU bám theo đồ thị tiên quyết để tối ưu nhịp dạy và trí nhớ dài hạn.',
          evidence: 'Ngân sách độ trễ <25ms trên CPU',
          repoNote: 'Cột mốc tiếp theo của Lemma · Mở hợp tác',
        },
      ],
    },
    publications: {
      heading: 'Công bố & Giải thưởng',
      paperTitle: 'CATA: Clinical-Aware Topological Adaptation for Generative Medical VQA',
      authors: 'Quang Nguyen, Binh T. Nguyen',
      venue:
        'Kỷ yếu Hội thảo Multimedia Evaluation Benchmark (MediaEval 2026), đồng tổ chức cùng ACM ICMR 2026. Amsterdam, Hà Lan.',
      readPaper: 'Đọc bài báo (PDF)',
      awardLabel: 'Thử thách MediaEval 2026 Medico VQA',
      awardDetail: 'Đạt Top 2 ở Task 2 (Giải thích) và Top 4 ở Task 1 (Trả lời) với mô hình CATA.',
    },
    foundation: {
      educationHeading: 'Học vấn',
      school: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM',
      degree: 'Cử nhân Toán - Tin học',
      period: 'Thg 10 2023 - Dự kiến 2027',
      gpa: 'GPA 8.6 / 10.0',
      skillsHeading: 'Trọng tâm kỹ thuật',
      skillGroups: [
        { label: 'Ngôn ngữ', items: 'Python, Rust, SQL / Cypher' },
        { label: 'Học máy & Đa phương thức', items: 'PyTorch, Vision-Language Models (VLM), QLoRA, Topological Data Analysis' },
        { label: 'Hệ thống LLM & Dữ liệu', items: 'Graph-RAG, Multi-Agent Systems, Neo4j, Qdrant, SymPy, Docker' },
      ],
      contactHeading: 'Liên hệ',
      contactNote:
        'Sẵn sàng trao đổi cho các vị trí AI Engineer / Applied Research (Intern, Fresher, Junior) và các dự án hợp tác nghiên cứu.',
      copyEmail: 'Sao chép email',
      copiedEmail: 'Đã chép',
      downloadCv: 'Tải CV (PDF)',
      footerLine: 'Nguyễn Minh Quang · TP. Hồ Chí Minh, Việt Nam',
    },
    sheetUi: {
      close: 'Đóng chi tiết dự án',
      escHint: 'Esc',
      previousProject: 'Dự án trước',
      nextProject: 'Dự án tiếp',
      copyCommand: 'Sao chép lệnh',
      copied: 'Đã chép',
    },
  },
};
