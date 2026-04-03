import { useState, useEffect, useRef } from 'react'
import mermaid from 'mermaid'
import {
  Bird, Brain, Zap, Search,
  Clock, CheckCircle, ChevronDown, ChevronUp, Server, Layers
} from 'lucide-react'
import './Pipeline.css'

const phases = [
  {
    id: 1,
    phase: 'Phase 1',
    title: 'Setup & Infrastructure',
    icon: <Server size={22} />,
    color: 'blue',
    duration: 'Day 1–2',
    status: 'complete',
    steps: [
      { title: 'Environment Setup', desc: 'Python project with tweepy, langchain, chromadb, sqlalchemy, fastapi dependencies.' },
      { title: 'API Keys', desc: 'Configure Twitter API v2, Claude API key, and HuggingFace tokens in .env file.' },
      { title: 'Database Design', desc: 'Design schema for MongoDB (tweets, handles, metadata collections) and Vector DB (Chroma/Pinecone).' },
    ],
    hld: `graph TD
    A[Developer Machine] -->|pip install| B[Python Environment]
    B --> C[Twitter API v2 Keys]
    B --> D[Claude / HuggingFace Keys]
    B --> E[.env Config File]
    C & D & E --> F[FastAPI App Bootstrap]
    F --> G[(MongoDB)]
    F --> H[(ChromaDB / FAISS)]
    F --> I[Redis Broker]`,
    lld: `graph LR
    subgraph Config
      ENV[.env file]
      ENV --> TK[TWITTER_BEARER_TOKEN]
      ENV --> CK[CLAUDE_API_KEY]
      ENV --> HF[HF_TOKEN]
    end
    subgraph DBSchema
      MDB[(MongoDB)]
      MDB --> T1[tweets collection\nid, text, author, ts, likes, rts]
      MDB --> T2[handles collection\nid, handle, last_scraped]
      VDB[(Vector DB)]
      VDB --> V1[collection: tweets\nembedding + metadata]
    end`,
  },
  {
    id: 2,
    phase: 'Phase 2',
    title: 'Twitter Data Collection',
    icon: <Bird size={22} />,
    color: 'purple',
    duration: 'Day 3',
    status: 'complete',
    steps: [
      { title: 'Agent Reach Scraper', desc: 'LLM-driven agent autonomously navigates Twitter, extracts tweets from specified handles without needing official API keys.' },
      { title: 'Fallback Scrapers', desc: 'Tweepy (Twitter API v2) or Apify actors as fallback when Agent Reach is rate-limited or blocked.' },
      { title: 'Data Extraction', desc: 'Extract text, author, date, likes, retweets, replies, and tweet ID from all scraper outputs.' },
      { title: 'Data Validation', desc: 'Remove duplicates, filter spam, normalize text, validate data integrity before MongoDB storage.' },
    ],
    hld: `graph TD
    A[Input Handles List] --> B{Scraper Router}
    B -->|Primary| AR[Agent Reach\nAI Agent]
    B -->|Fallback| TW[Tweepy\nAPI v2]
    B -->|Alternative| AP[Apify Actor]
    AR & TW & AP --> D[Paginated Tweets]
    D --> E[Raw JSON Store]
    E --> F[Validation Layer]
    F -->|Clean Data| G[(MongoDB)]
    F -->|Duplicates| H[/Discard/]`,
    lld: `graph LR
    subgraph AgentReach
      H1[handle1] & H2[handle2] --> AG[LLM Agent]
      AG -->|Playwright| BR[Browser]
      BR -->|scroll + extract| TW[Tweet Data]
    end
    subgraph Storage
      TW --> RAW[Raw JSON]
      RAW --> VAL{Validate}
      VAL -->|pass| DB[(MongoDB tweets)]
      VAL -->|fail| LOG[Error Log]
    end`,
  },
  {
    id: 3,
    phase: 'Phase 3',
    title: 'Embedding & Indexing',
    icon: <Brain size={22} />,
    color: 'cyan',
    duration: 'Day 4–5',
    status: 'complete',
    steps: [
      { title: 'Text Chunking', desc: 'Use LangChain RecursiveCharacterTextSplitter to chunk long content while preserving metadata.' },
      { title: 'Embedding Generation', desc: 'Batch process tweets through HuggingFace sentence-transformers for cost efficiency.' },
      { title: 'Vector DB Indexing', desc: 'Index embeddings in FAISS/ChromaDB organized by user and date for fast filtering.' },
    ],
    hld: `graph TD
    A[(MongoDB Tweets)] --> B[Text Chunker]
    B -->|LangChain Splitter| C[Tweet Chunks]
    C --> D[HuggingFace Model\nall-MiniLM-L6-v2]
    D -->|384-dim vectors| E[Batch Processor]
    E --> F[(ChromaDB Collection)]
    E --> G[(FAISS Index)]
    F & G --> H[Indexed & Searchable]`,
    lld: `graph LR
    subgraph Chunking
      RAW[Raw Tweet Text] --> SPLIT[RecursiveCharacterTextSplitter]
      SPLIT -->|chunk_size=512| CHUNKS[Text Chunks]
      CHUNKS --> META[Attach Metadata\nauthor, date, id]
    end
    subgraph Embedding
      META --> MODEL[SentenceTransformer]
      MODEL -->|batch=32| VECS[Float32 Vectors]
      VECS --> STORE{Store}
      STORE --> CHROMA[(ChromaDB)]
      STORE --> FAISS[(FAISS)]
    end`,
  },
  {
    id: 4,
    phase: 'Phase 4',
    title: 'RAG Pipeline Setup',
    icon: <Search size={22} />,
    color: 'green',
    duration: 'Day 6',
    status: 'complete',
    steps: [
      { title: 'Query Interface', desc: 'Accept user questions, convert to embeddings, retrieve top-K similar tweets via semantic search.' },
      { title: 'Context Preparation', desc: 'Format retrieved tweets into context block with metadata (author, date) for traceability.' },
      { title: 'LLM Response', desc: 'Send context + question to Claude/GPT. Generate grounded answer with citations.' },
    ],
    hld: `graph TD
    A[User Question] --> B[Query Embedder]
    B -->|same model| C[(Vector DB Search)]
    C -->|top-K tweets| D[Context Builder]
    D --> E[Prompt Template]
    E --> F[Claude / GPT-4]
    F --> G[Answer + Citations]`,
    lld: `graph LR
    subgraph Retrieval
      Q[Question] --> EMB[Embed Query]
      EMB --> SIM[Cosine Similarity]
      SIM --> TOPK[Top-10 Tweets]
      TOPK --> FILTER{Filter by\nauthor/date?}
      FILTER -->|yes| FILTERED[Filtered Results]
      FILTER -->|no| TOPK2[All Results]
    end
    subgraph Generation
      FILTERED & TOPK2 --> CTX[Context Block]
      CTX --> PROMPT[System Prompt\n+ Context + Question]
      PROMPT --> LLM[Claude Opus]
      LLM --> ANS[Answer with Citations]
    end`,
  },
  {
    id: 5,
    phase: 'Phase 5',
    title: 'Backend API & Queue',
    icon: <Zap size={22} />,
    color: 'orange',
    duration: 'Day 7',
    status: 'complete',
    steps: [
      { title: 'FastAPI Endpoints', desc: '/scrape, /query, /status, /tweets — full REST API with OpenAPI docs.' },
      { title: 'Redis Task Queue', desc: 'Celery + Redis for async background scraping jobs with status tracking.' },
      { title: 'Authentication', desc: 'API key or JWT protection on all endpoints with rate limiting.' },
    ],
    hld: `graph TD
    CLIENT[Client / UI] -->|HTTP| API[FastAPI Server]
    API --> EP1[POST /scrape]
    API --> EP2[POST /query]
    API --> EP3[GET /status]
    EP1 -->|enqueue| REDIS[(Redis Broker)]
    REDIS --> CELERY[Celery Workers]
    CELERY --> SCRAPER[Scraper Module]
    EP2 --> RAG[RAG Engine]
    EP3 --> STATUS[Task Status]`,
    lld: `graph LR
    subgraph API Layer
      REQ[Request] --> AUTH{API Key\nValid?}
      AUTH -->|no| 401[401 Unauthorized]
      AUTH -->|yes| RATE{Rate\nLimit OK?}
      RATE -->|no| 429[429 Too Many]
      RATE -->|yes| HANDLER[Route Handler]
    end
    subgraph Queue
      HANDLER --> TASK[Celery Task]
      TASK --> REDIS[(Redis)]
      REDIS --> W1[Worker 1]
      REDIS --> W2[Worker 2]
      W1 & W2 --> RESULT[(Result Backend)]
    end`,
  },
  {
    id: 6,
    phase: 'Phase 6',
    title: 'Optimization & Monitoring',
    icon: <Clock size={22} />,
    color: 'pink',
    duration: 'Advanced',
    status: 'planned',
    steps: [
      { title: 'Performance Tuning', desc: 'Optimize vector DB queries, batch embedding generation, cache frequent queries.' },
      { title: 'Monitoring', desc: 'Log query times, embedding costs, track data freshness, monitor API rate limits.' },
      { title: 'Scheduler', desc: 'APScheduler/Celery beat for daily/weekly automated scraping runs.' },
    ],
    hld: `graph TD
    CRON[Cron Scheduler] -->|daily 2AM| SCRAPE[Auto Scrape Job]
    SCRAPE --> EMBED[Re-embed New Tweets]
    EMBED --> VDB[(Vector DB Update)]
    QUERY[Query Cache] -->|LRU Cache| FAST[Fast Response]
    MONITOR[Prometheus] --> DASH[Grafana Dashboard]
    DASH --> ALERTS[Slack Alerts]`,
    lld: `graph LR
    subgraph Caching
      Q[Query] --> CACHE{In Cache?}
      CACHE -->|hit| RES[Cached Response]
      CACHE -->|miss| RAG[RAG Engine]
      RAG --> STORE[Store in LRU Cache]
      STORE --> RES
    end
    subgraph Monitoring
      API[API Calls] --> PROM[Prometheus Metrics]
      PROM --> latency[Query Latency]
      PROM --> cost[Embedding Cost]
      PROM --> fresh[Data Freshness]
      latency & cost & fresh --> GRAF[Grafana]
    end`,
  },
]

