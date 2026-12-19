export type VerificationStatus = 'verified' | 'stated' | 'note';

export type ProjectCategory =
  | 'All'
  | 'LLM & Agents'
  | 'Retrieval & Ranking'
  | 'Computer Vision'
  | 'Bio & Tabular ML'
  | 'Voice & Audio'
  | 'Robotics';

export interface Receipt {
  label: string;
  value: string;
  detail: string;
  status: VerificationStatus;
}

export interface Project {
  id: string;
  name: string;
  shortTitle: string;
  tagline: string;
  year: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  github?: string;
  teamNote?: string;
  featured: boolean;
  headlineMetric: string;
  headlineUnit: string;
  headlineContext: string;
  evidenceSummary: string;
  stack: string[];
  problem: string;
  architecture: string[];
  receipts: Receipt[];
  honestCaveat: string;
  statusBadge?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  product?: string;
  location: string;
  dates: string;
  summary: string;
  highlightMetric: string;
  highlightUnit: string;
  points: {
    text: string;
    metric?: string;
  }[];
  stack: string[];
  note: string;
}

export interface BenchmarkBar {
  label: string;
  value: number;
  sublabel: string;
  highlight?: boolean;
  circular?: boolean;
}

export interface Profile {
  name: string;
  displayName: string;
  role: string;
  location: string;
  degree: string;
  institution: string;
  dates: string;
  cgpa: string;
  targeting: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  ieee: string;
  bio: string;
  heroMetric: string;
  heroUnit: string;
  heroEvidence: string;
  coursework: string[];
}

