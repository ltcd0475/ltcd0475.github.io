export type Lang = 'en' | 'vi';
export type ProjectId = 'lemma' | 'proven' | 'cata';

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
} as const;

export const PORTFOLIO_COPY: Record<Lang, PortfolioCopy> = {
  en: {
    nav: {
      work: 'Work',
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
            'Turns textbooks and slides into a prerequisite-ordered course, guides learners step by step on a live board, and checks algebra with SymPy instead of trusting LLM guesswork.',
          stack: ['Python', 'Neo4j', 'Qdrant', 'LangChain', 'SymPy', 'FastEmbed'],
          metrics: [
            { value: '47K LOC', label: 'Python backend, 700+ automated tests' },
            { value: '3 agents', label: 'Tutor, Critic, and Grader verification' },
            { value: '1-3 hop', label: 'Prerequisite Graph-RAG retrieval' },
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
                title: 'Document Ingestion & Prerequisite Graph',
                detail:
                  'Parses PDF, PPTX, and DOCX files into a schema-validated section tree and builds a Neo4j prerequisite graph. Duplicate concepts are merged using 384-d embeddings with batched LLM adjudication.',
              },
              {
                title: 'Small-to-Big Graph-RAG (Reverse HyDE)',
                detail:
                  'Each query matches bilingual study questions indexed in Qdrant, fetches the parent textbook section, and expands its 1-3 hop prerequisite subgraph in Neo4j.',
              },
              {
                title: 'Tutor, Critic, and Grader on a Shared Blackboard',
                detail:
                  'Tutor teaches in short steps with Socratic checkpoints and inline SymPy math verification. Critic checks drafts against the source text and missing prerequisites. Grader checks typed or handwritten steps and logs a misconception only when backed by a verbatim quote.',
              },
              {
                title: 'Call-Stack Dialogue State & Graph-FSRS',
                detail:
                  'Side questions run in isolated context frames and return only a one-sentence summary to the main lesson. Interruptions roll history back to what the learner actually heard, and reviewing a concept gives 0.35x stability credit to its prerequisites in FSRS-4.5.',
              },
            ],
            resultsTitle: 'Live deployment & walkthrough',
            resultsSummary:
              'Deployed publicly on Railway with dual local storage (offline JSON graph + embedded Qdrant) so the full backend runs cleanly with or without external database containers.',
            mediaCaption: 'Recorded session from Lemma live classroom (original colors).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Mar 2026 - Present',
          tagline: 'Rust CLI that stops AI coding agents from writing false-green tests',
          summary:
            'Extracts 3-hop AST call-graph context across 9 languages so coding agents read 71% less code, then injects live code mutations to reject tests that pass without catching real bugs.',
          stack: ['Rust', 'tree-sitter', 'Rayon', 'AST Analysis', 'Mutation Testing'],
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
                title: 'Blind Spec Discovery',
                detail:
                  'Collects requirements from docs, docstrings, git history, and sibling guards before showing the implementation, stopping the agent from mirroring buggy code.',
              },
              {
                title: '9-Language Scoped AST & Call Graph',
                detail:
                  'Uses tree-sitter and Rayon across Python, Rust, Go, TypeScript, JavaScript, C, C++, Java, and C# to return only 3-hop neighbors, compressing monorepo context by 99.4%-99.99%.',
              },
              {
                title: 'RAII Live AST Mutation Gate',
                detail:
                  'Injects small operator bugs on disk, runs the native test suite, feeds surviving mutants back to the agent, and guarantees file restoration via Rust RAII.',
              },
              {
                title: 'Reusable Cross-Repo Failure Memory',
                detail:
                  'Distills recurring missed-bug patterns into short (<80-token) rules that transfer across languages and repositories.',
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
            'Chuyển giáo trình và slide thành lộ trình học theo kiến thức nền, hướng dẫn từng bước trên bảng trực quan và kiểm tra biến đổi đại số bằng SymPy thay vì tin vào dự đoán của LLM.',
          stack: ['Python', 'Neo4j', 'Qdrant', 'LangChain', 'SymPy', 'FastEmbed'],
          metrics: [
            { value: '47K LOC', label: 'Backend Python, hơn 700 bài test' },
            { value: '3 agents', label: 'Tutor, Critic và Grader kiểm chéo' },
            { value: '1-3 bước', label: 'Truy xuất đồ thị tiên quyết' },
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
                title: 'Nạp tài liệu & dựng đồ thị tiên quyết',
                detail:
                  'Phân tách tệp PDF, PPTX và DOCX thành cây mục lục kiểm tra theo schema rồi xây đồ thị kiến thức tiên quyết trên Neo4j. Các khái niệm trùng được gộp bằng embedding 384 chiều kết hợp LLM phân xử theo lô.',
              },
              {
                title: 'Truy xuất Graph-RAG theo hướng Reverse HyDE',
                detail:
                  'Câu hỏi được đối sánh với tập câu hỏi ôn tập song ngữ lưu trong Qdrant, lấy về mục giáo trình cha rồi mở rộng đồ thị kiến thức nền 1-3 bước trên Neo4j.',
              },
              {
                title: 'Ba agent Tutor, Critic, Grader trên bảng chung',
                detail:
                  'Tutor giảng từng bước nhỏ có điểm dừng Socratic và gọi SymPy kiểm tra đại số ngay trong luồng. Critic đối chiếu bản nháp với tài liệu gốc và kiến thức nền còn thiếu. Grader chấm bài gõ hoặc viết tay và chỉ ghi nhận lỗi hiểu sai khi trích được nguyên văn câu trả lời sai.',
              },
              {
                title: 'Ngữ cảnh hội thoại dạng Call-Stack & Graph-FSRS',
                detail:
                  'Câu hỏi phụ chạy trong khung ngữ cảnh tách riêng và chỉ trả về 1 câu tóm tắt cho bài chính. Khi người học ngắt lời, lịch sử tự lùi về đúng đoạn đã nghe; mỗi lần ôn tập sẽ cộng 0.35x điểm ổn định cho kiến thức nền trong FSRS-4.5.',
              },
            ],
            resultsTitle: 'Sản phẩm chạy thật & video minh họa',
            resultsSummary:
              'Đã triển khai công khai trên Railway với cơ chế lưu trữ kép (đồ thị JSON cục bộ + Qdrant nhúng), giúp toàn bộ backend chạy ổn định cả khi không dùng container cơ sở dữ liệu ngoài.',
            mediaCaption: 'Video quay trực tiếp phiên học thực tế trên Lemma (màu gốc).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Thg 3 2026 - Hiện tại',
          tagline: 'Công cụ Rust CLI ngăn coding agent viết các bài test xanh giả',
          summary:
            'Trích xuất đúng vùng ngữ cảnh AST 3 bước trên 9 ngôn ngữ giúp coding agent đọc ít hơn 71% dòng code, sau đó tự chèn lỗi đột biến để bác bỏ các bài test chạy qua nhưng bỏ lọt lỗi thật.',
          stack: ['Rust', 'tree-sitter', 'Rayon', 'Phân tích AST', 'Mutation Testing'],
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
            architectureTitle: 'Quy trình kiểm chứng 4 bước bằng Rust',
            architecturePoints: [
              {
                title: 'Đọc đặc tả trước khi xem code (Blind Spec Discovery)',
                detail:
                  'Thu thập yêu cầu từ tài liệu, docstring, git log và các hàm kiểm tra lân cận trước khi cho agent xem mã cài đặt, tránh việc agent chép ngược lỗi thành kết quả mong đợi.',
              },
              {
                title: 'Chỉ mục AST & Call-Graph trên 9 ngôn ngữ',
                detail:
                  'Dùng tree-sitter và Rayon cho Python, Rust, Go, TypeScript, JavaScript, C, C++, Java và C#, chỉ trả về các hàm liên quan trong 3 bước và nén ngữ cảnh monorepo từ 99.4% đến 99.99%.',
              },
              {
                title: 'Cổng Mutation Testing trực tiếp an toàn bằng RAII',
                detail:
                  'Tự tạo lỗi đột biến toán tử ngay trên đĩa, chạy bộ test gốc của dự án, gửi các lỗi sống sót về cho agent vá và tự động hoàn nguyên mã nguồn nhờ cơ chế RAII của Rust.',
              },
              {
                title: 'Bộ nhớ quy tắc lỗi tái sử dụng liên dự án',
                detail:
                  'Rút gọn các lỗi thường bị bỏ sót thành các quy tắc ngắn (<80 token) để tái sử dụng chéo giữa nhiều ngôn ngữ và repo khác nhau.',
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