export default function Pipeline() {
  const [expanded, setExpanded] = useState(new Set([1]))

  const toggle = (id) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="pipeline-page">
      <div className="pipeline-hero">
        <div className="pipeline-hero__inner">
          <div className="section-label">
            <Zap size={12} />
            Build Pipeline
          </div>
          <h1 className="pipeline-hero__title">
            6-Phase <span className="gradient-text">Build Pipeline</span>
          </h1>
          <p className="pipeline-hero__sub">
            Step-by-step implementation guide from infrastructure setup to production deployment.
            Each phase includes HLD and LLD architecture diagrams.
          </p>

          <div className="pipeline-progress">
            {phases.map((p) => (
              <div key={p.id} className={`pipeline-progress__step pipeline-progress__step--${p.color}`}>
                <div className={`pipeline-progress__dot pipeline-progress__dot--${p.status}`} />
                <span>{p.phase}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pipeline-content">
        {phases.map((phase, idx) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            isOpen={expanded.has(phase.id)}
            onToggle={() => toggle(phase.id)}
            delay={idx * 0.05}
          />
        ))}
      </div>
    </div>
  )
}

function MermaidDiagram({ chart, id }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current || !chart) return
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {
        background: '#0d1117',
        primaryColor: '#1e2a3a',
        primaryTextColor: '#e6edf3',
        primaryBorderColor: '#30363d',
        lineColor: '#8b949e',
        secondaryColor: '#161b22',
        tertiaryColor: '#21262d',
      },
    })
    const render = async () => {
      try {
        const { svg } = await mermaid.render(`mermaid-${id}`, chart)
        if (ref.current) ref.current.innerHTML = svg
      } catch (e) {
        if (ref.current) ref.current.innerHTML = `<pre style="color:#8b949e;font-size:12px">${chart}</pre>`
      }
    }
    render()
  }, [chart, id])

  return <div ref={ref} className="mermaid-diagram" />
}