export const PROFILE: Profile = {
  name: 'Om Pratap Tilwar',
  displayName: 'Om Tilwar',
  role: 'Machine-learning & AI engineer',
  location: 'Nagpur, India',
  degree: 'B.Tech in Electronics and Communication Engineering (IoT)',
  institution: 'Indian Institute of Information Technology, Nagpur',
  dates: 'Aug 2023 – May 2027',
  cgpa: '8.40',
  targeting: 'Open to ML / AI internships and 2027 full-time roles',
  phone: '+91 62639 28015',
  email: 'omtilwar@gmail.com',
  github: 'https://github.com/OmTilwar',
  linkedin: 'https://www.linkedin.com/in/omtilwar',
  ieee: 'https://ieeexplore.ieee.org/document/11448187/',
  bio: 'I build retrieval systems, LLM agents, voice pipelines, and vision models — and I show how every number was measured. No invented benchmarks, no cherry-picked splits, no black-box claims.',
  heroMetric: '0.9837',
  heroUnit: 'macro F0.5',
  heroEvidence:
    'Amazon ML Challenge 2026 public leaderboard: 9.97M noisy business records matched to 1.73M entities. Ranked 724th with a team of two.',
  coursework: [
    'Data Structures & Algorithms',
    'Machine Learning',
    'DBMS',
    'Probability & Statistics',
    'Object-Oriented Programming',
    'Digital Signal Processing',
    'Computer Networks',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'design-stencil',
    role: 'Freelance AI Engineer',
    company: 'Design Stencil',
    product: 'Navaa — WhatsApp AI Task Assistant',
    location: 'Remote',
    dates: 'Oct 2026 – Present',
    highlightMetric: '46',
    highlightUnit: 'merged PRs',
    summary:
      'Worked on Navaa, a WhatsApp AI task assistant that turns English, Hindi, and Hinglish messages and voice notes into tasks on a web board. Private codebase; metrics below come from PRs #21–#80 and the project log.',
    points: [
      {
        text: 'Re-architected message handling (10–12 Nov) from an intent router with 31 ordered handlers and ~50 keyword rules into a single structured-output LLM reader emitting 20 typed actions plus a reusable flow engine covering 11 flow families, deleting 10.4k lines of legacy code.',
        metric: '−10,433 lines',
      },
      {
        text: 'Built the LLM evaluation harness: a 143-case reader eval plus a chat simulator replaying 132 multi-turn WhatsApp turns across 47 conversations through the real bot on Dockerized Postgres, run nightly in GitHub Actions.',
        metric: '132/132 turns',
      },
      {
        text: 'Integrated Deepgram speech-to-text for WhatsApp voice notes, passing team names, departments, and open task titles as keyterms (e.g. "Dwali real for Tanawi" → "Diwali reel for Tanay"). Streamed audio straight into Deepgram with zero audio stored.',
        metric: '1.7–2.9 s',
      },
      {
        text: 'Made retried WhatsApp messages idempotent by persisting the reader output before executing writes and tagging each write with an action key so duplicates never fire twice.',
        metric: '810 Jest tests',
      },
      {
        text: 'Migrated the reader to gpt-6-luna after re-running every eval suite, lowering list-price cost per 1,000 messages from $0.82 to $0.48. Earlier Oct profiling also cut router median latency from 2.4 s to 2.0 s by tuning reasoning effort.',
        metric: '$0.82 → $0.48',
      },
      {
        text: 'Added an automated bug-report pipeline (enabled for internal team testing) that flags looping replies, pushback, and quick undos, capturing the last 15 messages and opening a GitHub issue per report.',
      },
    ],
    stack: [
      'TypeScript',
      'Node.js',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'OpenAI API',
      'Deepgram',
      'WhatsApp Cloud API',
      'Jest',
      'Docker',
      'GitHub Actions',
    ],
    note: 'Private repository — no code or user counts published. The original intent router was built by a teammate; I extended it in October and replaced it with the reader + flow engine in November.',
  },
  {
    id: 'iiit-nagpur-research',
    role: 'Research Intern',
    company: 'IIIT Nagpur',
    location: 'Nagpur, Maharashtra',
    dates: 'Aug 2025 – Feb 2026',
    highlightMetric: '<30 ms',
    highlightUnit: 'edge latency',
    summary:
      'Dense object detection for precision agriculture on aerial and field imagery, taken from dataset curation through INT8 edge deployment.',
    points: [
      {
        text: 'Improved YOLOv8 dense object detection (25 objects/frame) across a 3,200+ annotated-instance Roboflow dataset of aerial and field imagery, lifting mAP by 8.4%.',
        metric: '+8.4% mAP',
      },
      {
        text: 'Integrated disease detection into the precision-agriculture pipeline, improving downstream crop yield prediction by 14%.',
        metric: '+14% yield pred.',
      },
      {
        text: 'Deployed the model on Raspberry Pi 5B + Hailo-8 via ONNX export → INT8 quantization → HEF compilation, keeping inference under 30 ms on Linux edge hardware.',
        metric: '<30 ms',
      },
    ],
    stack: ['Python', 'YOLOv8', 'PyTorch', 'ONNX', 'INT8 Quantization', 'Hailo-8', 'Raspberry Pi 5', 'Linux'],
    note: 'Metrics are self-reported from internship work. The IEEE Xplore publication (April 2026) covers a separate deep-learning topic (full-body gender detection on DeepFashion).',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'amazon-er',
    name: 'Entity resolution at 10M scale',
    shortTitle: 'Amazon ML Challenge 2026',
    tagline:
      'Multilingual retrieval, LightGBM ranking, and four cross-encoders matching 9.97M noisy business records to 1.73M entities.',
    year: '2026',
    categories: ['Retrieval & Ranking', 'Bio & Tabular ML'],
    github: 'https://github.com/OmTilwar/amazon-ml-challenge-2026-entity-resolution',
    teamNote: 'Team of 2 (Om Tilwar, Vedant Badukale)',
    featured: true,
    headlineMetric: '0.9837',
    headlineUnit: 'macro F0.5',
    headlineContext: 'Public leaderboard · Rank 724',
    evidenceSummary:
      'Blocking recall rose 98.29% → 99.31% (+1.02 pts); Stage-1 ranker kept 99.89% of reachable true pairs in 29.9M candidates.',
    stack: [
      'Python',
      'PyTorch',
      'multilingual-e5',
      'bge-reranker-v2-m3',
      'mDeBERTa-v3',
      'LightGBM',
      'Polars',
      'AWS S3 / SageMaker',
      'Modal',
    ],
    problem:
      'Match 9,969,589 noisy multilingual records across the US, India, and France (typos, F/K/A & DBA aliases, Devanagari/Kannada scripts, missing addresses, and distractor entities that match nothing) to 1,732,544 clean reference entities under a precision-heavy macro F0.5 metric. France had zero training labels.',
    architecture: [
      'Country-agnostic normalization: NFKC, Devanagari/Kannada transliteration, legal-suffix canonicalization, alias splitting, and postcode/house-number extraction (only 10.7% of true matches were string-equal names).',
      'Blocking: fine-tuned multilingual-e5-base bi-encoder (trained on 3M pairs with in-batch negatives) top-20 per country plus exact keys.',
      'Stage-1 LightGBM ranker (~40 features) trimming candidates to 29.9M pairs while retaining 99.89% of reachable true pairs.',
      'Ensemble of 4 fine-tuned cross-encoders (2× bge-reranker-v2-m3, 2× mDeBERTa-v3-base) stacked with cross-fitted LightGBM and a query-level gate.',
      'Precision-first decision layer with per-country budgets, per-entity caps, and ambiguity drops (removed 6,890 risky merges in France).',
    ],
    receipts: [
      {
        label: 'Public leaderboard macro F0.5',
        value: '0.9837',
        detail: 'Progressed 0.894 → 0.934 → 0.9735 → 0.9837 across 18 iterations (rank 724th; team of 2).',
        status: 'stated',
      },
      {
        label: 'Orphan-simulated validation F0.5',
        value: '0.9930',
        detail: 'Removed 25% of reference entities in val folds to mirror test distractors. Largest single LB gain: +0.0043 F0.5.',
        status: 'stated',
      },
      {
        label: 'Blocking pair recall',
        value: '99.31%',
        detail: 'Up from 98.29% (+1.02 pts) after contrastive fine-tuning on 3M pairs.',
        status: 'stated',
      },
      {
        label: 'France self-training (zero-label domain)',
        value: '7.2% → 4.9%',
        detail: 'Share of uncertain records after 3 rounds of high-confidence multi-model pseudo-labelling.',
        status: 'stated',
      },
      {
        label: 'Error analysis (unrecoverable val misses)',
        value: '10 / 4,507',
        detail: 'Only 10 retrieval misses across all 4,507 unrecoverable val matches; >50% were unresolvable from the data itself.',
        status: 'stated',
      },
    ],
    honestCaveat:
      '0.9930 is orphan-simulated validation, never the leaderboard score (0.9837). Final submission reproduces byte-for-byte with idempotent S3-backed stages.',
  },
  {
    id: 'missense-ml',
    name: 'Pathogenic missense prediction',
    shortTitle: 'B.Tech Major Project · IIIT Nagpur',
    tagline:
      'Leakage-controlled ClinVar time-travel benchmark combining XGBoost, ESM-2 650M, AlphaFold structure, and SHAP — including where calibration fails.',
    year: '2026–27',
    categories: ['Bio & Tabular ML'],
    github: 'https://github.com/OmTilwar/missense-pathogenicity-prediction',
    teamNote: 'Team of 3 (Piyush Gupta, Om Tilwar, Varun Tripathi) · Guide: Dr. Nikhil Dhengre',
    featured: true,
    headlineMetric: '0.987',
    headlineUnit: 'time-travel AUROC',
    headlineContext: 'n = 124,139 variants post-Jan 2023',
    evidenceSummary:
      'Beats REVEL (0.975) and AlphaMissense (0.966) on non-circular ClinVar variants labelled after the training era; AUPRC 0.967.',
    stack: ['Python', 'XGBoost', 'ESM-2 650M', 'PyTorch', 'AlphaFold', 'SHAP', 'Streamlit'],
    problem:
      'Published variant-effect predictors often suffer from data circularity (ClinVar overlap or gene identity leakage). We enforced strict leakage guards in code and evaluated on a temporal split: trained on ClinVar 2023-01 (91,261 variants) and tested on 124,139 variants first given confident labels after Jan 2023.',
    architecture: [
      'Enforced 5 code-level leakage rules: ClinVar only as labels, existing predictors only as comparison baselines, temporal test split, gene-disjoint CV, and train-only PCA/calibration.',
      'Combined gnomAD allele frequencies, phyloP conservation, UniProt functional site context, AlphaFold structural burial/pLDDT, and ESM-2 650M embeddings + zero-shot LLR.',
      'Evaluated across three escalating splits: random 80/20 (0.992), gene-disjoint 5-fold (0.988), and primary time-travel test (0.987).',
      'Replicated Brandes 2023 (ESM1b LLR), Grimm 2015 (circularity check), and Pejaver 2022 (ClinGen PP3/BP4 local-posterior thresholds) with an interactive Streamlit app.',
    ],
    receipts: [
      {
        label: 'Time-travel test (primary, n=124,139)',
        value: '0.987 AUROC',
        detail: '95% CI 0.986–0.987, AUPRC 0.967. Non-circular baselines: REVEL 0.975, AlphaMissense 0.966, CADD 0.939.',
        status: 'verified',
      },
      {
        label: 'Rare variants (AF < 1e−4, n=71,570)',
        value: '0.983 AUROC',
        detail: 'AUPRC 0.975 vs REVEL 0.973 and AlphaMissense 0.963 — does not rely only on common-variant allele frequency.',
        status: 'verified',
      },
      {
        label: 'Unseen genes (n=26,268, 405 pathogenic)',
        value: '0.813 AUPRC',
        detail: 'Best AUPRC among non-circular tools (AlphaMissense 0.759, REVEL 0.646), though AUROC 0.973 trails AlphaMissense (0.986).',
        status: 'verified',
      },
      {
        label: 'Calibration drift (honest negative result)',
        value: 'ECE 0.015 → 0.065',
        detail: 'In-distribution ECE 0.015 rises to 0.084 on time-travel; EM label-shift correction recovers part of it to 0.065.',
        status: 'verified',
      },
    ],
    honestCaveat:
      'Research use only — not a clinical diagnostic. Under time shift, Model D passes all BP4 levels and PP3_Strong (LR 59.3) but fails PP3 Moderate/Supporting; gnomAD/dbNSFP annotations are 2026 releases rather than frozen at 2023.',
  },
  {
    id: 'resume-agent',
    name: 'ResumeAgent',
    shortTitle: 'Self-Correcting LangGraph Pipeline',
    tagline:
      '14-node LangGraph agent that turns a job description into a one-page LaTeX resume, with code-enforced truth guards and an LLM-as-judge check.',
    year: '2026',
    categories: ['LLM & Agents'],
    github: 'https://github.com/OmTilwar/resume-agent',
    featured: true,
    headlineMetric: '97.9%',
    headlineUnit: 'error catch rate',
    headlineContext: 'Seeded-error benchmark · 2.0% false flags',
    evidenceSummary:
      'Code rules + LLM judge on 336 scored bullets (out of 411 seeded corrupted/clean); 172 pytest tests including fake-LLM end-to-end injection runs.',
    stack: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'OpenRouter', 'Pydantic', 'Jinja2', 'pytest', 'LaTeX'],
    problem:
      'LLM resume generators hallucinate metrics, swap domains, and silently break one-page LaTeX budgets. I built a deterministic-first agent backed by a YAML knowledge base of verified, stated, and banned facts so unverified claims cannot ship.',
    architecture: [
      '14-node LangGraph graph with explicit conditional loops: ingest → cached JD analysis → deterministic project scoring → 3 parallel writers → validate ⇄ fix (≤2 rounds) → fallback → Jinja2/pdflatex → layout check ⇄ trim/fill.',
      'Code-enforced truth guards verify every number maps to a cited fact, blocking banned phrases, analogy clauses, institution swaps, and % vs pts errors.',
      'LLM-as-judge compares each bullet against full project context to catch subtle wording drift (e.g. "images" vs "annotated instances").',
      '5 model roles routed through OpenRouter with automatic fallbacks; LangSmith traces every call nested under its graph node.',
    ],
    receipts: [
      {
        label: 'Seeded-error benchmark (336 / 411 scored)',
        value: '97.9% catch',
        detail: '2.0% false-flag rate vs rules alone (56.2% at 0.0%). Adding project context cut judge false flags from 28.5% → 2.0%.',
        status: 'verified',
      },
      {
        label: 'Automated test suite',
        value: '172 pytest',
        detail: 'Includes an offline end-to-end run with a fake LLM injecting fabricated and drifted bullets.',
        status: 'verified',
      },
      {
        label: 'Token cost optimization (LangSmith)',
        value: '41k → 20k tok',
        detail: 'Moving length checks into code cut fixer tokens 26k → 6k (~$0.002/resume, under a minute).',
        status: 'stated',
      },
    ],
    honestCaveat:
      'Personal tool, not a SaaS product. 75 of the 411 seeded items remain to be scored, and the 50-JD end-to-end evaluation is still pending.',
  },
  {
    id: 'propvox',
    name: 'PropVox AI',
    shortTitle: 'Bilingual Real-Time Phone Agent',
    tagline:
      'Twilio Media Streams voice agent in English and Hinglish with instant filler audio, barge-in cancellation, and cross-call CRM memory.',
    year: '2026',
    categories: ['Voice & Audio', 'LLM & Agents'],
    github: 'https://github.com/OmTilwar/PropVox',
    featured: true,
    headlineMetric: '~300 ms',
    headlineUnit: 'reaction latency',
    headlineContext: '300–500 ms perceived vs 740–935 ms before',
    evidenceSummary:
      'One Python asyncio WebSocket server piping Deepgram Nova-3 STT → Llama 3.3 70B (OpenRouter on Groq) → Sarvam bulbul:v3 TTS.',
    stack: ['Python', 'asyncio', 'WebSockets', 'Twilio', 'Deepgram Nova-3', 'Groq / OpenRouter', 'Sarvam AI', 'Redis', 'Docker'],
    problem:
      'LLM phone agents feel awkward because TTS startup delays leave dead air after every caller turn. PropVox hides synthesis latency with context-matched filler audio while streaming English–Hindi code-switched replies.',
    architecture: [
      'Deepgram Nova-3 streaming STT accumulates is_final segments until speech_final with 100 ms endpointing tuned for English–Hindi code-switching.',
      'LLM opens every turn with a filler tag (e.g. [neutral_hmm]) mapped to a pre-decoded 8 kHz μ-law clip sent immediately over Twilio.',
      'TTS WebSocket is pre-warmed while the LLM thinks; Hindi-aware sentence splitting (including ।, skipping decimals like 2.5) enables sentence-by-sentence streaming.',
      'Barge-in cancels in-flight LLM/TTS tasks on interim transcripts and emits Twilio clear; post-call LLM merges CRM state into Redis/JSON.',
    ],
    receipts: [
      {
        label: 'Perceived reply latency',
        value: '300–500 ms',
        detail: 'Cut from 740–935 ms before pre-decoded filler audio; caller hears a reaction ~300 ms after speech ends.',
        status: 'stated',
      },
      {
        label: 'LLM first-token latency (from India)',
        value: '370–430 ms',
        detail: 'OpenRouter pinned to Groq (Llama 3.3 70B) with automatic host and backup-model fallback.',
        status: 'stated',
      },
      {
        label: 'In-call & cross-call memory',
        value: '6 turns + CRM',
        detail: 'Last 6 exchanges kept verbatim with older ones folded; cross-call profile persisted with absolute IST dates.',
        status: 'verified',
      },
    ],
    honestCaveat:
      'Latency figures come from the repo’s benchmark scripts and system evaluation report (3 rounds per model/scenario), not third-party call traffic. Repo contains the Twilio phone backend only.',
  },
  {
    id: 'finsight',
    name: 'FinSight AI',
    shortTitle: 'Privacy-First Banking Assistant',
    tagline:
      'Local Llama-3-8B assistant with hybrid BM25 + Pinecone retrieval and deterministic function-calling for numeric account queries.',
    year: '2026',
    categories: ['LLM & Agents', 'Retrieval & Ranking'],
    github: 'https://github.com/OmTilwar/FinSight-AI',
    featured: true,
    headlineMetric: '66.45%',
    headlineUnit: 'Top-1 retrieval',
    headlineContext: '762 banking queries · +5.92 pts vs TF-IDF',
    evidenceSummary:
      'Replacing TF-IDF with BM25 lifted Top-1 from 60.53% → 66.45% and Top-3 from 78.29% → 83.55% (+5.26 pts).',
    stack: ['Python', 'FastAPI', 'Llama-3 (GGUF)', 'llama.cpp', 'Pinecone', 'BM25', 'React', 'Vite'],
    problem:
      'Banking assistants cannot leak customer data to third-party APIs or let an LLM improvise balance numbers. FinSight runs quantized Llama-3-8B locally and routes structured queries to deterministic tools.',
    architecture: [
      '4-stage pipeline: BM25 lexical retrieval → Pinecone semantic fallback → deterministic function-calling → grounded Llama-3-8B (GGUF) generation.',
      'Confidence thresholds route strict keyword matches vs semantic queries (TF-IDF 0.65, Pinecone 0.55).',
      'Deterministic Python tools handle balance checks and loan eligibility so numeric answers never come from model weights.',
      'Full-stack FastAPI backend with Pydantic validation and a React (Vite) frontend with voice input.',
    ],
    receipts: [
      {
        label: 'Lexical retrieval benchmark (n=762)',
        value: '66.45% Top-1',
        detail: 'BM25 vs TF-IDF: Top-1 60.53% → 66.45% (+5.92 pts); Top-3 78.29% → 83.55% (+5.26 pts).',
        status: 'verified',
      },
      {
        label: 'Tool grounding',
        value: 'Deterministic',
        detail: 'Balance checks and loan eligibility execute in Python functions, isolating numeric math from the LLM.',
        status: 'verified',
      },
      {
        label: 'Domain adaptation (small set)',
        value: '150+ Q&A pairs',
        detail: 'LoRA fine-tuning experiment via Unsloth for banking phrasing — kept secondary due to small dataset size.',
        status: 'stated',
      },
    ],
    honestCaveat:
      'An earlier custom 7-question heuristic script in the repo was mislabelled as "Ragas" and has been excluded and corrected on GitHub. A full 200+ question live generation eval is planned next.',
  },
  {
    id: 'medvision',
    name: 'MedVision',
    shortTitle: 'Medical Imaging AI Toolkit',
    tagline:
      'Chest X-ray classification, from-scratch U-Net lung segmentation, DICOM PS3.15 de-identification, and OCR PHI scrubbing behind a Dockerized FastAPI service.',
    year: '2026',
    categories: ['Computer Vision'],
    github: 'https://github.com/OmTilwar/medvision',
    featured: true,
    headlineMetric: '0.975',
    headlineUnit: 'lung Dice',
    headlineContext: '5-fold patient CV (n=138) · 91.8% clf acc',
    evidenceSummary:
      'Classifier: 91.8% accuracy, 0.974 AUC-ROC, 92.3% sensitivity, 91.0% specificity on 624 held-out X-rays. 64 pytest tests.',
    stack: ['Python', 'PyTorch', 'U-Net', 'ResNet-18', 'OpenCV', 'Tesseract OCR', 'pydicom', 'FastAPI', 'Docker'],
    problem:
      'Medical imaging demos usually stop at a notebook classifier. MedVision pairs validated chest X-ray classification and segmentation with clinical privacy primitives (DICOM metadata anonymization + burned-in text scrubbing).',
    architecture: [
      'ResNet-18 transfer-learning classifier (layer1 frozen) trained on 5,800+ chest X-rays, evaluated on the 624-image held-out test set.',
      'From-scratch U-Net (17.3M params, Dice+BCE loss, cosine annealing) cross-validated strictly at patient level across 138 NLM Montgomery chest X-rays.',
      'DICOM PS3.15 Annex E de-identification across 25+ PHI tags with UID regeneration, plus Tesseract OCR + regex NER for burned-in names, MRNs, dates, SSNs, and phones.',
      'Grad-CAM overlays and CT windowing presets served via 6 Dockerized FastAPI endpoints with Pydantic schemas.',
    ],
    receipts: [
      {
        label: 'ResNet-18 test set (n=624: 234 normal / 390 pneumonia)',
        value: '91.8% acc · 0.974 AUC',
        detail: '92.3% sensitivity, 91.0% specificity, PPV 94.5%, NPV 87.6% (saved JSON artifact).',
        status: 'verified',
      },
      {
        label: 'U-Net lung segmentation (n=138 Montgomery)',
        value: '0.975 ± 0.020 Dice',
        detail: 'Patient-level 5-fold CV, IoU 0.951 ± 0.035, median Dice 0.981. Replaced an earlier synthetic-data run.',
        status: 'verified',
      },
      {
        label: 'API & test coverage',
        value: '6 endpoints · 64 tests',
        detail: 'Classify, segment, convert, anonymize, de-identify, and health endpoints validated with pytest.',
        status: 'verified',
      },
    ],
    honestCaveat:
      'Public research datasets only — not cleared for clinical diagnosis. Older heuristic RAG checks and synthetic segmentation numbers are permanently retired.',
  },
  {
    id: 'authnet',
    name: 'AuthNet',
    shortTitle: 'Texture Visual Fingerprinting',
    tagline:
      'Deep metric learning on the DTD texture benchmark with ONNX INT8 quantization (4× smaller) and embedding-similarity Grad-CAM.',
    year: '2026',
    categories: ['Computer Vision', 'Retrieval & Ranking'],
    github: 'https://github.com/OmTilwar/authnet',
    featured: true,
    headlineMetric: '64.5%',
    headlineUnit: 'Recall@1',
    headlineContext: '1,880 test images · 47 classes (~30× random)',
    evidenceSummary:
      'ONNX INT8 shrunk the model 43.3 MB → 10.9 MB (max diff 7.45e−08), cutting CPU latency from 14.78 ms to 8 ms.',
    stack: ['Python', 'PyTorch', 'pytorch-metric-learning', 'ONNX Runtime', 'FastAPI', 'Grad-CAM'],
    problem:
      'As a proxy prototype for fine-grained surface authentication, standard classification fails when new textures appear at test time. AuthNet embeds patches into a 128-dim L2-normalized metric space for gallery retrieval and pairwise verification.',
    architecture: [
      'ResNet-18 backbone trained with Multi-Similarity Loss (α=2, β=50), MultiSimilarityMiner, and MPerClassSampler (8/class).',
      'Quantized to ONNX INT8 (4× compression) with verified numerical parity against PyTorch.',
      'Custom Grad-CAM targeting embedding similarity rather than class logits to visualize which texture regions drove a match.',
      'FastAPI service (/authenticate, /fingerprint, /explain, /health) backed by 26 unit and integration tests.',
    ],
    receipts: [
      {
        label: 'Retrieval metrics (DTD, n=1,880, 47 classes)',
        value: '64.52% Recall@1',
        detail: 'Recall@2/4/8: 73.88% / 80.16% / 84.10%, mAP 48.97%, NMI 0.70 (random baseline: 2.1%).',
        status: 'verified',
      },
      {
        label: 'ONNX INT8 compression & speed',
        value: '43.3 → 10.9 MB',
        detail: 'Max output drift 7.45e−08. CPU 14.78 ms → 8 ms; RTX 4050 GPU median 2.4 ms.',
        status: 'stated',
      },
      {
        label: 'API test suite',
        value: '26 pytest tests',
        detail: 'Unit and integration checks across gallery retrieval, verification, and explainability endpoints.',
        status: 'verified',
      },
    ],
    honestCaveat:
      'DTD is a public texture dataset, not genuine/counterfeit product pairs. This is a texture-fingerprinting prototype, never claimed as production counterfeit detection.',
  },
];

