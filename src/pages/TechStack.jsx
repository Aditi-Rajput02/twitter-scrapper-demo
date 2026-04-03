import { Layers } from 'lucide-react'
import './TechStack.css'

const categories = [
  {
    title: 'Data Collection',
    color: 'blue',
    items: [
      { name: 'Agent Reach', role: 'AI-powered Twitter scraper', desc: 'LLM-driven agent that autonomously navigates Twitter, extracts tweets from specified handles, and handles dynamic content. No official API needed.', badge: 'Primary' },
      { name: 'Tweepy', role: 'Twitter API v2 client', desc: 'Official Python library for Twitter API v2. Handles auth, pagination, and rate limits.', badge: 'API' },
      { name: 'Apify', role: 'Web scraping platform', desc: 'Cloud-based scraping platform with pre-built Twitter actors. No API key needed.', badge: 'Alternative' },
      { name: 'Playwright', role: 'Browser automation', desc: 'Headless browser for scraping when API access is limited or for Agent Reach browser control.', badge: 'Fallback' },
    ],
  },
  {
    title: 'Storage Layer',
    color: 'purple',
    items: [
      { name: 'MongoDB', role: 'Primary database', desc: 'Stores raw tweet JSON with flexible schema. Collections for tweets, handles, metadata, and analytics.', badge: 'Primary' },
      { name: 'PyMongo', role: 'MongoDB driver', desc: 'Official Python driver for MongoDB. Used for all CRUD operations and aggregation pipelines.', badge: 'Driver' },
      { name: 'Motor', role: 'Async MongoDB driver', desc: 'Async MongoDB driver for Python — integrates seamlessly with FastAPI for non-blocking DB calls.', badge: 'Async' },
    ],
  },
  {
    title: 'Embeddings & Vector DB',
    color: 'cyan',
    items: [
      { name: 'HuggingFace', role: 'Embedding models', desc: 'sentence-transformers/all-MiniLM-L6-v2 for fast, high-quality semantic embeddings.', badge: 'Primary' },
      { name: 'ChromaDB', role: 'Vector database', desc: 'Local vector DB with persistence. Easy setup, great for development.', badge: 'Local' },
      { name: 'FAISS', role: 'Vector search', desc: 'Facebook AI Similarity Search — blazing fast ANN search for large datasets.', badge: 'Performance' },
      { name: 'Pinecone', role: 'Managed vector DB', desc: 'Fully managed vector database for production-scale deployments.', badge: 'Cloud' },
    ],
  },
  {
    title: 'RAG & LLM',
    color: 'green',
    items: [
      { name: 'LangChain', role: 'RAG framework', desc: 'Orchestrates the retrieval-augmented generation pipeline. Text splitting, chains, agents.', badge: 'Core' },
      { name: 'Claude (Anthropic)', role: 'LLM', desc: 'Claude Opus for highest quality answers. Excellent at following context and citations.', badge: 'Primary' },
      { name: 'OpenAI GPT-4', role: 'LLM alternative', desc: 'GPT-4 Turbo as alternative LLM. Also used for text-embedding-3-small embeddings.', badge: 'Alternative' },
    ],
  },
  {
    title: 'Backend & API',
    color: 'orange',
    items: [
      { name: 'FastAPI', role: 'REST API framework', desc: 'High-performance async Python API with automatic OpenAPI docs generation.', badge: 'Core' },
      { name: 'Uvicorn', role: 'ASGI server', desc: 'Lightning-fast ASGI server for running FastAPI in production.', badge: 'Server' },
      { name: 'Celery', role: 'Task queue', desc: 'Distributed task queue for async background scraping jobs.', badge: 'Queue' },
      { name: 'Redis', role: 'Message broker', desc: 'In-memory data store used as Celery broker and result backend.', badge: 'Broker' },
    ],
  },
  {
    title: 'Frontend',
    color: 'pink',
    items: [
      { name: 'React', role: 'UI framework', desc: 'Component-based UI library for building the chat interface and dashboard.', badge: 'Core' },
      { name: 'Vite', role: 'Build tool', desc: 'Next-generation frontend tooling. Extremely fast HMR and build times.', badge: 'Build' },
      { name: 'Mermaid.js', role: 'Diagram rendering', desc: 'JavaScript-based diagramming tool for rendering architecture flowcharts.', badge: 'Diagrams' },
    ],
  },
]

