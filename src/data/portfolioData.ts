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
      headline: 'Verified AI systems grounded in math and structure.',
      subtext:
        'Combining topology, knowledge graphs, and AST verification to build reliable multimodal models and agent systems. Top 2 at MediaEval 2026.',
      primaryCta: 'Selected work',
      secondaryCta: 'Download CV',
      triadCaption: 'Select a structural layer to inspect the system',
      triadCore: 'Stochastic Model',
      triadNodes: [
        {
          id: 'lemma',
          title: 'Graph-RAG & SymPy',
          subtitle: 'Prerequisite graphs + symbolic grading',
          tag: 'Lemma',
        },
        {
          id: 'proven',
          title: 'AST & Mutation Gate',
          subtitle: '9-language call graphs + live mutants',
          tag: 'Proven',
        },
        {
          id: 'cata',
          title: 'Topological Features',
          subtitle: 'Cubical TDA + Qwen2.5-3B QLoRA',
          tag: 'CATA',
        },
      ],
    },
    work: {
      eyebrow: 'SELECTED SYSTEMS & RESEARCH',
      heading: 'Three systems built to constrain and verify AI.',
      readArchitecture: 'Read architecture',
      playDemo: 'Play demo',
      pauseDemo: 'Pause demo',
      openFullColorHint: 'Hover or play to inspect live UI colors',
      projects: [
        {
          id: 'lemma',
          name: 'Lemma',
          period: 'Feb 2026 - Present',
          tagline: 'Graph-RAG Multi-Agent Tutor with Verified Mathematical Reasoning',
          summary:
            'Deterministic prerequisite graphs, symbolic SymPy checks, and a call-stack dialogue state that keep an AI tutor grounded step by step.',
          stack: ['Python', 'Neo4j', 'Qdrant', 'LangChain', 'SymPy', 'FastEmbed'],
          metrics: [
            { value: '1-3 hop', label: 'Prerequisite subgraph retrieval' },
            { value: '3 agents', label: 'Tutor, Critic, Grader blackboard' },
            { value: 'Call stack', label: 'Isolated frames + rollback' },
          ],
          links: {
            primaryLabel: 'Live app',
            primaryUrl: LINKS.lemmaLive,
            secondaryLabel: 'GitHub',
            secondaryUrl: LINKS.lemmaRepo,
          },
          sheet: {
            problemTitle: 'Why standard AI tutors fail',
            problemBody:
              'Chatbots dump complete solutions that create an illusion of understanding, hallucinate algebraic steps, let side tangents pollute lesson context, and write unverified guesses into learner memory.',
            architectureTitle: 'Core architecture',
            architecturePoints: [
              {
                title: 'Multimodal Ingestion & Prerequisite Graph',
                detail:
                  'Parses PDF, PPTX, and DOCX sources into a schema-validated section tree and a Neo4j prerequisite knowledge graph, deduplicating concepts via 384-d embeddings plus batched LLM adjudication.',
              },
              {
                title: 'Small-to-Big Reverse-HyDE Graph-RAG',
                detail:
                  'Queries match LLM-generated bilingual questions stored in Qdrant, fetch the parent sections, then expand 1-3 hop prerequisite subgraphs via batched Cypher queries.',
              },
              {
                title: 'Tutor, Critic, Grader Shared Blackboard',
                detail:
                  'Tutor streams lessons with Socratic checkpoints and inline ReAct tools (SymPy symbolic equivalence and gap diagnosis). Critic checks drafts against source context and unlearned prerequisites. Grader checks typed or handwritten steps and persists misconceptions only when backed by a verbatim quote.',
              },
              {
                title: 'Call-Stack Dialogue State & Graph-FSRS',
                detail:
                  'Side questions execute in isolated context frames that return a one-sentence digest to the paused step; interruptions roll history back to what the learner actually heard. Reviewing a concept propagates 0.35x stability credit to learned prerequisites in FSRS-4.5.',
              },
            ],
            resultsTitle: 'Live product & interactive walkthrough',
            resultsSummary:
              'Deployed publicly on Railway with dual local persistence (offline JSON graph + embedded Qdrant) and a 47K-line Python backend covered by 700+ unit and E2E tests.',
            mediaCaption: 'Live classroom session recording from Lemma (full color).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Mar 2026 - Present',
          tagline: 'AST Context & Mutation-Testing Engine for AI Coding Agents',
          summary:
            'A Rust CLI across 9 languages that slices 3-hop AST context and runs live mutation testing so agents cannot ship passing tests over broken logic.',
          stack: ['Rust', 'tree-sitter', 'Rayon', 'AST Analysis', 'Mutation Testing'],
          metrics: [
            { value: '99.4%', label: 'Mutants killed (120 OSS repos)' },
            { value: '-71.2%', label: 'Agent source lines read' },
            { value: '2.1x', label: 'Gain over Flash-to-Pro scaling' },
          ],
          links: {
            primaryLabel: 'GitHub',
            primaryUrl: LINKS.provenRepo,
            secondaryLabel: 'Benchmark report',
            secondaryUrl: LINKS.provenBenchmark,
          },
          sheet: {
            problemTitle: 'The false-green testing problem',
            problemBody:
              'Without deterministic tooling, coding agents read entire source files (wasting over 70% of context) and write shallow tests that exit 0 while missing boundary bugs or legalizing broken implementations.',
            architectureTitle: 'Four-stage Rust verification pipeline',
            architecturePoints: [
              {
                title: 'Blind Spec Discovery',
                detail:
                  'Extracts invariants from docs, docstrings, git history, and sibling guards before exposing implementation code, preventing the agent from mirroring bugs as expected behavior.',
              },
              {
                title: '9-Language Scoped AST & Call Graph',
                detail:
                  'Indexes Python, Rust, Go, TypeScript, JavaScript, C, C++, Java, and C# via tree-sitter and Rayon, returning only 3-hop neighbors and achieving 99.4%-99.99% context compression on monorepos.',
              },
              {
                title: 'RAII Live AST Mutation Gate',
                detail:
                  'Mutates operators directly on disk, executes the native test runner, rejects surviving mutants back to the agent, and guarantees automatic file restoration via Rust RAII.',
              },
              {
                title: 'Cross-Repository Failure Memory',
                detail:
                  'Distills recurring surviving-mutant patterns into concise (<80-token) reusable rules that transfer across languages and repositories.',
              },
            ],
            resultsTitle: 'Empirical benchmarks (120 OSS + 36 fault-seeded repos)',
            resultsSummary:
              'Across 120 open-source repositories (831 AST mutants, 100% native pass baseline), pairing Gemini Flash with Proven outperformed unassisted Gemini Pro while reading 71.2% fewer lines. On 36 fault-seeded repos, Flash + Proven caught 36/36 real bugs with 0% false-green legalization.',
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
          tagline: 'Topology-Aware Vision-Language Model for Medical VQA',
          summary:
            'Injects patch-level cubical persistent homology into visual tokens and decoder adapters of Qwen2.5-3B to fix spatial and counting failures in GI endoscopy.',
          stack: ['PyTorch', 'Qwen2.5-3B', 'QLoRA', 'ViT/timm', 'GUDHI (TDA)'],
          metrics: [
            { value: 'Top 2', label: 'MediaEval 2026 Task 2' },
            { value: '0.472', label: 'BLEU (15,955 test samples)' },
            { value: '8.47/10', label: 'Private judge (3,768 samples)' },
          ],
          links: {
            primaryLabel: 'Read paper (PDF)',
            primaryUrl: LINKS.cataPaper,
            statusNote: 'Research Code · Upon Request',
          },
          sheet: {
            problemTitle: 'Spatial and counting blind spots in medical VLMs',
            problemBody:
              'Generative vision-language models often produce fluent clinical text while missing polyp counts, lesion boundaries, or instrument geometry in gastrointestinal endoscopy images.',
            architectureTitle: 'Clinical-Aware Topological Adaptation',
            architecturePoints: [
              {
                title: 'Patch-Level Cubical Persistent Homology',
                detail:
                  'Computes localized topological descriptors over endoscopic image patches using GUDHI, capturing connected components and loops that remain stable under lighting and viewpoint changes.',
              },
              {
                title: 'Gated Visual TDA Fusion',
                detail:
                  'A residual, gated fusion layer injects patch-level topological descriptors into tokens from a frozen ViT/timm visual encoder before language projection.',
              },
              {
                title: 'Final-8-Layer Gated TDA Adapters + QLoRA',
                detail:
                  'Fine-tunes Qwen2.5-3B-Instruct with QLoRA (r = 16, alpha = 32) while conditioning the last 8 decoder layers with bottleneck Gated TDA Adapters (dim = 32).',
              },
            ],
            resultsTitle: 'Ablation & official MediaEval 2026 evaluation',
            resultsSummary:
              'In ablation on Kvasir-VQA-x1, topological conditioning lifted BLEU from 0.354 to 0.451. The final model reached BLEU 0.472 and ROUGE-L 0.687 on the 15,955-sample test set, earned 8.47/10 overall (9.84 clarity) from the official Qwen3.6-27B judge on 3,768 unseen private samples, and achieved 9.21 factual correctness on Task 2 explanations.',
            tableHeaders: ['Model Variant', 'BLEU', 'ROUGE-L', 'METEOR'],
            tableRows: [
              { config: 'Image-only Baseline (Qwen2.5-3B QLoRA)', col1: '0.354', col2: '0.570', col3: '0.586' },
              { config: '+ Visual TDA Fusion', col1: '0.373', col2: '0.604', col3: '0.619' },
              { config: '+ Visual TDA + Gated TDA Adapter', col1: '0.451', col2: '0.677', col3: '0.687' },
              { config: 'Final CATA (15,955-sample Full Test)', col1: '0.472', col2: '0.687', col3: '0.692', highlight: true },
            ],
            mediaCaption: 'Qualitative GI endoscopy examples and CATA topological saliency heatmaps (authentic medical color).',
          },
        },
      ],
    },
    openSource: {
      heading: 'Open-source tools',
      copyCmd: 'Copy install command',
      copied: 'Copied',
      items: [
        {
          name: 'Runprint (qr)',
          kind: 'PyPI Package · v0.1.14',
          summary:
            'Local-first, zero-telemetry ML experiment and reproducibility tracker capturing git diffs, hardware specs, and metrics in a clean .qr folder.',
          installCmd: 'pip install runprint',
          links: [
            { label: 'PyPI', url: LINKS.runprintPypi },
            { label: 'GitHub', url: LINKS.runprintRepo },
          ],
        },
        {
          name: 'M-YAGNI',
          kind: 'Coding Agent Skill',
          summary:
            'Installable engineering skill balancing concrete-first simplicity with strategic boundaries and low-cost refactorability.',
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
        'Open to AI Engineer and Applied Research roles (Intern, Fresher, Junior) and research collaborations.',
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
      eyebrow: 'KỸ SƯ AI · TOÁN - TIN HỌC',
      headline: 'Hệ thống AI có kiểm chứng từ nền tảng toán và cấu trúc.',
      subtext:
        'Kết hợp tô-pô, đồ thị tri thức và kiểm chứng AST để xây dựng mô hình đa phương thức và hệ thống tác tử đáng tin cậy. Top 2 MediaEval 2026.',
      primaryCta: 'Dự án tiêu biểu',
      secondaryCta: 'Tải CV (PDF)',
      triadCaption: 'Chọn một lớp cấu trúc để xem hệ thống tương ứng',
      triadCore: 'Mô hình AI',
      triadNodes: [
        {
          id: 'lemma',
          title: 'Graph-RAG & SymPy',
          subtitle: 'Đồ thị tiên quyết + chấm toán ký hiệu',
          tag: 'Lemma',
        },
        {
          id: 'proven',
          title: 'AST & Đột biến Mã',
          subtitle: 'Call-graph 9 ngôn ngữ + kiểm thử sống',
          tag: 'Proven',
        },
        {
          id: 'cata',
          title: 'Đặc trưng Tô-pô',
          subtitle: 'Cubical TDA + Qwen2.5-3B QLoRA',
          tag: 'CATA',
        },
      ],
    },
    work: {
      eyebrow: 'HỆ THỐNG & NGHIÊN CỨU TIÊU BIỂU',
      heading: 'Ba hệ thống dùng cấu trúc hình thức để kiểm chứng AI.',
      readArchitecture: 'Xem kiến trúc',
      playDemo: 'Phát video',
      pauseDemo: 'Tạm dừng',
      openFullColorHint: 'Di chuột hoặc phát video để xem màu giao diện thật',
      projects: [
        {
          id: 'lemma',
          name: 'Lemma',
          period: 'Thg 2 2026 - Hiện tại',
          tagline: 'Gia sư Đa tác tử Graph-RAG với Suy luận Toán học Có Kiểm chứng',
          summary:
            'Kết hợp đồ thị tiên quyết Neo4j, kiểm tra ký hiệu SymPy và trạng thái hội thoại dạng call-stack giúp gia sư AI luôn bám sát tài liệu gốc.',
          stack: ['Python', 'Neo4j', 'Qdrant', 'LangChain', 'SymPy', 'FastEmbed'],
          metrics: [
            { value: '1-3 bước', label: 'Mở rộng đồ thị tiên quyết' },
            { value: '3 tác tử', label: 'Tutor, Critic, Grader chung bảng' },
            { value: 'Call stack', label: 'Cô lập ngữ cảnh + hoàn tác' },
          ],
          links: {
            primaryLabel: 'Dùng thử Live',
            primaryUrl: LINKS.lemmaLive,
            secondaryLabel: 'GitHub',
            secondaryUrl: LINKS.lemmaRepo,
          },
          sheet: {
            problemTitle: 'Điểm yếu của chatbot dạy học thông thường',
            problemBody:
              'Chatbot thường đổ ra toàn bộ lời giải tạo ảo giác đã hiểu bài, tự suy diễn sai các bước biến đổi đại số, để câu hỏi rẽ nhánh làm nhiễu bài chính và ghi các suy đoán thiếu căn cứ vào hồ sơ người học.',
            architectureTitle: 'Kiến trúc cốt lõi',
            architecturePoints: [
              {
                title: 'Nạp tài liệu đa phương thức & Đồ thị tiên quyết',
                detail:
                  'Chuyển đổi tệp PDF, PPTX và DOCX thành cây mục lục được kiểm tra schema và đồ thị kiến thức tiên quyết trên Neo4j, gộp khái niệm trùng bằng vector 384 chiều kết hợp phân xử LLM theo lô.',
              },
              {
                title: 'Truy xuất Graph-RAG Reverse-HyDE',
                detail:
                  'Câu hỏi được đối sánh với chỉ mục câu hỏi song ngữ sinh sẵn trong Qdrant, lấy về mục tài liệu cha rồi mở rộng đồ thị con tiên quyết 1-3 bước bằng truy vấn Cypher gộp.',
              },
              {
                title: 'Đội tác tử Tutor, Critic, Grader trên bảng chung',
                detail:
                  'Tutor giảng từng nhịp kèm điểm dừng Socratic và công cụ ReAct (kiểm tra tương đương ký hiệu bằng SymPy, chẩn đoán lỗ hổng kiến thức). Critic đối chiếu bài giảng với nguồn gốc và kiến thức nền chưa học. Grader chấm từng bước gõ hoặc viết tay, chỉ ghi nhận lỗi hiểu sai khi có trích dẫn nguyên văn.',
              },
              {
                title: 'Hội thoại dạng Call-Stack & Graph-FSRS',
                detail:
                  'Câu hỏi phụ chạy trong khung ngữ cảnh cô lập và chỉ trả một câu tóm tắt về bước đang dừng; khi người học ngắt lời, lịch sử tự lùi về đúng phần đã giảng. Ôn tập khái niệm phụ thuộc sẽ lan truyền 0.35x điểm ổn định cho kiến thức nền trong FSRS-4.5.',
              },
            ],
            resultsTitle: 'Sản phẩm chạy thật & video minh họa',
            resultsSummary:
              'Đã triển khai công khai trên Railway với cơ chế lưu trữ kép chạy được ngoại tuyến (đồ thị JSON cục bộ + Qdrant nhúng) trên nền backend Python 47K dòng mã cùng hơn 700 bài kiểm thử đơn vị và E2E.',
            mediaCaption: 'Video quay trực tiếp phiên giảng bài thực tế trên Lemma (màu gốc).',
          },
        },
        {
          id: 'proven',
          name: 'Proven',
          period: 'Thg 3 2026 - Hiện tại',
          tagline: 'Bộ máy Ngữ cảnh AST & Kiểm thử Đột biến cho Tác tử Lập trình AI',
          summary:
            'Công cụ dòng lệnh viết bằng Rust hỗ trợ 9 ngôn ngữ, cắt gọn ngữ cảnh AST 3 bước và chạy kiểm thử đột biến sống để chặn các bài test xanh giả.',
          stack: ['Rust', 'tree-sitter', 'Rayon', 'Phân tích AST', 'Mutation Testing'],
          metrics: [
            { value: '99.4%', label: 'Lỗi đột biến bị bắt (120 repo)' },
            { value: '-71.2%', label: 'Số dòng mã nguồn phải đọc' },
            { value: '2.1x', label: 'Hiệu quả hơn nâng cấp Flash lên Pro' },
          ],
          links: {
            primaryLabel: 'GitHub',
            primaryUrl: LINKS.provenRepo,
            secondaryLabel: 'Báo cáo benchmark',
            secondaryUrl: LINKS.provenBenchmark,
          },
          sheet: {
            problemTitle: 'Ảo giác kiểm thử "xanh giả" của tác tử lập trình',
            problemBody:
              'Khi thiếu công cụ xác định, tác tử lập trình đọc trọn cả tệp mã nguồn (lãng phí hơn 70% ngữ cảnh) và viết các bài test chạy qua (exit 0) nhưng bỏ lọt lỗi biên hoặc hợp thức hóa luôn mã lỗi.',
            architectureTitle: 'Quy trình kiểm chứng 4 tầng bằng Rust',
            architecturePoints: [
              {
                title: 'Khám phá đặc tả mù (Blind Spec Discovery)',
                detail:
                  'Trích xuất bất biến từ tài liệu, docstring, lịch sử git và các điều kiện bảo vệ ở hàm lân cận trước khi cho tác tử xem mã nguồn cài đặt, tránh chép lại lỗi làm kỳ vọng.',
              },
              {
                title: 'Chỉ mục AST & Call-Graph 9 ngôn ngữ',
                detail:
                  'Lập chỉ mục Python, Rust, Go, TypeScript, JavaScript, C, C++, Java và C# bằng tree-sitter và Rayon, chỉ trả về lân cận 3 bước với tỷ lệ nén ngữ cảnh 99.4%-99.99% trên monorepo.',
              },
              {
                title: 'Cổng kiểm thử đột biến AST sống theo cơ chế RAII',
                detail:
                  'Chèn đột biến toán tử trực tiếp trên đĩa, chạy bộ test gốc của dự án, trả các đột biến sống sót về cho tác tử sửa và tự động khôi phục tệp an toàn nhờ Rust RAII.',
              },
              {
                title: 'Bộ nhớ quy tắc lỗi liên dự án',
                detail:
                  'Chưng cất các mẫu đột biến sống sót lặp lại thành các quy tắc ngắn (<80 token) có thể tái sử dụng chéo giữa các ngôn ngữ và kho mã nguồn.',
              },
            ],
            resultsTitle: 'Kết quả thực nghiệm (120 repo mã nguồn mở + 36 repo cấy lỗi)',
            resultsSummary:
              'Trên 120 kho mã nguồn mở (831 đột biến AST, mốc cơ sở 100% test chạy qua), Gemini Flash dùng kèm Proven vượt qua cả Gemini Pro chạy độc lập trong khi đọc ít hơn 71.2% số dòng mã. Trên 36 repo cấy lỗi thật, Flash + Proven bắt trọn 36/36 lỗi với tỷ lệ xanh giả 0%.',
            tableHeaders: ['Cấu hình đánh giá', 'Đột biến bị bắt', 'Repo đạt 100%', 'Dòng mã đọc'],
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
          tagline: 'Mô hình Thị giác - Ngôn ngữ Tích hợp Tô-pô cho Hỏi đáp Y khoa',
          summary:
            'Bổ sung đặc trưng đồng điều bền vững bậc mảng (cubical TDA) vào đặc trưng thị giác và bộ chuyển tiếp bộ giải mã Qwen2.5-3B để khắc phục lỗi đếm và hình dạng trên ảnh nội soi.',
          stack: ['PyTorch', 'Qwen2.5-3B', 'QLoRA', 'ViT/timm', 'GUDHI (TDA)'],
          metrics: [
            { value: 'Top 2', label: 'MediaEval 2026 Task 2' },
            { value: '0.472', label: 'BLEU (15,955 mẫu kiểm thử)' },
            { value: '8.47/10', label: 'Chấm điểm tập ẩn (3,768 mẫu)' },
          ],
          links: {
            primaryLabel: 'Đọc bài báo (PDF)',
            primaryUrl: LINKS.cataPaper,
            statusNote: 'Mã nguồn nghiên cứu · Cung cấp theo yêu cầu',
          },
          sheet: {
            problemTitle: 'Điểm mù không gian và đếm số lượng của VLM y khoa',
            problemBody:
              'Các mô hình thị giác - ngôn ngữ sinh văn bản thường diễn đạt trôi chảy nhưng dễ đếm sai số polyp, nhầm ranh giới tổn thương hoặc bỏ sót hình dạng dụng cụ trên ảnh nội soi tiêu hóa.',
            architectureTitle: 'Thích nghi Tô-pô Nhận thức Lâm sàng (CATA)',
            architecturePoints: [
              {
                title: 'Đồng điều bền vững khối lập phương theo mảng ảnh',
                detail:
                  'Tính toán bộ mô tả tô-pô cục bộ trên các mảng ảnh nội soi bằng GUDHI, nắm bắt thành phần liên thông và vòng kín bền vững trước biến đổi ánh sáng và góc máy.',
              },
              {
                title: 'Khối hợp nhất Visual TDA có cổng (Gated Fusion)',
                detail:
                  'Lớp hợp nhất thặng dư có cổng trộn trực tiếp đặc trưng tô-pô theo mảng vào các token thị giác từ bộ mã hóa ViT/timm đóng băng trước khi chiếu sang không gian ngôn ngữ.',
              },
              {
                title: 'Bộ chuyển tiếp Gated TDA ở 8 tầng cuối + QLoRA',
                detail:
                  'Tinh chỉnh Qwen2.5-3B-Instruct bằng QLoRA (r = 16, alpha = 32), đồng thời điều kiện hóa 8 tầng giải mã cuối cùng qua Gated TDA Adapter nút cổ chai (chiều 32).',
              },
            ],
            resultsTitle: 'Nghiên cứu cắt bỏ (Ablation) & Đánh giá MediaEval 2026',
            resultsSummary:
              'Trong thử nghiệm cắt bỏ trên Kvasir-VQA-x1, đặc trưng tô-pô nâng BLEU từ 0.354 lên 0.451. Mô hình hoàn chỉnh đạt BLEU 0.472 và ROUGE-L 0.687 trên 15,955 mẫu, đạt 8.47/10 tổng thể (9.84 độ rõ ràng) từ giám khảo Qwen3.6-27B trên 3,768 mẫu tập ẩn và 9.21 độ chính xác thực tế ở Task 2.',
            tableHeaders: ['Biến thể mô hình', 'BLEU', 'ROUGE-L', 'METEOR'],
            tableRows: [
              { config: 'Mô hình cơ sở chỉ dùng ảnh (Qwen2.5-3B QLoRA)', col1: '0.354', col2: '0.570', col3: '0.586' },
              { config: '+ Hợp nhất Visual TDA', col1: '0.373', col2: '0.604', col3: '0.619' },
              { config: '+ Visual TDA + Gated TDA Adapter', col1: '0.451', col2: '0.677', col3: '0.687' },
              { config: 'CATA hoàn chỉnh (15,955 mẫu kiểm thử)', col1: '0.472', col2: '0.687', col3: '0.692', highlight: true },
            ],
            mediaCaption: 'Ví dụ định tính ảnh nội soi tiêu hóa và bản đồ nhiệt tô-pô của CATA (màu y khoa gốc).',
          },
        },
      ],
    },
    openSource: {
      heading: 'Công cụ mã nguồn mở khác',
      copyCmd: 'Sao chép lệnh cài',
      copied: 'Đã chép',
      items: [
        {
          name: 'Runprint (qr)',
          kind: 'Gói PyPI · v0.1.14',
          summary:
            'Trình theo dõi thí nghiệm và tái lập mô hình ML chạy hoàn toàn cục bộ, tự động lưu bản vá git, cấu hình phần cứng và chỉ số vào thư mục .qr.',
          installCmd: 'pip install runprint',
          links: [
            { label: 'PyPI', url: LINKS.runprintPypi },
            { label: 'GitHub', url: LINKS.runprintRepo },
          ],
        },
        {
          name: 'M-YAGNI',
          kind: 'Kỹ năng cho Tác tử Lập trình',
          summary:
            'Bộ quy tắc kỹ thuật có thể cài đặt giúp cân bằng giữa sự tối giản thực dụng với ranh giới kiến trúc sạch và dễ tái cấu trúc.',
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
        { label: 'Học máy & Đa phương thức', items: 'PyTorch, Mô hình Thị giác - Ngôn ngữ (VLM), QLoRA, Phân tích Dữ liệu Tô-pô' },
        { label: 'Hệ thống LLM & Dữ liệu', items: 'Graph-RAG, Hệ thống Đa tác tử, Neo4j, Qdrant, SymPy, Docker' },
      ],
      contactHeading: 'Liên hệ',
      contactNote:
        'Sẵn sàng trao đổi cho các vị trí Kỹ sư AI / Nghiên cứu Ứng dụng (Intern, Fresher, Junior) và hợp tác nghiên cứu.',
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