export const ARCHIVE_PROJECTS: Project[] = [
  {
    id: 'submarine-driver',
    name: 'Submarine Driver Framework',
    shortTitle: 'C++17 / ROS2 AUV Suite',
    tagline: 'Modular underwater-vehicle actuator & sensor drivers with a 12-state 6-DOF EKF and SIL noise simulation.',
    year: '2026',
    categories: ['Robotics'],
    github: 'https://github.com/OmTilwar/submarine-driver-framework',
    featured: false,
    headlineMetric: '50',
    headlineUnit: 'GTest CI tests',
    headlineContext: '12-state 6-DOF EKF',
    evidenceSummary: 'Dual-mode pure C++17 core + ROS2 wrappers, T200/T500 thruster curves, IMU/DVL/depth noise injection.',
    stack: ['C++17', 'ROS2', 'CMake', 'GTest', 'URDF', 'RViz', 'GitHub Actions'],
    problem: 'Needed clean, ROS-independent driver abstractions with realistic underwater sensor faults for software-in-the-loop testing.',
    architecture: [
      'Pure C++17 core using RAII and abstract bases (DriverBase, SensorBase, ActuatorBase) with optional ROS2 wrappers.',
      '12-state 6-DOF EKF fusing 200 Hz IMU, 50 Hz DVL (with bottom-lock loss), and seawater-compensated depth.',
      'T200/T500 quadratic PWM thrust curves, deadband compensation, force saturation, and thermal limits.',
    ],
    receipts: [
      { label: 'Unit tests in CI', value: '50 GTest', detail: 'CMake + CTest running in GitHub Actions.', status: 'stated' },
      { label: 'State estimator', value: '12-state EKF', detail: '6-DOF fusion across simulated IMU, DVL, and depth sensors.', status: 'stated' },
    ],
    honestCaveat: 'Simulated sensors and SIL trajectories (circle, figure-8, straight) — no physical tank/sea trials logged.',
  },
  {
    id: 'vio',
    name: 'Visual-Inertial Odometry',
    shortTitle: 'Camera–IMU Sensor Fusion',
    tagline: 'C++17/ROS2 VIO pipeline fusing ORB visual tracking and IMU propagation via an Eigen3 EKF.',
    year: '2026',
    categories: ['Robotics'],
    github: 'https://github.com/OmTilwar/visual-inertial-odometry',
    featured: false,
    headlineMetric: '6-DOF',
    headlineUnit: 'pose fusion',
    headlineContext: 'GPS-denied tracking',
    evidenceSummary: 'ORB features, Hamming matching, Essential Matrix motion recovery, Eigen3 EKF publishing PoseStamped + TF2.',
    stack: ['C++17', 'ROS2', 'OpenCV', 'Eigen3', 'CMake', 'GTest'],
    problem: 'Real-time pose estimation in GPS-denied environments using tightly structured camera–IMU fusion.',
    architecture: [
      'ORB feature extraction, Hamming matching, and Essential Matrix decomposition for frame-to-frame motion.',
      'Eigen3 EKF with high-rate IMU predict and visual update steps; standalone C++ core with ROS2 publishers.',
    ],
    receipts: [
      { label: 'Pipeline', value: 'Standalone + ROS2', detail: 'Subscribes /camera/image_raw & /imu/data, publishes PoseStamped + TF2.', status: 'stated' },
    ],
    honestCaveat: 'No quantitative ATE/RPE benchmark on EuRoC MAV or TUM-VI yet.',
  },
  {
    id: 'photoretouch',
    name: 'PhotoRetouch AI',
    shortTitle: 'Generative Photography Toolkit',
    tagline: 'Convolutional β-VAE trained from scratch on 202K CelebA faces plus Stable Diffusion inpainting and batch culling.',
    year: '2026',
    categories: ['Computer Vision'],
    github: 'https://github.com/OmTilwar/PhotoRetouch-AI',
    featured: false,
    headlineMetric: '0.62',
    headlineUnit: 'SSIM · 21 dB',
    headlineContext: '14M β-VAE on 202,599 faces',
    evidenceSummary: '3 segmentation backends (threshold, GrabCut, SegFormer), 6 FastAPI endpoints, 49 pytest tests.',
    stack: ['Python', 'PyTorch', 'Diffusers', 'SegFormer', 'OpenCV', 'FastAPI'],
    problem: 'Combine interpretable generative latent editing, mask-driven diffusion inpainting, and sharp/exposure culling in one API.',
    architecture: [
      '14M-param β-VAE (256-dim latent, β=4.0, cosine annealing) trained from scratch on 128×128 CelebA.',
      'Stable Diffusion inpainting via HuggingFace Diffusers for object removal, blemish edits, and background swaps.',
      'Laplacian sharpness + histogram exposure scorer returning keep/reject decisions.',
    ],
    receipts: [
      { label: 'Reconstruction (CelebA)', value: '0.62 SSIM', detail: '21.0 dB PSNR across 202,599 training faces.', status: 'stated' },
      { label: 'API & tests', value: '6 endpoints · 49 tests', detail: 'FastAPI service covered by pytest.', status: 'stated' },
    ],
    honestCaveat: 'Metrics come from README without a committed JSON artifact; FID was high and is intentionally omitted.',
  },
  {
    id: 'retailforecast',
    name: 'RetailForecast',
    shortTitle: 'SQL + LightGBM Demand Forecasting',
    tagline: 'Store-level forecasting across 1,017 Rossmann stores (~1M daily records) with DuckDB SQL features and hypothesis tests.',
    year: '2026',
    categories: ['Bio & Tabular ML'],
    github: 'https://github.com/OmTilwar/RetailForecast',
    featured: false,
    headlineMetric: '1M+',
    headlineUnit: 'daily records',
    headlineContext: '5 DuckDB SQL pipelines',
    evidenceSummary: 'CTEs, window functions (LAG/LEAD, 30-day rolling stats), Welch’s t-test & Mann-Whitney U, 16 pytest tests.',
    stack: ['Python', 'DuckDB', 'SQL', 'LightGBM', 'SciPy', 'pandas'],
    problem: 'Structure repeatable SQL feature engineering, statistical validation, and what-if promo modeling on messy retail time series.',
    architecture: [
      '5 DuckDB SQL feature pipelines: multi-table CTEs for YoY growth, 30-day rolling mean/stddev, and RANK/NTILE store tiers.',
      'LightGBM (1,000 rounds, early stopping) plus a 0.0×–1.5× promo intensity simulator.',
    ],
    receipts: [
      { label: 'Hypothesis testing', value: 'p < 0.05', detail: 'Welch’s t-test (promo effect) and Mann-Whitney U (competitor proximity).', status: 'stated' },
      { label: 'Tests', value: '16 pytest', detail: 'Automated checks over SQL pipelines and modeling.', status: 'stated' },
    ],
    honestCaveat: 'RMSPE/RMSE values are computed in code but not yet saved to a committed results artifact.',
  },
  {
    id: 'voxpipeline',
    name: 'VoxPipeline',
    shortTitle: 'Speech-Data ETL for TTS',
    tagline: 'Resilient 5-stage pipeline turning raw audio into speaker-diarized, emotion-labelled RTTM/JSON/CSV datasets.',
    year: '2026',
    categories: ['Voice & Audio'],
    github: 'https://github.com/OmTilwar/voxpipeline',
    featured: false,
    headlineMetric: '40+',
    headlineUnit: 'pytest tests',
    headlineContext: '5-stage fault-isolated ETL',
    evidenceSummary: 'yt-dlp → FFmpeg 16 kHz mono → pyannote 3.1 diarization → wav2vec2 emotion tagging with checkpoint-resume.',
    stack: ['Python', 'FFmpeg', 'yt-dlp', 'pyannote 3.1', 'wav2vec2', 'HuggingFace'],
    problem: 'Speech training jobs crash midway when external downloads or GPU diarization stages fail on bad files.',
    architecture: [
      'Provider abstractions (AudioAcquirer, FormatHandler, SpeakerDiarizer, EmotionTagger) with centralized config.',
      'Checkpoint-resume, per-file error isolation, rate limiting, and exponential backoff retries.',
    ],
    receipts: [
      { label: 'Outputs', value: 'RTTM · JSON · CSV', detail: 'Aligned timestamp → speaker → emotion records ready for TTS.', status: 'stated' },
      { label: 'Tests', value: '40+ pytest', detail: 'Reliability and pipeline contract coverage.', status: 'stated' },
    ],
    honestCaveat: 'No measured hours/throughput benchmark yet.',
  },
  {
    id: 'id-vlm',
    name: 'ID-VLM',
    shortTitle: 'VLM Fine-Tuning & Eval Harness',
    tagline: 'Qwen2-VL-2B LoRA fine-tuning on MIDV-2020 identity documents plus a failure-exposing evaluation harness.',
    year: '2026',
    categories: ['Computer Vision', 'LLM & Agents'],
    github: 'https://github.com/OmTilwar/ID-VLM',
    featured: false,
    headlineMetric: '+18.7 pts',
    headlineUnit: 'valid JSON rate',
    headlineContext: '67.3% → 86.0% · 102 pytest tests',
    evidenceSummary: 'Key-independent value recall rose 30.8% → 41.1% (+10.3 pts) across 2,008 fields; exposed key-name mismatch bug.',
    stack: ['Python', 'PyTorch', 'Qwen2-VL-2B', 'Unsloth', 'OpenCV', 'FastAPI'],
    problem: 'Evaluate whether a 2B vision-language model can extract structured identity fields across 10 document types (150 test docs).',
    architecture: [
      'LoRA fine-tuning via Unsloth FastVisionModel + SFTTrainer (300 steps, T4 GPU) with OpenCV synthetic tamper generation.',
      'Eval harness measuring strict/normalized match, value recall, key coverage, CER, and JSON parse rate across capture conditions.',
      'Multi-strategy JSON parser (direct, markdown fence extraction, brace matching, auto-fix).',
    ],
    receipts: [
      { label: 'JSON parse rate', value: '67.3% → 86.0%', detail: '+18.7 pts on 150 rectified MIDV-2020 test docs.', status: 'verified' },
      { label: 'Value recall (ignores keys)', value: '30.8% → 41.1%', detail: '+10.3 pts over 2,008 fields; expiry 59.3% → 74.8%, DOB 53.3% → 66.7%.', status: 'verified' },
    ],
    honestCaveat: 'Run 1 used generic prompts missing key names, leaving strict field match near zero. Framed honestly as fine-tuning + diagnostic harness work; schema-prompted run 2 is next.',
  },
];

