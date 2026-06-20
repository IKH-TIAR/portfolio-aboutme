import { motion, AnimatePresence } from "motion/react";
import { Play, PlayCircle, Terminal, HelpCircle, CheckCircle, Database, Eye, RefreshCw, Layers } from "lucide-react";
import { useState } from "react";

type SandboxModule = "n8n" | "extractor" | "odoo";

export default function AutomationSandbox() {
  const [activeModule, setActiveModule] = useState<SandboxModule>("n8n");
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);
  const [extractedData, setExtractedData] = useState<any>(null);

  // Module 1: n8n Workflow Data
  const n8nSteps = [
    { title: "Cron Trigger", subtitle: "Fires daily at 08:00 AM UTC", code: "{\"cron\": \"0 8 * * *\"}" },
    { title: "SEO Keyword Research", subtitle: "Scrapes Google trends async", code: "{\"keywords\": [\"agentic-workflows\", \"n8n-automation\"]}" },
    { title: "Outline Architect", subtitle: "Calls Gemini outline parameters", code: "{\"headings\": 5, \"tone\": \"editorial\"}" },
    { title: "Content Synthesis", subtitle: "Combines sections & references", code: "{\"wordCount\": 1200, \"model\": \"gemini-3.5-flash\"}" },
    { title: "ClickUp Sync", subtitle: "Logs progress & signs off post", code: "{\"status\": \"Published\", \"url\": \"https://jvai.com/seo-article-1\"}" }
  ];

  // Module 2: Indeed Candidate Data
  const candidatePresets = [
    {
      name: "Sajid Rahman",
      rawText: "Objective: AI builder specializing in Python & LangChain. Exp: Junior Dev at Tech Corp (1.5 years). Skilled in FastAPI, Qdrant db, webhooks, REST APIs. Email: sajid@example.com."
    },
    {
      name: "Tahrima Kabir",
      rawText: "Objective: Senior QA & workflow automation engineer. Exp: automated test logs with node-based systems and Selenium for 3 years. Email: tahrima.kabir@dev.net. Skills: N8N, JS."
    }
  ];
  const [selectedCandidate, setSelectedCandidate] = useState(0);

  // Module 3: Odoo WhatsApp Prompts
  const odooPresets = [
    "Check stock for Blue Leather Shoes Size 10",
    "Do you have Cotton T-Shirt Medium in inventory?",
    "Is Black Wool Coat available? What is the price?"
  ];
  const [odooQuery, setOdooQuery] = useState(odooPresets[0]);
  const [odooResponse, setOdooResponse] = useState<string | null>(null);

  // Simulator Executers
  const runN8NWorkflow = async () => {
    setIsRunning(true);
    setCurrentStep(0);
    setExecutionLogs(["[n8n-node-0] Initializing scheduler: daily cron detected..."]);
    
    const logs = [
      "[n8n-node-0] Initializing scheduler: daily cron detected.",
      "[n8n-node-1] Topic Scraper: identified high-relevance focus point: 'Agentic Workflows in Production'.",
      "[n8n-node-2] Outline Architect: prompt-injecting structuring schemas into Gemini models...",
      "[n8n-node-2] Outline created with 5 major sections, headers prepared.",
      "[n8n-node-3] Content Synthesis: compiling context-grounded article content...",
      "[n8n-node-3] Full 1250-word report compiled successfully. Estimated SEO index quality: 98/100.",
      "[n8n-node-4] ClickUp Sync: pushing publication log task and setting reviewer to 'Manager'..."
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setExecutionLogs((prev) => [...prev, logs[i]]);
      setCurrentStep(Math.min(Math.floor(i / 1.5), n8nSteps.length - 1));
    }
    
    setIsRunning(false);
  };

  const runIndeedExtractor = async () => {
    setIsRunning(true);
    setExecutionLogs(["[Indeed-Watcher] Triggered on new applicant upload...", "[LLM-Parser] Querying structure schemas..."]);
    setExtractedData(null);

    await new Promise((resolve) => setTimeout(resolve, 800));
    setExecutionLogs((prev) => [...prev, "[Entity-Extractor] Successfully tokenized candidate contact details."]);
    
    await new Promise((resolve) => setTimeout(resolve, 800));
    setExecutionLogs((prev) => [...prev, "[ClickUp-Connector] Creating task under board ID 'Indeed-Hiring'..."]);
    
    const candidate = candidatePresets[selectedCandidate];
    const isSajid = candidate.name.includes("Sajid");

    setExtractedData({
      clickupTaskName: `Indeed Applicant: ${candidate.name}`,
      status: "In Review",
      extractedFields: {
        email: isSajid ? "sajid@example.com" : "tahrima.kabir@dev.net",
        languages: isSajid ? ["Python", "SQL"] : ["JavaScript", "Python"],
        frameworks: isSajid ? ["LangChain", "FastAPI"] : ["Selenium"],
        databases: isSajid ? ["Qdrant"] : []
      },
      assignedReviewer: isSajid ? "Senior AI Architect" : "Lead Automation Engineer"
    });
    setExecutionLogs((prev) => [...prev, "[ClickUp-Connector] Task populated! Core fields linked."]);
    setIsRunning(false);
  };

  const runOdooLookup = async () => {
    setIsRunning(true);
    setExecutionLogs([
      `[WhatsApp-Webhook] Incoming message parsed: "${odooQuery}"`,
      "[LLM-Intent-Parser] Identifying query intent: ERP search...",
      "[Odoo-API-Client] Generating structured database search query..."
    ]);
    setOdooResponse(null);

    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    let simulatedERPData = "";
    let finalAnswer = "";

    if (odooQuery.includes("Shoes")) {
      simulatedERPData = "{\"product_id\": 849, \"name\": \"Blue Leather Shoes\", \"size\": 10, \"qty_available\": 5, \"price\": 120.00}";
      finalAnswer = "Yes! We currently have 5 pairs of Blue Leather Shoes (Size 10) in stock. They are priced at $120.00 each. Would you like me to reserve a pair for you?";
    } else if (odooQuery.includes("Cotton")) {
      simulatedERPData = "{\"product_id\": 102, \"name\": \"Cotton T-Shirt\", \"size\": \"M\", \"qty_available\": 0, \"price\": 25.00}";
      finalAnswer = "The Cotton T-Shirt in size Medium is currently out of stock. However, our next inventory delivery is expected in 3 days. I can notify you immediately once it arrives!";
    } else {
      simulatedERPData = "{\"product_id\": 304, \"name\": \"Black Wool Coat\", \"qty_available\": 2, \"price\": 240.00}";
      finalAnswer = "Yes, Black Wool Coat is available! We have exactly 2 left in our secondary warehouse, priced at $240.00. I can help secure your order now.";
    }

    setExecutionLogs((prev) => [
      ...prev,
      `[Odoo-ERP-Response] Live inventory returned: ${simulatedERPData}`,
      "[LLM-Agent] Formulating natural language conversion..."
    ]);

    await new Promise((resolve) => setTimeout(resolve, 800));
    setOdooResponse(finalAnswer);
    setExecutionLogs((prev) => [...prev, "[WhatsApp-Agent] Message response dispatched to phone client."]);
    setIsRunning(false);
  };

  const handleRun = () => {
    if (activeModule === "n8n") runN8NWorkflow();
    else if (activeModule === "extractor") runIndeedExtractor();
    else runOdooLookup();
  };

  return (
    <section id="sandbox-section" className="bg-white border-b border-gray-100 py-16">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div className="mb-10 text-left border-b border-gray-200 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Interactive Sandbox</p>
          <h2 className="font-serif text-3xl italic font-light text-black">
            Zero-Touch Intelligence Centre
          </h2>
          <p className="font-sans text-xs text-gray-500 mt-2 max-w-2xl">
            Live interactive simulations showcasing specific automated agentic designs building products behind the scenes. Run the pipelines directly below.
          </p>
        </div>

        {/* Console Box with tabs */}
        <div className="rounded border border-gray-200 bg-white grid grid-cols-1 md:grid-cols-3 overflow-hidden">
          
          {/* Left panel: Tab Selectors */}
          <div className="bg-gray-50/50 border-r border-gray-250 p-5 flex flex-col justify-between">
            <div className="space-y-2.5">
              <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block font-bold mb-4">
                Select Agent Pipeline
              </span>

              {/* Tab 1 */}
              <button
                id="btn-sandbox-n8n"
                onClick={() => { setActiveModule("n8n"); setExecutionLogs([]); setExtractedData(null); setOdooResponse(null); }}
                disabled={isRunning}
                className={`w-full text-left rounded p-3 border transition-all ${
                  activeModule === "n8n"
                    ? "bg-black border-black text-white"
                    : "border-gray-200/50 bg-white text-gray-500 hover:text-black hover:border-black"
                }`}
              >
                <div className="font-serif italic text-sm">n8n Content Engine</div>
                <div className={`font-mono text-[9px] uppercase tracking-wider font-semibold mt-1 ${activeModule === "n8n" ? "text-gray-300" : "text-gray-400"}`}>Cuts latency by over 93%</div>
              </button>

              {/* Tab 2 */}
              <button
                id="btn-sandbox-extractor"
                onClick={() => { setActiveModule("extractor"); setExecutionLogs([]); setExtractedData(null); setOdooResponse(null); }}
                disabled={isRunning}
                className={`w-full text-left rounded p-3 border transition-all ${
                  activeModule === "extractor"
                    ? "bg-black border-black text-white"
                    : "border-gray-200/50 bg-white text-gray-500 hover:text-black hover:border-black"
                }`}
              >
                <div className="font-serif italic text-sm">Indeed CV Extractor</div>
                <div className={`font-mono text-[9px] uppercase tracking-wider font-semibold mt-1 ${activeModule === "extractor" ? "text-gray-300" : "text-gray-400"}`}>Direct semantic link to ClickUp</div>
              </button>

              {/* Tab 3 */}
              <button
                id="btn-sandbox-odoo"
                onClick={() => { setActiveModule("odoo"); setExecutionLogs([]); setExtractedData(null); setOdooResponse(null); }}
                disabled={isRunning}
                className={`w-full text-left rounded p-3 border transition-all ${
                  activeModule === "odoo"
                    ? "bg-black border-black text-white"
                    : "border-gray-200/50 bg-white text-gray-500 hover:text-black hover:border-black"
                }`}
              >
                <div className="font-serif italic text-sm">Odoo WhatsApp chatbot</div>
                <div className={`font-mono text-[9px] uppercase tracking-wider font-semibold mt-1 ${activeModule === "odoo" ? "text-gray-300" : "text-gray-400"}`}>Live ERP inventory retrieval</div>
              </button>
            </div>

            {/* Run Button wrapper */}
            <div className="pt-6 border-t border-gray-200 mt-6 md:mt-0">
              <button
                id="btn-sandbox-trigger"
                onClick={handleRun}
                disabled={isRunning}
                className="w-full inline-flex items-center justify-center gap-2 rounded border border-black bg-black hover:bg-white hover:text-black transition-all px-4 py-3 font-mono text-[10px] uppercase tracking-widest font-bold text-white disabled:bg-gray-150 disabled:text-gray-400"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Executing pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Trigger Simulation</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Center Column: Visual flow or Form Controls */}
          <div className="col-span-1 md:col-span-2 p-6 flex flex-col justify-between bg-white">
            <div className="flex-1 min-h-[280px]">
              <AnimatePresence mode="wait">
                
                {/* Module A n8n rendering */}
                {activeModule === "n8n" && (
                  <motion.div
                    key="n8n-sandbox"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Active Pipeline Workflow</span>
                      <span className="font-mono text-[9px] bg-gray-100 text-gray-650 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Sequential Nodes</span>
                    </div>

                    <div className="space-y-2">
                       {n8nSteps.map((step, idx) => {
                         const isActive = isRunning && currentStep === idx;
                         const isCompleted = isRunning && currentStep > idx;

                         return (
                           <div 
                             key={idx}
                             className={`flex items-center justify-between rounded border p-3 transition-all ${
                               isActive 
                                 ? "bg-gray-50 border-black shadow-none" 
                                 : isCompleted
                                   ? "bg-white border-gray-150 text-gray-400"
                                   : "bg-white border-gray-100"
                             }`}
                           >
                             <div className="flex items-center gap-3">
                               <span className={`font-mono text-[10px] font-bold h-6 w-6 rounded-full border flex items-center justify-center ${
                                 isActive 
                                   ? "bg-black text-white border-black" 
                                   : "bg-gray-50 border-gray-200 text-gray-400"
                               }`}>
                                 {idx + 1}
                               </span>
                               <div>
                                 <div className={`font-serif italic text-xs ${isActive ? "text-black font-semibold" : "text-gray-850"}`}>{step.title}</div>
                                 <div className={`font-sans text-[11px] ${isActive ? "text-gray-500" : "text-gray-400"}`}>{step.subtitle}</div>
                               </div>
                             </div>

                             {/* Node Code Schema */}
                             <pre className={`font-mono text-[9px] truncate max-w-[125px] rounded px-1.5 py-0.5 ${
                               isActive ? "bg-black text-gray-100" : "bg-gray-50 text-gray-400"
                             }`}>
                               {step.code}
                             </pre>
                           </div>
                         );
                       })}
                    </div>
                  </motion.div>
                )}

                {/* Module B extractor rendering */}
                {activeModule === "extractor" && (
                  <motion.div
                    key="extractor-sandbox"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Parser Input Sandbox</span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Choose candidate profile</span>
                    </div>

                    {/* Pre-set select */}
                    <div className="grid grid-cols-2 gap-3">
                      {candidatePresets.map((cand, idx) => (
                        <button
                          key={idx}
                          id={`cand-preset-${idx}`}
                          disabled={isRunning}
                          onClick={() => { setSelectedCandidate(idx); setExtractedData(null); }}
                          className={`rounded border p-3 text-left transition-all ${
                            selectedCandidate === idx 
                              ? "bg-gray-50 border-black text-black font-semibold" 
                              : "bg-white border-gray-200/60 text-gray-500 hover:border-black/50"
                          }`}
                        >
                          <div className="font-serif italic text-xs font-semibold">{cand.name}</div>
                          <div className="font-sans text-[10px] text-gray-400 truncate mt-0.5">{cand.rawText}</div>
                        </button>
                      ))}
                    </div>

                    {/* Raw Text preview */}
                    <div className="rounded bg-gray-50 border border-gray-100 p-3.5">
                      <div className="font-mono text-[8px] text-gray-400 mb-1.5 uppercase tracking-wider font-bold">Simulated upload CV text:</div>
                      <p className="font-sans text-[11px] italic text-gray-500">
                        "{candidatePresets[selectedCandidate].rawText}"
                      </p>
                    </div>

                    {/* Output parsed card */}
                    {extractedData && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded border border-gray-200 bg-white p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                          <span className="font-serif italic text-xs text-black flex items-center gap-1.5 font-bold">
                            Task Successfully Generated
                          </span>
                          <span className="font-mono text-[8px] bg-black text-white px-2 py-0.5 rounded uppercase font-semibold tracking-wider">Indeed Queue</span>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-[9px] text-gray-700 uppercase tracking-wide">
                          <div>
                            <span className="text-gray-400 block text-[8px] tracking-widest font-bold">Candidate</span>
                            <span className="font-sans font-extrabold text-black normal-case text-[11px]">{extractedData.clickupTaskName}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block text-[8px] tracking-widest font-bold">Status</span>
                            <span className="bg-gray-100 text-black px-1.5 py-0.5 rounded text-[8px] tracking-widest font-extrabold">{extractedData.status}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block text-[8px] tracking-widest font-bold">Extracted Contact</span>
                            <span className="normal-case text-black text-[11px]">{extractedData.extractedFields.email}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block text-[8px] tracking-widest font-bold">Reviewer</span>
                            <span className="font-sans normal-case text-black text-[11px]">{extractedData.assignedReviewer}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* Module C WhatsApp rendering */}
                {activeModule === "odoo" && (
                  <motion.div
                    key="odoo-sandbox"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Incoming WhatsApp Query</span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Live Stock Search</span>
                    </div>

                    {/* Pre-set questions */}
                    <div className="flex flex-wrap gap-2">
                      {odooPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          id={`odoo-preset-${idx}`}
                          disabled={isRunning}
                          onClick={() => { setOdooQuery(preset); setOdooResponse(null); }}
                          className={`rounded border px-2.5 py-1.5 text-left font-sans text-xs transition-all ${
                            odooQuery === preset 
                              ? "bg-gray-50 border-black text-black font-semibold" 
                              : "bg-white border-gray-250 text-gray-500 hover:border-black/50"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    {/* Chat field display */}
                    <div className="border border-gray-102 rounded bg-gray-50 p-4 min-h-[140px] flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-end">
                          <div className="bg-black text-white rounded px-3 py-1.5 text-xs font-sans">
                            {odooQuery}
                          </div>
                        </div>

                        {odooResponse && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-start"
                          >
                            <div className="bg-white border border-gray-200 text-black rounded px-4 py-3 text-xs font-sans flex flex-col gap-1 shadow-none">
                              <span className="font-mono text-[8px] text-gray-400 uppercase tracking-widest font-bold border-b border-gray-100 pb-1 mb-1">Odoo Warehouse Agent</span>
                              <span>{odooResponse}</span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Bottom logs display (always visible mimicking active output) */}
            <div className="mt-6 border-t border-gray-200 pt-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-450 uppercase tracking-wider font-bold">
                <Terminal className="h-3 w-3 text-black" />
                <span>Active Server Runtime Logs</span>
              </div>
              <div className="rounded bg-gray-50 p-3 font-mono text-[10px] text-black min-h-[50px] max-h-[80px] overflow-y-auto custom-scrollbar flex flex-col gap-1 border border-gray-100">
                {executionLogs.length > 0 ? (
                  executionLogs.map((log, idx) => <span key={idx} className="leading-normal">{log}</span>)
                ) : (
                  <span className="text-gray-400 italic">// Waiting to run pipeline simulation...</span>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