function PhaseCard({ phase, isOpen, onToggle, delay }) {
  return (
    <div
      className={`phase-card glass-card phase-card--${phase.color} animate-fade-in-up`}
      style={{ animationDelay: `${delay}s` }}
    >
      <button className="phase-card__header" onClick={onToggle}>
        <div className="phase-card__header-left">
          <div className={`phase-card__icon phase-card__icon--${phase.color}`}>
            {phase.icon}
          </div>
          <div>
            <div className="phase-card__meta">
              <span className={`tag tag-${phase.color}`}>{phase.phase}</span>
              <span className="phase-card__duration">
                <Clock size={12} />
                {phase.duration}
              </span>
              <span className={`phase-card__status phase-card__status--${phase.status}`}>
                {phase.status === 'complete' ? (
                  <><CheckCircle size={12} /> Complete</>
                ) : (
                  <><Clock size={12} /> Planned</>
                )}
              </span>
            </div>
            <h2 className="phase-card__title">{phase.title}</h2>
          </div>
        </div>
        <div className="phase-card__toggle">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {isOpen && (
        <div className="phase-card__body">
          <div className="phase-card__steps">
            {phase.steps.map((step, i) => (
              <div key={i} className="phase-step">
                <div className={`phase-step__dot phase-step__dot--${phase.color}`} />
                <div>
                  <h4 className="phase-step__title">{step.title}</h4>
                  <p className="phase-step__desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="phase-diagrams">
            <div className="phase-diagram-panel">
              <div className="phase-diagram-label">
                <Layers size={13} />
                High-Level Design (HLD)
              </div>
              <div className="phase-diagram-box">
                <MermaidDiagram chart={phase.hld} id={`hld-${phase.id}`} />
              </div>
            </div>
            <div className="phase-diagram-panel">
              <div className="phase-diagram-label">
                <Search size={13} />
                Low-Level Design (LLD)
              </div>
              <div className="phase-diagram-box">
                <MermaidDiagram chart={phase.lld} id={`lld-${phase.id}`} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