export const AMAZON_PROGRESSION = [
  { stage: 'Initial baseline', score: 0.894, note: 'Heuristic + base matching' },
  { stage: 'Bi-encoder retrieval', score: 0.934, note: 'Fine-tuned e5-base blocking' },
  { stage: 'Cross-encoders + stacker', score: 0.9735, note: '4 rerankers + LightGBM gate' },
  { stage: 'Orphan sim + final layer', score: 0.9837, note: '18th iteration · public LB' },
];

export const MISSENSE_BENCHMARK: BenchmarkBar[] = [
  { label: 'XGBoost + ESM-2 (Ours)', value: 0.987, sublabel: 'AUPRC 0.967', highlight: true },
  { label: 'XGBoost (no ESM-2)', value: 0.984, sublabel: 'AUPRC 0.960' },
  { label: 'REVEL', value: 0.975, sublabel: 'AUPRC 0.936' },
  { label: 'Logistic regression', value: 0.974, sublabel: 'AUPRC 0.929' },
  { label: 'AlphaMissense', value: 0.966, sublabel: 'AUPRC 0.904' },
  { label: 'ESM1b (dbNSFP)', value: 0.94, sublabel: 'AUPRC 0.855' },
  { label: 'CADD', value: 0.939, sublabel: 'AUPRC 0.799' },
  { label: 'PrimateAI', value: 0.89, sublabel: 'AUPRC 0.673' },
];

