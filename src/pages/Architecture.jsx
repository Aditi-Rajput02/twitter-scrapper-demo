import { useEffect, useRef, useState } from 'react'
import { BarChart3, Download, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react'
import mermaid from 'mermaid'
import './Architecture.css'

const DIAGRAM = `
flowchart TD
    SRC["🐦 Twitter Data Source\\nFetch tweets from specified handles & users"]:::source

    SRC --> SCR["🕷️ Twitter Scraper\\nAgent Reach / Tweepy / Apify"]:::scraper
    SRC --> VAL["✅ Data Validator\\nClean & normalize"]:::validator
    SCR --> VAL

    VAL --> VDB[("🔍 Vector Database\\nFAISS / ChromaDB")]:::vectordb
    VAL --> DOC[("📄 MongoDB\\nRaw tweet data")]:::docstore
    VAL --> SQL[("🗄️ MongoDB\\nMetadata & Analytics")]:::sqldb

    DOC --> EMB["🧠 Embedding Service\\nClaude / OpenAI API\\nConvert tweets to vector embeddings"]:::embed
    VDB -.-> EMB

    EMB --> CHK["✂️ Text Chunker\\nBreak tweets into chunks"]:::chunker
    CHK --> IDX["📑 RAG Indexer\\nIndex for retrieval"]:::indexer

    CHK --> QE["🔎 Query Engine\\nRAG Pipeline\\nAccept questions, search & retrieve relevant tweets"]:::query
    IDX --> QE
    VDB -.-> QE

    QE --> LLM["🤖 LLM Generator\\nClaude\\nGenerate answer from context"]:::llm

    classDef source fill:#dbeafe,stroke:#93c5fd,stroke-width:2px,color:#1e3a5f
    classDef scraper fill:#fee2e2,stroke:#fca5a5,stroke-width:2px,color:#7f1d1d
    classDef validator fill:#fee2e2,stroke:#fca5a5,stroke-width:2px,color:#7f1d1d
    classDef vectordb fill:#d1fae5,stroke:#6ee7b7,stroke-width:2px,color:#064e3b
    classDef docstore fill:#d1fae5,stroke:#6ee7b7,stroke-width:2px,color:#064e3b
    classDef sqldb fill:#d1fae5,stroke:#6ee7b7,stroke-width:2px,color:#064e3b
    classDef embed fill:#ede9fe,stroke:#c4b5fd,stroke-width:2px,color:#3b0764
    classDef chunker fill:#fef3c7,stroke:#fcd34d,stroke-width:2px,color:#78350f
    classDef indexer fill:#fef3c7,stroke:#fcd34d,stroke-width:2px,color:#78350f
    classDef query fill:#dcfce7,stroke:#86efac,stroke-width:2px,color:#14532d
    classDef llm fill:#ede9fe,stroke:#c4b5fd,stroke-width:2px,color:#3b0764
`

const phases = [
  { id: 1, color: 'blue', title: 'Twitter Data Source', desc: 'Fetch tweets from specified handles & users via Twitter API v2.' },
  { id: 2, color: 'red', title: 'Twitter Scraper', desc: 'Agent Reach (primary AI agent) or Tweepy/Apify (fallback) — collects & parses tweets with pagination and rate-limit handling.' },
  { id: 3, color: 'orange', title: 'Data Validator', desc: 'Clean, deduplicate, and normalize tweet data before storage.' },
  { id: 4, color: 'green', title: 'Storage Layer', desc: 'Vector DB (FAISS/ChromaDB) for embeddings, MongoDB for raw tweets and metadata.' },
  { id: 5, color: 'purple', title: 'Embedding Service', desc: 'Claude/OpenAI API converts tweet text into high-dimensional vector embeddings.' },
  { id: 6, color: 'cyan', title: 'Text Chunker + RAG Indexer', desc: 'Break tweets into chunks and index them for fast semantic retrieval.' },
  { id: 7, color: 'green', title: 'Query Engine', desc: 'RAG pipeline accepts questions, searches vector DB, retrieves relevant tweets.' },
  { id: 8, color: 'purple', title: 'LLM Generator', desc: 'Claude generates grounded answers from retrieved tweet context with citations.' },
]

export default function Architecture() {
  const diagramRef = useRef(null)
  const [zoom, setZoom] = useState(1)
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {
        background: '#0a0a0f',
        primaryColor: '#16161f',
        primaryTextColor: '#f0f0ff',
        primaryBorderColor: '#3a3a55',
        lineColor: '#4f8ef7',
        secondaryColor: '#111118',
        tertiaryColor: '#1c1c28',
        edgeLabelBackground: '#111118',
        clusterBkg: '#111118',
        clusterBorder: '#2a2a3a',
        titleColor: '#f0f0ff',
        nodeTextColor: '#f0f0ff',
        fontFamily: 'Inter, system-ui, sans-serif',
      },
      flowchart: {
        curve: 'basis',
        padding: 20,
        nodeSpacing: 50,
        rankSpacing: 60,
        useMaxWidth: true,
      },
    })

    const renderDiagram = async () => {
      if (diagramRef.current) {
        try {
          diagramRef.current.innerHTML = ''
          const id = 'arch-diagram-' + Date.now()
          const { svg } = await mermaid.render(id, DIAGRAM)
          diagramRef.current.innerHTML = svg
          setRendered(true)
        } catch (e) {
          console.error('Mermaid render error:', e)
        }
      }
    }

    renderDiagram()
  }, [])

  const handleZoomIn = () => setZoom(z => Math.min(z + 0.15, 2.5))
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.15, 0.4))
  const handleReset = () => setZoom(1)

  const handleDownload = () => {
    const svg = diagramRef.current?.querySelector('svg')
    if (!svg) return
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'twitter-rag-architecture.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="arch-page">
      <div className="arch-hero">
        <div className="arch-hero__inner">
          <div className="section-label">
            <BarChart3 size={12} />
            System Architecture
          </div>
          <h1 className="arch-hero__title">
            High-Level <span className="gradient-text">Architecture</span>
          </h1>
          <p className="arch-hero__sub">
            End-to-end data flow from Twitter handles to RAG-powered query interface.
            Built with a modular, production-ready design.
          </p>
        </div>
      </div>

      <div className="arch-content">
        {/* Diagram card */}
        <div className="arch-diagram-card glass-card">
          <div className="arch-diagram-toolbar">
            <span className="arch-diagram-title">
              <BarChart3 size={16} />
              System Flow Diagram
            </span>
            <div className="arch-diagram-controls">
              <button className="arch-ctrl-btn" onClick={handleZoomOut} title="Zoom out">
                <ZoomOut size={16} />
              </button>
              <span className="arch-zoom-label">{Math.round(zoom * 100)}%</span>
              <button className="arch-ctrl-btn" onClick={handleZoomIn} title="Zoom in">
                <ZoomIn size={16} />
              </button>
              <button className="arch-ctrl-btn" onClick={handleReset} title="Reset zoom">
                <RefreshCw size={16} />
              </button>
              <button className="arch-ctrl-btn arch-ctrl-btn--download" onClick={handleDownload} title="Download SVG">
                <Download size={16} />
                Export SVG
              </button>
            </div>
          </div>

          <div className="arch-diagram-viewport">
            <div
              className="arch-diagram-inner"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
            >
              {!rendered && (
                <div className="arch-diagram-loading">
                  <div className="arch-spinner" />
                  <span>Rendering diagram...</span>
                </div>
              )}
              <div ref={diagramRef} className="arch-diagram-svg" />
            </div>
          </div>
        </div>

        {/* Phase breakdown */}
        <div className="arch-phases">
          <h2 className="arch-phases__title">
            Architecture <span className="gradient-text">Breakdown</span>
          </h2>
          <div className="arch-phases__grid">
            {phases.map((p) => (
              <div key={p.id} className={`arch-phase glass-card arch-phase--${p.color}`}>
                <div className={`arch-phase__num arch-phase__num--${p.color}`}>
                  {String(p.id).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="arch-phase__title">{p.title}</h3>
                  <p className="arch-phase__desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data flow table */}
        <div className="arch-table-card glass-card">
          <h2 className="arch-table__title">Data Flow Summary</h2>
          <div className="arch-table-wrap">
            <table className="arch-table">
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Input</th>
                  <th>Output</th>
                  <th>Technology</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="tag tag-blue">Scraper</span></td>
                  <td>Twitter handles</td>
                  <td>Raw JSON tweets</td>
                  <td>Agent Reach / Tweepy / Apify</td>
                </tr>
                <tr>
                  <td><span className="tag tag-cyan">Storage</span></td>
                  <td>Raw JSON</td>
                  <td>Stored documents</td>
                  <td>MongoDB</td>
                </tr>
                <tr>
                  <td><span className="tag tag-orange">Processing</span></td>
                  <td>Raw tweets</td>
                  <td>Clean tweet records</td>
                  <td>Python / PyMongo</td>
                </tr>
                <tr>
                  <td><span className="tag tag-pink">Embedding</span></td>
                  <td>Tweet text</td>
                  <td>Float vectors</td>
                  <td>HuggingFace</td>
                </tr>
                <tr>
                  <td><span className="tag tag-green">Vector DB</span></td>
                  <td>Embeddings</td>
                  <td>Indexed vectors</td>
                  <td>FAISS / ChromaDB</td>
                </tr>
                <tr>
                  <td><span className="tag tag-purple">RAG API</span></td>
                  <td>User query</td>
                  <td>LLM answer + citations</td>
                  <td>FastAPI + Claude</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
