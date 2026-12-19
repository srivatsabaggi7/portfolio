import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: {
    name: 'Srivatsa V Baggi',
    role: 'AI Systems Engineer',
    location: 'Bengaluru, India',
    affiliation: 'Associate Software Engineer at Mphasis',
    email: 'srivatsabaggi7@gmail.com',
    github: 'https://github.com/srivatsabaggi7',
    linkedin: 'https://www.linkedin.com/in/srivatsa-baggi/',
  },
  coreSkills: [
    {
      label: 'AI & Agents',
      items: ['Agentic Workflows', 'LangGraph & LangChain', 'TimesFM 3.0', 'Claude / Gemini / Groq', 'Azure OpenAI', 'Qdrant & pgvector', 'Prophet & LSTM', 'Scikit-learn'],
    },
    {
      label: 'Backend & Web',
      items: ['Python', 'FastAPI', 'React', 'Node.js & Express', 'Redux Toolkit', 'TypeScript'],
    },
    {
      label: 'Cloud & Data',
      items: ['Azure AI Studio', 'Azure Data Factory', 'Databricks', 'Docker', 'SQL, PostgreSQL & DuckDB', 'MongoDB'],
    },
  ],
  principles: [
    {
      id: 'orchestration',
      title: 'Decoupled multi-agent reasoning',
      summary:
        'Single-prompt LLM calls fail quietly when forecasting, risk, and business rules collide. I split workflows into focused agents with explicit inputs and outputs so each step can be inspected on its own.',
      examples: 'StockPulse AI, SLM Underwriting Triage, INVISTA 5-agent engine',
      stack: ['Agentic workflows', 'LangGraph & LangChain', 'Claude & Gemini APIs', 'Groq Llama-3', 'Azure OpenAI'],
    },
    {
      id: 'guardrails',
      title: 'Self-healing validation loops',
      summary:
        'Probabilistic models need deterministic boundaries. I pair LLM generation with multi-iteration syntax checks, mathematical solvers, OAuth2 state guards, and human sign-off before execution.',
      examples: 'StockPulse AI HITL gates, SLM Underwriting Triage validators, Mphasis fault-tolerant codegen',
      stack: ['Self-validation loops', 'Human-in-the-loop review', 'PostgreSQL checkpoints', 'OAuth2 state checks'],
    },
    {
      id: 'serving',
      title: 'Models wired into real products',
      summary:
        'A model stuck in a notebook does not help anyone make a decision. I wrap Python ML and LLM services in FastAPI or Node APIs and connect them to responsive React dashboards.',
      examples: 'StockPulse AI Dispatch Terminal, Underwriter Workbench (SSE + React), INVISTA dashboard',
      stack: ['FastAPI', 'React', 'Node.js & Express', 'Redux Toolkit', 'MongoDB', 'Streamlit'],
    },
    {
      id: 'cloud',
      title: 'Measured cloud and data pipelines',
      summary:
        'Performance claims should hold up under identical hardware limits. From Azure-native data pipelines to resource-capped Docker benchmarks, I validate throughput and latency directly.',
      examples: 'Mphasis Azure MLOps, BenchmarkDBA parity suite, Databricks pipelines',
      stack: ['Azure Data Factory', 'Azure AI Studio', 'Azure SQL & DevOps', 'Databricks', 'Docker', 'DuckDB'],
    },
  ],
  projects: [
    {
      id: 'stock-pulse-ai',
      category: 'Agentic AI',
      year: '2026',
      name: 'StockPulse AI',
      subtitle: 'Quick-commerce dark-store inventory intelligence & replenishment',
      repo: 'https://github.com/srivatsabaggi7/stock-pulse-ai',
      live: 'https://srivatsabaggi7.github.io/stock-pulse-ai/',
      liveLabel: 'Open live preview',
      challenge:
        '10-minute delivery dark stores balance two costly failure modes—SLA-breaking stockouts and 24–72 hour perishable write-offs—while static moving averages miss live rain surges, match-night spikes, payday weekends, and flash promos.',
      architecture:
        'An 8-node LangGraph StateGraph and FastAPI backend pulls live Open-Meteo Bengaluru weather covariates, runs TimesFM 3.0 P10–P90 quantile forecasting (with a calibrated statistical fallback), recalls past incidents via PostgreSQL 17 pgvector HNSW search, solves shelf-life-capped Newsvendor EOQ math, and streams SSE traces to a React 19 + TypeScript + Plotly.js dispatch terminal.',
      outcome:
        'Auto-clears compliant replenishments across four Bengaluru dark stores (32 store-SKUs) while durably pausing purchase orders over ₹50,000 or 15% spoilage risk via interrupt()/Command(resume=...) for human approval—shipped with Docker Compose and an interactive GitHub Pages preview.',
      stack: ['LangGraph', 'TimesFM 3.0', 'FastAPI', 'PostgreSQL + pgvector', 'React 19 & TypeScript', 'Plotly.js'],
      visualizerType: 'stockpulse',
      pipelineStages: [
        {
          id: 'supervisor-router',
          name: 'Supervisor Router',
          role: 'supervisor_router',
          detail:
            'Validates dark-store and SKU scope (BLR-KRM-01, BLR-IND-02, BLR-WFD-03, BLR-HSR-04), fetches live Open-Meteo weather covariates, and fans out batches via Send().',
        },
        {
          id: 'anomaly-memory',
          name: 'Anomaly & Memory',
          role: 'anomaly_memory_detective',
          detail:
            'Detects velocity spikes using rolling Z-scores over hourly POS telemetry and recalls similar disruptions from incident_postmortems using pgvector cosine search.',
        },
        {
          id: 'timesfm-forecaster',
          name: 'TimesFM Forecaster',
          role: 'timesfm_forecaster',
          detail:
            'Generates P10–P90 quantile demand cones conditioned on known dynamic covariates (rain, temperature, match nights, paydays, promos), backed by a statistical CPU fallback.',
        },
        {
          id: 'perishability-optimizer',
          name: 'Risk Optimizer',
          role: 'perishability_risk_optimizer',
          detail:
            'Computes stochastic reorder points with rain-inflated vendor lead-time variance, Newsvendor critical fractiles, and shelf-life-capped Economic Order Quantities.',
        },
        {
          id: 'decision-synthesizer',
          name: 'Decision Synthesizer',
          role: 'decision_synthesizer',
          detail:
            'Classifies every store-SKU into ORDER, WATCH, or HOLD with auditable reasoning and flags draft purchase orders exceeding policy risk thresholds.',
        },
        {
          id: 'policy-gate',
          name: 'Policy Gate Router',
          role: 'policy_gate_router',
          detail:
            'Conditional edge that auto-clears compliant orders and escalates draft POs above ₹50,000 or 15% predicted spoilage risk to human review.',
        },
        {
          id: 'hitl-approval',
          name: 'HITL Approval Gate',
          role: 'hitl_approval_gate',
          detail:
            'Suspends execution durably in PostgreSQL via langgraph.types.interrupt() and streams the escalated PO card to the operator approval drawer.',
        },
        {
          id: 'commit-po',
          name: 'Commit Orders',
          role: 'commit_purchase_orders',
          detail:
            'Resumes via Command(resume=...), persists approved, edited, or rejected POs to PostgreSQL, updates stock-in-transit, and stores anomaly postmortem embeddings.',
        },
      ],
    },
    {
      id: 'slm-underwriting-triage',
      category: 'Agentic AI',
      year: '2026',
      name: 'SLM Underwriting Triage',
      subtitle: 'Commercial property intake and triage engine',
      repo: 'https://github.com/srivatsabaggi7/slm-underwriting-triage',
      live: null,
      challenge:
        'Commercial property underwriters spend excessive time manually reading messy broker packets—emails, ACORD forms, schedules of values, and loss runs—just to determine whether a deal is worth quoting.',
      architecture:
        'A 4-stage LangGraph and FastAPI pipeline pairs Gemini SLMs (gemini-3.5-flash-lite with gemma-4-31b-it) and Qdrant hybrid search with deterministic Python validators, bounded 3-attempt retries, PostgreSQL checkpointing, and a split-screen React TypeScript workbench streaming live SSE telemetry.',
      outcome:
        'Automates first-pass intake, COPE risk extraction, and NAICS grounding while keeping TIV math, SHA-256 verification, and routing rules strictly deterministic with Human-in-the-Loop recovery.',
      stack: ['LangGraph', 'FastAPI', 'Gemini & Gemma SLMs', 'Qdrant', 'React & TypeScript', 'PostgreSQL'],
      visualizerType: 'underwriting',
      pipelineStages: [
        {
          id: 'extract-rag',
          name: 'Extraction + RAG',
          role: 'SLM grounding & hybrid search',
          detail:
            'Uses gemini-3.5-flash-lite (with gemma-4-31b-it) and Qdrant hybrid search to extract COPE risk fields from broker packets and ground industry NAICS classifications.',
        },
        {
          id: 'validate',
          name: 'Bounded Retries',
          role: 'Deterministic Python validators',
          detail:
            'Validates character density, cross-field TIV math, and exact source spans—retrying up to 3 times with structured error feedback before escalating.',
        },
        {
          id: 'triage',
          name: 'Rule-Based Triage',
          role: 'Zero-LLM financial routing',
          detail:
            'Enforces underwriting math and appetite routing rules in plain Python code so probabilistic models never make unverified financial guesses.',
        },
        {
          id: 'audit-hitl',
          name: 'Audit & HITL Recovery',
          role: 'SHA-256 + Postgres checkpoints',
          detail:
            'Verifies SHA-256 hashes and manual citations; failed extractions pause in PostgreSQL so underwriters can fix fields in a split-screen React UI and resume right at triage.',
        },
      ],
    },
    {
      id: 'invista',
      category: 'Agentic AI',
      year: '2026',
      name: 'INVISTA',
      subtitle: 'Multi-agent inventory forecasting and reorder platform',
      repo: 'https://github.com/srivatsabaggi7/invista',
      live: null,
      challenge:
        'Supply chain planners hesitate to act on black-box reorder alerts because seasonal demand shifts, vendor delays, and sudden anomalies interact.',
      architecture:
        'Five specialized Python agents run behind a Node and Express orchestration API into a React 19 and Plotly dashboard. Prophet and LSTM demand forecasts feed EOQ and reorder-point solvers before a final decision agent writes an auditable rationale.',
      outcome:
        'Produces explainable order, watch, or hold recommendations with confidence scores and human approval before any action is committed.',
      stack: ['React 19', 'Node.js & Express', 'Python 3.11', 'Prophet & LSTM', 'Scikit-learn', 'Plotly.js'],
      visualizerType: 'invista',
      agentFlow: [
        {
          id: 'forecast',
          name: 'Predictive Demand',
          role: '30 and 90-day demand forecast',
          detail: 'Combines Prophet seasonality with LSTM sequence modeling to project demand and uncertainty intervals.',
        },
        {
          id: 'optimize',
          name: 'Optimization',
          role: 'EOQ and reorder point math',
          detail: 'Computes Economic Order Quantity and stochastic reorder points calibrated to target service levels.',
        },
        {
          id: 'supplier',
          name: 'Supplier Risk',
          role: 'Vendor lead-time reliability',
          detail: 'Scores supplier delay variance and flags high-risk vendors so order sizes adjust conservatively.',
        },
        {
          id: 'anomaly',
          name: 'Anomaly Detection',
          role: 'Demand shock filtering',
          detail: 'Isolates irregular spikes or drops so one-off disruptions do not skew baseline inventory policy.',
        },
        {
          id: 'decision',
          name: 'Autonomous Decision',
          role: 'Auditable reorder strategy',
          detail: 'Synthesizes all peer signals into Order, Order Small Urgent, Watch, or Hold with a full reasoning log.',
        },
      ],
    },
    {
      id: 'benchmark-dba',
      category: 'Systems & ML',
      year: '2026',
      name: 'BenchmarkDBA',
      subtitle: 'Fairness-first graph database benchmark suite',
      repo: 'https://github.com/srivatsabaggi7/BenchmarkDBA',
      live: 'https://srivatsabaggi7.github.io/BenchmarkDBA/',
      liveLabel: 'Open live benchmark',
      challenge:
        'Database comparisons often pit unconstrained cloud clusters against small instances, making it hard to see how graph engines actually behave under equal limits.',
      architecture:
        'Automated Python runner loading 47,000 nodes and 160,000 relationships from SNAP Epinions across six graph databases, pinning self-hosted Docker containers (Memgraph and FalkorDB) to the exact 0.5 vCPU and 256 MB RAM ceiling of CognoDB Cloud.',
      outcome:
        'Published an interactive React dashboard documenting warm-up vs. cold-start p50/p95 latencies, 80/20 mixed concurrency sweeps, and honest DNF failure reports for TigerGraph Cloud and ArcadeDB.',
      stack: ['Python', 'Docker (0.5 vCPU / 256 MB)', 'Neo4j Bolt', 'Memgraph', 'FalkorDB', 'React & Vite'],
      visualizerType: 'benchmark',
      metrics: {
        latency1HopMs: [
          { db: 'FalkorDB (Docker 256 MB)', value: 0.75, p95: 3.03, color: '#0047AB' },
          { db: 'Memgraph (Docker 256 MB)', value: 0.91, p95: 2.37, color: '#0F766E' },
          { db: 'Neo4j AuraDB Free', value: 100.29, p95: 170.57, color: '#475569' },
          { db: 'CognoDB Cloud (c0)', value: 317.99, p95: 465.93, color: '#94A3B8' },
        ],
        ingestRelsPerSec: [
          { db: 'FalkorDB (Docker 256 MB)', value: 21954, note: '7.29s total load', color: '#0047AB' },
          { db: 'Memgraph (Docker 256 MB)', value: 6558, note: '24.40s total load', color: '#0F766E' },
          { db: 'Neo4j AuraDB Free', value: 2259, note: '70.82s total load', color: '#475569' },
          { db: 'CognoDB Cloud (c0)', value: 719, note: '222.44s total load', color: '#94A3B8' },
        ],
      },
    },
    {
      id: 'cogniscan',
      category: 'Agentic AI',
      year: '2026',
      name: 'Cogniscan',
      subtitle: 'Multi-tool autonomous research agent',
      repo: 'https://github.com/srivatsabaggi7/cogniscan',
      live: null,
      challenge:
        'Plain chat models guess when questions require fresh web information, exact math, local SQL queries, or PDF reading.',
      architecture:
        'A LangChain agent running on fast Groq inference (Llama-3 and Mixtral) inspects incoming questions and routes execution across six isolated Python tools inside a Streamlit interface.',
      outcome:
        'Grounds answers in verifiable tool output rather than static training memory.',
      stack: ['Python', 'LangChain', 'Groq Llama-3', 'DuckDB', 'BeautifulSoup4', 'Streamlit'],
      visualizerType: 'cogniscan',
      tools: [
        { name: 'DuckDuckGo Search', target: 'Live web results', purpose: 'Retrieves current web sources when static knowledge is out of date.' },
        { name: 'Web Scraper', target: 'BeautifulSoup4', purpose: 'Strips scripts and markup to extract clean page text up to 4,000 characters.' },
        { name: 'Database Query', target: 'Local DuckDB', purpose: 'Runs agent-written SQL queries against local analytical tables.' },
        { name: 'Calculator', target: 'numexpr', purpose: 'Evaluates mathematical expressions safely without arbitrary code execution.' },
        { name: 'PDF Reader', target: 'pypdf', purpose: 'Extracts text directly from uploaded PDF documents for cited answers.' },
        { name: 'Wikipedia Lookup', target: 'Wikipedia API', purpose: 'Fetches structured reference summaries for quick entity verification.' },
      ],
    },
    {
      id: 'interview-assistant',
      category: 'Full-Stack AI',
      year: '2025',
      name: 'AI Interview Assistant',
      subtitle: 'Synchronized candidate and interviewer screening app',
      repo: 'https://github.com/srivatsabaggi7/AI-Interview-Assistant',
      live: null,
      challenge:
        'Browser-based technical screens often drop candidate progress on refresh or leave interviewers without structured timing and scoring context.',
      architecture:
        'React and Vite application backed by Redux Toolkit and Redux Persist so candidate and interviewer tabs stay synchronized locally. Parses PDF and DOCX resumes, collects missing contact details via chat, and runs Groq-powered adaptive interviews.',
      outcome:
        'Guides candidates through calibrated timed rounds with automatic submission, session recovery modals, and ranked interviewer summaries.',
      stack: ['React', 'Redux Toolkit', 'Redux Persist', 'Groq API', 'Ant Design', 'pdf-parse & docx'],
      visualizerType: 'interview',
      stages: [
        { step: '1', label: 'Resume parsing', spec: 'Extracts name, email, and phone from PDF or DOCX and prompts for gaps' },
        { step: '2', label: 'Two easy questions', spec: '20-second timer per question with automatic submission on timeout' },
        { step: '3', label: 'Two medium questions', spec: '60-second timer testing practical React and Node debugging' },
        { step: '4', label: 'Two hard questions', spec: '120-second timer probing architecture and system tradeoffs' },
        { step: '5', label: 'Synced evaluation', spec: 'Groq scores answers and updates the ranked interviewer dashboard' },
      ],
    },
    {
      id: 'email-responder',
      category: 'Full-Stack AI',
      year: '2025',
      name: 'AI Email Responder',
      subtitle: 'Fine-tuned GPT-2 automated Gmail assistant',
      repo: 'https://github.com/srivatsabaggi7/AI-Email-Responder',
      live: null,
      challenge:
        'Automating inbox replies safely requires scoped OAuth2 credentials, state tracking, and strict rules to avoid replying to automated notifications.',
      architecture:
        'Python data preparation and fine-tuning pipeline adapting GPT-2 via Hugging Face Transformers, connected to the Gmail REST API with OAuth2 token persistence and sender filtering.',
      outcome:
        'Ingests unread human messages, bypasses no-reply senders, dispatches context-aware replies to the latest thread, and marks emails read.',
      stack: ['Python', 'Hugging Face Transformers', 'Fine-tuned GPT-2', 'Gmail REST API', 'OAuth2'],
      visualizerType: 'email',
      pipeline: [
        { step: '1', label: 'OAuth2 session', desc: 'Authenticates scoped Gmail read and send permissions via token persistence' },
        { step: '2', label: 'Sender filter', desc: 'Skips automated no-reply addresses and targets only the latest unread message' },
        { step: '3', label: 'GPT-2 generation', desc: 'Fine-tuned Transformer drafts a context-appropriate reply' },
        { step: '4', label: 'Read state commit', desc: 'Sends the reply and marks the thread read to prevent duplicate loops' },
      ],
    },
    {
      id: 'review-buzz',
      category: 'Systems & ML',
      year: '2025',
      name: 'Review-Buzz',
      subtitle: 'Early-reviewer prediction on Amazon Electronics data',
      repo: 'https://github.com/srivatsabaggi7/Review-Buzz',
      live: null,
      challenge:
        'Compressed e-commerce review archives strain local memory and obscure the temporal patterns that separate early adopters from later buyers.',
      architecture:
        'Memory-conscious Python ingestion pipeline over JSONL.gz archives that engineers behavioral and temporal rating features for RandomForest modeling and Seaborn diagnostics.',
      outcome:
        'Identifies early-reviewer behavior cohorts and rating dynamics for product launch analysis.',
      stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
      visualizerType: 'review',
      signals: [
        { step: '1', label: 'Streaming JSONL.gz', desc: 'Processes compressed Amazon Electronics review and metadata files with low memory footprint' },
        { step: '2', label: 'Behavioral features', desc: 'Extracts rating distributions, review frequency, and temporal adoption windows' },
        { step: '3', label: 'RandomForest & diagnostics', desc: 'Predicts early-reviewer segments alongside rating and time-pattern visualizations' },
      ],
    },
  ],
  archiveProjects: [
    {
      name: 'TED Talks Recommendation System',
      stack: ['Python', 'Streamlit', 'TF-IDF', 'Cosine Similarity'],
      summary: 'Content-based transcript similarity recommender and metadata explorer built with Streamlit.',
      repo: 'https://github.com/srivatsabaggi7/TED-Talks-Recommendation-System',
    },
    {
      name: 'LearnEasy LMS',
      stack: ['MongoDB', 'Express', 'React', 'Node.js', 'MUI'],
      summary: 'MERN learning management system with instructor course publishing and student enrollment.',
      repo: 'https://github.com/srivatsabaggi7/LearnEasy',
    },
    {
      name: 'LifeLearn',
      stack: ['TypeScript', 'React Native', 'AsyncStorage'],
      summary: 'Gamified mobile learning app teaching financial literacy, streaks, and decision-making.',
      repo: 'https://github.com/srivatsabaggi7/LifeLearn',
    },
  ],
  experience: [
    {
      period: 'Jul 2026 – Present',
      company: 'Mphasis',
      role: 'Associate Software Engineer',
      location: 'Bengaluru',
      summary:
        'Collaborating with senior data engineers to build Azure-native data pipelines, integrate agentic AI concepts into enterprise workflows, and strengthen software reliability through application testing.',
    },
    {
      period: 'Jan 2026 – Apr 2026',
      company: 'Mphasis',
      role: 'Associate Software Engineer Trainee',
      location: 'Bengaluru',
      summary:
        'Architected a multi-agent semantic mapping system for enterprise process automation and engineered a Python LLM code-generation microservice with a custom multi-iteration self-validation loop deployed through Azure CI/CD and Databricks.',
    },
    {
      period: 'Jul 2025 – Oct 2025',
      company: 'Clara Soft Tech',
      role: 'MERN Stack & ML Intern',
      location: 'Remote',
      summary:
        'Built a FastAPI and Scikit-learn recommendation microservice producing confidence-scored career guidance, integrated into a React, Node.js, Express, and MongoDB user dashboard.',
    },
    {
      period: 'Nov 2022 – Apr 2026',
      company: 'Sreyas Institute of Engineering & Technology',
      role: 'B.Tech in Computer Science and Engineering (8.34 GPA)',
      location: 'Hyderabad',
      summary:
        'Completed undergraduate computer science studies while shipping full-stack web apps, fine-tuned Transformer prototypes, and multi-agent systems.',
    },
  ],
  certifications: [
    { name: 'MCP: Build Rich-Context AI Apps with Anthropic', issuer: 'DeepLearning.AI' },
    { name: 'Agentic AI', issuer: 'DeepLearning.AI' },
    { name: 'Google AI Professional', issuer: 'Coursera' },
    { name: 'Generative AI Foundations', issuer: 'upGrad' },
    { name: 'MongoDB Developer Toolkit: Python', issuer: 'GeeksforGeeks' },
    { name: 'Agile Fundamentals & Power BI Mastery', issuer: 'Udemy' },
  ],
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {},
});

export const selectProfile = (state) => state.portfolio.profile;
export const selectCoreSkills = (state) => state.portfolio.coreSkills;
export const selectPrinciples = (state) => state.portfolio.principles;
export const selectProjects = (state) => state.portfolio.projects;
export const selectArchiveProjects = (state) => state.portfolio.archiveProjects;
export const selectExperience = (state) => state.portfolio.experience;
export const selectCertifications = (state) => state.portfolio.certifications;

export const store = configureStore({
  reducer: {
    portfolio: portfolioSlice.reducer,
  },
});