export const RECOGNITION = [
  {
    badge: 'Publication',
    title: 'Published technical research in IEEE Xplore',
    meta: 'April 2026',
    detail: 'Full-body gender detection using the DeepFashion dataset (ResNet-50).',
    link: 'https://ieeexplore.ieee.org/document/11448187/',
    linkLabel: 'IEEE Document 11448187',
  },
  {
    badge: 'Rank 724',
    title: 'Amazon ML Challenge 2026',
    meta: 'Public Leaderboard',
    detail: '0.9837 macro F0.5 on 1.73M × 9.97M multilingual entity resolution (2-member team).',
    link: 'https://github.com/OmTilwar/amazon-ml-challenge-2026-entity-resolution',
    linkLabel: 'Repository',
  },
  {
    badge: '3× Winner',
    title: 'Hackathon victories across ML & bioinformatics',
    meta: '2025 – 2026',
    detail:
      'Sankalp Bharat Hackathon (ML) 2026 (976 participants) · IIIT Nagpur ML Hackathon 2026 (850+ participants) · Bioinformatics ML Challenge 2025 (300+ participants).',
  },
  {
    badge: '7th / 800+',
    title: 'e-Yantra Robotics Competition (eYRC), IIT Bombay',
    meta: '2024 – 25',
    detail: 'Placed 7th among 800+ teams (4-member team).',
  },
  {
    badge: 'Open Source',
    title: 'PR #465 to IDEA-Research/GroundingDINO (10.8k★)',
    meta: 'Submitted · Closed',
    detail:
      'Fixed the _C NameError behind 11 reported issues with a pure-PyTorch GPU fallback matching CPU output (max diff 1.77e−06) at ~15× CPU speed (2.26 vs 34.19 ms/call on RTX 4050).',
    link: 'https://github.com/IDEA-Research/GroundingDINO/pull/465',
    linkLabel: 'Pull Request #465',
  },
];

