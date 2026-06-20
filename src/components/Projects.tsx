import { motion } from "motion/react";
import { Github, Code, Layout, ArrowRight, FolderTree, Database, Terminal, MessageSquare } from "lucide-react";
import { useState } from "react";
import { projects } from "../data";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"proj-1" | "proj-2">("proj-1");

  // Simulated internal technical context for "inspecting" his projects
  const technicalSpotlight = {
    "proj-1": {
      architectureTitle: "Go Clean Layered Architecture (DDD Guidelines)",
      diagramPath: [
        { layer: "1. Presentation Layer (HTTP Delivery)", desc: "Parses queries, handles validation, formats JSON responses using Gin/http standard router." },
        { layer: "2. Application Services (user/ and product/)", desc: "Orchestrates business cases, controls cross-boundary domains via lightweight service pipelines." },
        { layer: "3. Domain Layer (entities/)", desc: "Pure, isolated structs detailing e-commerce core domain rules without external DB dependencies." },
        { layer: "4. Infrastructure / Adapters (infra/ & repository/)", desc: "Implements abstract interfaces via PostgreSQL database and sqlx connectors." }
      ],
      terminalMock: `// Go domain/entities/product.go
type Product struct {
    ID          uuid.UUID \`json:"id"\`
    Name        string    \`json:"name" validate:"required"\`
    Stock       int       \`json:"stock"\`
    Price       float64   \`json:"price"\`
    CreatedAt   time.Time \`json:"created_at"\`
}

// Handler dependency injection
type ProductHandler struct {
    service ports.ProductService
}`
    },
    "proj-2": {
      architectureTitle: "RAG Pipeline Context Injection",
      diagramPath: [
        { layer: "1. YouTube Transcript Fetcher", desc: "Downloads official captions or parses transcripts async using python youtube-transcript-api." },
        { layer: "2. Embedding Engine (Gemini Embeddings)", desc: "Generates high-fidelity vector representations utilizing gemini-embedding-2-preview context lengths." },
        { layer: "3. Vector database Storage (Qdrant)", desc: "Stores indexed vectors inside specialized collection checkpoints for nearest neighbor semantic query searches." },
        { layer: "4. LLM Multi-Turn Context Generator", desc: "Injects context-matched transcript blocks and conversation history into LLM prompt queries dynamically." }
      ],
      terminalMock: `# FastAPI vector retrieval API
@app.post("/api/retrieve")
async def retrieve_context(query: SearchQuery):
    embeddings = ai.embeddings.create(
        model="gemini-embedding-2-preview",
        text=query.text
    )
    results = qdrant_client.search(
        collection_name="youtube-video-chunks",
        query_vector=embeddings
    )
    return {"context": [r.payload for r in results]}`
    }
  };

  return (
    <section id="projects-section" className="bg-white border-y border-gray-100 py-16">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Engineering</p>
            <h2 className="font-serif text-3xl italic font-light text-black">
              Selected Software Projects
            </h2>
          </div>
          
          {/* Quick selection chips for interactive inspection - Typographic clean selector */}
          <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.15em] font-bold">
            <button
              id="tab-proj-1"
              onClick={() => setActiveTab("proj-1")}
              className={`pb-1 transition-all ${
                activeTab === "proj-1" 
                  ? "border-b-2 border-black text-black" 
                  : "text-gray-400 hover:text-black"
              }`}
            >
              Go E-Comm Backend
            </button>
            <button
              id="tab-proj-2"
              onClick={() => setActiveTab("proj-2")}
              className={`pb-1 transition-all ${
                activeTab === "proj-2" 
                  ? "border-b-2 border-black text-black" 
                  : "text-gray-400 hover:text-black"
              }`}
            >
              YouTube Video Agent
            </button>
          </div>
        </div>

        {/* Projects Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Details / Standard Information Column */}
          <div className="lg:col-span-3 space-y-8">
            {projects.map((proj) => {
              const isSelected = activeTab === proj.id;
              if (!isSelected) return null;

              return (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif italic text-2xl text-black">
                      {proj.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed mt-2">
                      {proj.description}
                    </p>
                  </div>

                  {/* Bullet specifics */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold border-b border-gray-100 pb-1">Key Achievements & Flow</h4>
                    <ul className="space-y-3 font-sans text-xs text-gray-500 leading-relaxed">
                      {proj.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-black" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-2">Technologies deployed</h4>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-1 bg-gray-100 text-[9px] uppercase tracking-wider font-semibold text-gray-600 hover:bg-black hover:text-white transition-all duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interaction links */}
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
                    <a
                      id={`link-github-${proj.id}`}
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest font-bold text-black hover:underline"
                    >
                      <Github className="h-4 w-4" />
                      <span>Code Repository</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Architecture Visualizer / "Classy Tech Spotlight" Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              id="project-architect-panel"
              className="rounded border border-gray-205 bg-white p-6 overflow-hidden flex flex-col h-full"
            >
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-gray-200">
                <FolderTree className="h-3.5 w-3.5 text-black" />
                <h4 className="font-serif italic text-base text-black">
                  Interactive Deep-Dive
                </h4>
              </div>

              {/* Diagrams/Paths */}
              <div className="space-y-4 flex-1">
                <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block font-bold">
                  {technicalSpotlight[activeTab].architectureTitle}
                </span>

                <div className="space-y-3">
                  {technicalSpotlight[activeTab].diagramPath.map((step, idx) => (
                    <div key={idx} className="flex gap-3 text-xs leading-relaxed">
                      <div className="font-mono text-gray-400 font-bold shrink-0">
                        [0{idx + 1}]
                      </div>
                      <div>
                        <div className="font-serif italic text-gray-900 font-medium">{step.layer}</div>
                        <div className="text-gray-500 font-sans mt-0.5 text-[11px] leading-relaxed">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Code Terminal Mock snippet */}
                <div className="mt-5 rounded border border-gray-100 bg-gray-50 p-4 font-mono text-[10px] leading-relaxed relative">
                  <span className="text-gray-400 block mb-2 font-mono uppercase tracking-wider text-[8px]">// code artifact snippet</span>
                  <pre className="overflow-x-auto text-[#1A1A1A] custom-scrollbar select-all">
                    <code>{technicalSpotlight[activeTab].terminalMock}</code>
                  </pre>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