const quickRef = [
  { component: 'Scraper', technology: 'Agent Reach (AI agent) / Tweepy / Apify', color: 'blue' },
  { component: 'Database', technology: 'MongoDB (tweets, metadata, analytics)', color: 'purple' },
  { component: 'DB Driver', technology: 'PyMongo / Motor (async)', color: 'purple' },
  { component: 'Vector DB', technology: 'Chroma DB (local) / Pinecone (cloud)', color: 'cyan' },
  { component: 'Chunking', technology: 'LangChain RecursiveCharacterTextSplitter', color: 'green' },
  { component: 'Embeddings', technology: 'HuggingFace sentence-transformers', color: 'orange' },
  { component: 'LLM', technology: 'Claude Opus / GPT-4 Turbo', color: 'pink' },
  { component: 'Backend', technology: 'FastAPI + Uvicorn', color: 'blue' },
  { component: 'Task Queue', technology: 'Celery + Redis', color: 'orange' },
  { component: 'Frontend', technology: 'React + Vite', color: 'purple' },
]

export default function TechStack() {
  return (
    <div className="tech-page">
      <div className="tech-hero">
        <div className="tech-hero__inner">
          <div className="section-label">
            <Layers size={12} />
            Tech Stack
          </div>
          <h1 className="tech-hero__title">
            Technology <span className="gradient-text">Stack</span>
          </h1>
          <p className="tech-hero__sub">
            Every tool and library chosen for the Twitter RAG system — with rationale,
            alternatives, and production recommendations.
          </p>
        </div>
      </div>

      <div className="tech-content">
        {/* Quick reference table */}
        <div className="tech-quick glass-card">
          <h2 className="tech-quick__title">Quick Reference</h2>
          <div className="tech-quick__grid">
            {quickRef.map((item) => (
              <div key={item.component} className="tech-quick__item">
                <span className={`tag tag-${item.color}`}>{item.component}</span>
                <span className="tech-quick__tech">{item.technology}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category cards */}
        {categories.map((cat, ci) => (
          <div key={cat.title} className="tech-category">
            <div className={`tech-category__header tech-category__header--${cat.color}`}>
              <h2 className="tech-category__title">{cat.title}</h2>
              <span className="tech-category__count">{cat.items.length} tools</span>
            </div>
            <div className="tech-category__grid">
              {cat.items.map((item, ii) => (
                <div
                  key={item.name}
                  className={`tech-item glass-card tech-item--${cat.color} animate-fade-in-up`}
                  style={{ animationDelay: `${(ci * 0.1) + (ii * 0.05)}s` }}
                >
                  <div className="tech-item__top">
                    <div className="tech-item__name-row">
                      <h3 className="tech-item__name">{item.name}</h3>
                      <span className={`tag tag-${cat.color}`}>{item.badge}</span>
                    </div>
                    <p className="tech-item__role">{item.role}</p>
                  </div>
                  <p className="tech-item__desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Architecture decision note */}
        <div className="tech-note glass-card">
          <div className="tech-note__icon">💡</div>
          <div>
            <h3 className="tech-note__title">Architecture Decision Notes</h3>
            <ul className="tech-note__list">
              <li><strong>Agent Reach</strong> is the primary scraper — LLM-driven agent that navigates Twitter autonomously without needing official API keys. Falls back to Tweepy/Apify when needed.</li>
              <li><strong>MongoDB</strong> is the primary database — flexible JSON schema fits tweet data perfectly with no migrations needed.</li>
              <li>Use <strong>Motor (async)</strong> with FastAPI for non-blocking database calls in production.</li>
              <li>Start with <strong>ChromaDB</strong> for local vector search — switch to <strong>Pinecone</strong> for cloud scale.</li>
              <li>Use <strong>HuggingFace embeddings</strong> to avoid per-token API costs during development.</li>
              <li><strong>Celery + Redis</strong> is critical for production — never block the API on scraping.</li>
              <li>Claude Opus gives the best citation quality; GPT-4 Turbo is a cost-effective alternative.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