export const SKILLS: { area: string; items: string[] }[] = [
  {
    area: 'Retrieval & Ranking',
    items: [
      'Bi-Encoders (multilingual-e5)',
      'Cross-Encoders (bge-reranker-v2-m3, mDeBERTa-v3)',
      'BM25 & Hybrid Search',
      'LightGBM Learning-to-Rank',
      'Entity Resolution',
      'Pseudo-Labeling / Self-Training',
      'Pinecone',
      'ChromaDB',
    ],
  },
  {
    area: 'LLMs, Agents & Evaluation',
    items: [
      'OpenAI API (Structured Outputs)',
      'Typed Action Schemas',
      'Conversation Flow Engines',
      'LangGraph',
      'LangChain',
      'LangSmith Tracing',
      'LLM-as-Judge Eval',
      'Llama-3 (llama.cpp / GGUF)',
      'LoRA Fine-Tuning (Unsloth)',
      'Qwen2-VL',
      'Pydantic',
      'OpenRouter / Groq',
    ],
  },
  {
    area: 'Vision, Bio & Edge ML',
    items: [
      'PyTorch',
      'YOLOv8',
      'U-Net',
      'SegFormer',
      'ESM-2 (650M)',
      'XGBoost',
      'SHAP',
      'Deep Metric Learning',
      'Diffusers (Stable Diffusion)',
      'ONNX Runtime',
      'INT8 / HEF Quantization',
      'Grad-CAM',
      'OpenCV',
      'DICOM & Tesseract OCR',
    ],
  },
  {
    area: 'Voice, Backend & Data',
    items: [
      'Python',
      'TypeScript',
      'Node.js',
      'Express.js',
      'FastAPI',
      'asyncio & WebSockets',
      'Twilio Media Streams',
      'Deepgram STT',
      'Sarvam AI TTS',
      'WhatsApp Cloud API',
      'PostgreSQL & Prisma',
      'DuckDB SQL',
      'Polars & PyArrow',
    ],
  },
  {
    area: 'Infra, Testing & Robotics',
    items: [
      'Docker',
      'GitHub Actions (CI/CD)',
      'AWS S3 & SageMaker',
      'Modal & Lightning AI',
      'Railway & Sentry',
      'Jest',
      'pytest',
      'GTest',
      'C++17 (RAII)',
      'ROS2',
      'EKF Sensor Fusion',
      'Eigen3',
      'Gazebo & RViz',
    ],
  },
];

export const FAMILIAR_SKILLS = [
  'R',
  'LlamaIndex',
  'MCP',
  'Ragas',
  'PySpark',
  'dbt',
  'MongoDB',
  'Flask',
  'Django',
  'Kubernetes',
  'Helm',
  'Prometheus',
  'Grafana',
  'GCP',
  'Azure',
  'Power BI',
];

export interface HeroReceipt {
  id: string;
  tabLabel: string;
  kicker: string;
  year: string;
  metric: string;
  unit: string;
  evidence: string;
  targetProjectId?: string;
  targetHref: string;
  stats: { value: string; label: string }[];
}

export const HERO_RECEIPTS: HeroReceipt[] = [
  {
    id: 'amazon-er',
    tabLabel: 'Entity Resolution',
    kicker: 'Amazon ML Challenge 2026',
    year: 'Public LB',
    metric: '0.9837',
    unit: 'macro F0.5',
    evidence:
      'Matched 9.97M noisy multilingual business records (US/India/France) to 1.73M reference entities. Ranked 724th with a team of two.',
    targetProjectId: 'amazon-er',
    targetHref: '#pipeline',
    stats: [
      { value: '99.31%', label: 'Blocking recall' },
      { value: '4×', label: 'Cross-encoders' },
      { value: '18', label: 'Iterations' },
    ],
  },
  {
    id: 'missense-ml',
    tabLabel: 'Bio ML',
    kicker: 'B.Tech Major Project · ClinVar',
    year: 'Time-Travel',
    metric: '0.987',
    unit: 'AUROC',
    evidence:
      'Evaluated on 124,139 missense variants first labelled after Jan 2023. Beats REVEL (0.975) and AlphaMissense (0.966) with strict leakage controls.',
    targetProjectId: 'missense-ml',
    targetHref: '#benchmarks',
    stats: [
      { value: '0.967', label: 'AUPRC' },
      { value: '0.983', label: 'Rare-var AUROC' },
      { value: '124k', label: 'Test variants' },
    ],
  },
  {
    id: 'navaa',
    tabLabel: 'LLM Agents',
    kicker: 'Design Stencil · Navaa',
    year: 'Oct–Nov 2026',
    metric: '46',
    unit: 'merged PRs',
    evidence:
      'Re-architected a WhatsApp AI task assistant into one structured-output LLM reader + flow engine across 11 flow families, deleting 10.4k legacy lines.',
    targetHref: '#experience',
    stats: [
      { value: '−10.4k', label: 'Legacy lines' },
      { value: '132/132', label: 'Sim turns' },
      { value: '810', label: 'Jest tests' },
    ],
  },
];

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  volumeLabel: string;
  volumePct: number;
  headlineStat: string;
  headlineLabel: string;
  summary: string;
  techniques: string[];
  whyItMattered: string;
}

export const ER_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'normalize',
    step: '01',
    title: 'Country-agnostic normalization',
    shortTitle: 'Normalize',
    volumeLabel: '9,969,589 noisy records',
    volumePct: 100,
    headlineStat: '10.7%',
    headlineLabel: 'exact name matches',
    summary:
      'Raw S2+S3 records mix typos, F/K/A and DBA aliases, Devanagari/Kannada scripts, and missing or reordered addresses across US, India, and France.',
    techniques: ['NFKC', 'Indic transliteration', 'Legal-suffix canonicalization', 'Alias splitting', 'Postcode/house extraction'],
    whyItMattered:
      'Only 10.7% of true matches were string-equal names, so naive exact joins would miss almost 90% of the ground truth before modeling even began.',
  },
  {
    id: 'blocking',
    step: '02',
    title: 'Fine-tuned multilingual blocking',
    shortTitle: 'Block',
    volumeLabel: 'Top-20 per record + exact keys',
    volumePct: 78,
    headlineStat: '99.31%',
    headlineLabel: 'pair recall (+1.02 pts)',
    summary:
      'Fine-tuned a multilingual-e5-base bi-encoder on 3M pairs with in-batch-negative contrastive loss to retrieve candidates per country alongside exact keys.',
    techniques: ['multilingual-e5-base', '3M contrastive pairs', 'In-batch negatives', 'Per-country top-20'],
    whyItMattered:
      'Lifted blocking recall from 98.29% to 99.31%. Final error analysis traced 4,507 unrecoverable val misses and found only 10 were retrieval failures.',
  },
  {
    id: 'stage1',
    step: '03',
    title: 'Stage-1 LightGBM candidate ranker',
    shortTitle: 'Rank',
    volumeLabel: '29.9M candidate pairs',
    volumePct: 54,
    headlineStat: '99.89%',
    headlineLabel: 'reachable pairs kept',
    summary:
      'Fast ~40-feature LightGBM ranker trims the candidate pool down to the top-3 entities per record so expensive cross-encoders only score plausible pairs.',
    techniques: ['LightGBM (~40 features)', 'RapidFuzz similarity', 'Top-3 per record', 'Polars / PyArrow'],
    whyItMattered:
      'Cut cross-encoder compute drastically while retaining 99.89% of reachable true matches inside 29.9M scored pairs.',
  },
  {
    id: 'cross-encoders',
    step: '04',
    title: '4× Cross-encoders + stacker',
    shortTitle: 'Rerank',
    volumeLabel: '4 fine-tuned transformer models',
    volumePct: 36,
    headlineStat: '0.9735',
    headlineLabel: 'LB F0.5 pre-gate',
    summary:
      'Ensembled 2× bge-reranker-v2-m3 and 2× mDeBERTa-v3-base (hard-negative v1 + 3 rounds of self-training), stacked with cross-fitted LightGBM and a query-level gate.',
    techniques: ['bge-reranker-v2-m3', 'mDeBERTa-v3-base', 'Cross-fitted stacker', 'France self-training'],
    whyItMattered:
      '3 rounds of pseudo-labelling on unlabeled France records dropped the share of uncertain records from 7.2% to 4.9%.',
  },
  {
    id: 'decision',
    step: '05',
    title: 'Orphan simulation & decision layer',
    shortTitle: 'Decide',
    volumeLabel: '5.88M final assignments',
    volumePct: 22,
    headlineStat: '0.9837',
    headlineLabel: 'final public LB F0.5',
    summary:
      'Macro F0.5 weights precision 2×, so a single false merge can zero an entity. We simulated distractors in CV and applied per-country caps and ambiguity drops.',
    techniques: ['Orphan simulation (25% dropped)', 'Per-S1 caps', 'Duplicate consistency', 'Ambiguity drops'],
    whyItMattered:
      'Orphan simulation delivered the largest single leaderboard jump (+0.0043 F0.5), and the France ambiguity drop removed 6,890 risky merges.',
  },
];

export interface NavaaArchMode {
  id: 'oct' | 'nov';
  label: string;
  title: string;
  subtitle: string;
  flow: { label: string; detail: string; emphasis?: boolean }[];
  stats: { value: string; label: string }[];
  summary: string;
}

export const NAVAA_ARCH_MODES: Record<'oct' | 'nov', NavaaArchMode> = {
  oct: {
    id: 'oct',
    label: 'Oct · Intent Router',
    title: 'Extended teammate’s router & split message worker',
    subtitle: 'Original path (replaced on 12 Nov)',
    flow: [
      { label: 'Webhook + Worker', detail: '2,482-line file split into 18 → 31 ordered handlers' },
      { label: '~50 Keyword Rules', detail: 'Pre-model heuristics routing edge cases' },
      { label: 'Intent Router', detail: 'Single intent + slots per message (reasoning low: 2.4 → 2.0 s)' },
      { label: 'Per-Feature Fixes', detail: 'Open-question & button edge cases handled per handler' },
    ],
    stats: [
      { value: '31', label: 'Ordered handlers' },
      { value: '~50', label: 'Keyword rules' },
      { value: '2.4 → 2.0 s', label: 'Router median' },
      { value: '302', label: 'Tests passing' },
    ],
    summary:
      'Mixed messages could drop a second request, and every new feature required another rule plus custom open-question handling. I refactored the worker (main fn ~1,400 → ~60 lines) and built the eval harness first.',
  },
  nov: {
    id: 'nov',
    label: 'Nov · Reader + Engine',
    title: 'Re-architected into typed actions + one flow engine',
    subtitle: '16 PRs (#57–#71, #74) · switched on 12 Nov',
    flow: [
      { label: 'Strict JSON Reader', detail: '1 OpenAI call emits 20 typed actions with short handles', emphasis: true },
      { label: 'Validate & Persist', detail: 'Handles resolved to IDs; reading saved for idempotent retries' },
      { label: 'Shared Flow Engine', detail: '11 flow families; parking, queuing & stale buttons handled once', emphasis: true },
      { label: 'Nightly CI Gate', detail: '143-case reader eval + 132/132 simulator turns on Postgres' },
    ],
    stats: [
      { value: '−10,433', label: 'Lines deleted' },
      { value: '20', label: 'Typed action kinds' },
      { value: '132 / 132', label: 'Sim turns passing' },
      { value: '$0.82 → $0.48', label: 'Per 1k msgs (gpt-6-luna)' },
    ],
    summary:
      'Handles (P2, D1, F, L3, O1) keep raw DB IDs out of the prompt, action keys stop retried WhatsApp webhooks from double-writing, and moving to gpt-6-luna cut reader cost by 41% at OpenAI list prices.',
  },
};

export interface MissenseView {
  id: string;
  label: string;
  kicker: string;
  title: string;
  subtitle: string;
  min: number;
  max: number;
  higherIsBetter: boolean;
  footnote: string;
  items: { label: string; value: number; note: string; highlight?: boolean }[];
}

export const MISSENSE_VIEWS: MissenseView[] = [
  {
    id: 'auroc',
    label: 'Time-Travel AUROC',
    kicker: 'Primary Evaluation · n = 124,139',
    title: 'ClinVar post-2023 AUROC (non-circular)',
    subtitle: 'Variants first given confident labels after the Jan 2023 training era.',
    min: 0.85,
    max: 1.0,
    higherIsBetter: true,
    footnote:
      'Model D (XGBoost + ESM-2) reaches 0.987 (95% CI 0.986–0.987), beating REVEL (0.975) and AlphaMissense (0.966). ClinVar-trained tools (ClinPred, MetaRNN, VARITY) are excluded for circularity.',
    items: [
      { label: 'XGBoost + ESM-2 (Ours)', value: 0.987, note: '95% CI 0.986–0.987', highlight: true },
      { label: 'XGBoost (no ESM-2)', value: 0.984, note: '−0.003 vs Model D' },
      { label: 'REVEL', value: 0.975, note: 'Non-circular baseline' },
      { label: 'Logistic regression', value: 0.974, note: 'Linear baseline' },
      { label: 'AlphaMissense', value: 0.966, note: 'Non-circular baseline' },
      { label: 'ESM1b (dbNSFP)', value: 0.94, note: 'Zero-shot PLM' },
      { label: 'CADD', value: 0.939, note: 'Non-circular baseline' },
      { label: 'PrimateAI', value: 0.89, note: 'Non-circular baseline' },
    ],
  },
  {
    id: 'auprc',
    label: 'Time-Travel AUPRC',
    kicker: 'Class-Imbalanced Precision-Recall · 24.4% Pathogenic',
    title: 'ClinVar post-2023 AUPRC',
    subtitle: 'Stricter ranking test when benign variants outnumber pathogenic ones ~3:1.',
    min: 0.6,
    max: 1.0,
    higherIsBetter: true,
    footnote:
      'Adding ESM-2 650M features lifted AUPRC by +0.007 over tabular XGBoost alone (0.960 → 0.967) and +0.031 over REVEL (0.936).',
    items: [
      { label: 'XGBoost + ESM-2 (Ours)', value: 0.967, note: '+0.007 from ESM-2', highlight: true },
      { label: 'XGBoost (no ESM-2)', value: 0.96, note: 'Without PLM features' },
      { label: 'REVEL', value: 0.936, note: 'Non-circular baseline' },
      { label: 'Logistic regression', value: 0.929, note: 'Linear baseline' },
      { label: 'AlphaMissense', value: 0.904, note: 'Non-circular baseline' },
      { label: 'ESM1b (dbNSFP)', value: 0.855, note: 'Zero-shot PLM' },
      { label: 'CADD', value: 0.799, note: 'Non-circular baseline' },
      { label: 'PrimateAI', value: 0.673, note: 'Non-circular baseline' },
    ],
  },
  {
    id: 'unseen',
    label: 'Unseen Genes',
    kicker: 'Hardest Split · n = 26,268 (405 Pathogenic)',
    title: 'New genes with zero 2023 labels (AUPRC)',
    subtitle: 'Testing cross-gene generalization where only 1.5% of variants are pathogenic.',
    min: 0.5,
    max: 0.9,
    higherIsBetter: true,
    footnote:
      'Honest split: Model D posts the top AUPRC (0.813) among non-circular tools, though its AUROC (0.973) trails AlphaMissense (0.986) and CADD (0.989) here.',
    items: [
      { label: 'XGBoost + ESM-2 (Ours)', value: 0.813, note: 'Best non-circular AUPRC', highlight: true },
      { label: 'AlphaMissense', value: 0.759, note: 'Higher AUROC (0.986)' },
      { label: 'REVEL', value: 0.646, note: '−0.167 vs Model D' },
    ],
  },
  {
    id: 'calibration',
    label: 'Calibration (ECE)',
    kicker: 'Honest Negative Result · Lower Is Better',
    title: 'Expected Calibration Error across splits',
    subtitle: 'Probabilities stay sharp within one era but drift over-confident over time.',
    min: 0.0,
    max: 0.1,
    higherIsBetter: false,
    footnote:
      'Part of the shift comes from class balance dropping from 38.6% pathogenic (2023) to 24.4% (post-2023). Unsupervised EM label-shift correction lowers ECE from 0.084 → 0.065 (Brier 0.052 → 0.044).',
    items: [
      { label: 'Gene-disjoint 5-fold CV', value: 0.004, note: 'In-era · Brier 0.035' },
      { label: 'Random 80/20 split', value: 0.015, note: 'In-era · Brier 0.030' },
      { label: 'Time-travel + EM correction', value: 0.065, note: 'Brier 0.044 (ours)', highlight: true },
      { label: 'Time-travel (raw isotonic)', value: 0.084, note: 'Brier 0.052 · over-confident' },
    ],
  },
];

export const AMAZON_GAINS = [
  { label: 'Orphan simulation (25% dropped)', delta: '+0.0043', metric: 'LB macro F0.5', note: 'Largest single gain; matched test distractor rate' },
  { label: 'Contrastive e5-base blocking', delta: '+1.02 pts', metric: '98.29% → 99.31%', note: '3M pairs trained with in-batch negatives' },
  { label: 'France self-training (3 rounds)', delta: '−2.3 pts', metric: '7.2% → 4.9% uncertain', note: 'Multi-model agreement pseudo-labels' },
  { label: 'Error analysis (unrecoverable misses)', delta: '10 / 4,507', metric: 'retrieval misses', note: '>50% of residuals unresolvable from data' },
];

