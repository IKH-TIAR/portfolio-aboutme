import { Sparkles, Terminal, Activity, FileText, Send, Github, Linkedin, Mail } from "lucide-react";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import AutomationSandbox from "./components/AutomationSandbox";
import AiChatbot from "./components/AiChatbot";
import { profileDetails } from "./data";

export default function App() {
  return (
    <div id="portfolio-app" className="min-h-screen bg-white font-sans text-[#1A1A1A] antialiased selection:bg-black selection:text-white">
      
      {/* Sticky Top Classy Navigation Bar - Clean Minimalism */}
      <nav id="header-nav" className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
          {/* Left Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-7 w-7 items-center justify-center rounded border border-black bg-white group-hover:bg-black group-hover:text-white transition-all duration-300">
              <span className="font-serif italic text-xs">ih</span>
            </div>
            <div>
              <span className="font-serif italic text-base font-medium tracking-tight text-[#1A1A1A] block">
                {profileDetails.name}
              </span>
              <span className="font-mono text-[8px] text-gray-400 uppercase tracking-[0.2em] block -mt-1.5 font-semibold">
                AI Automation Engineer
              </span>
            </div>
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-500">
            <a href="#experience-section" className="hover:text-black hover:underline transition-all">
              Experience
            </a>
            <a href="#projects-section" className="hover:text-black hover:underline transition-all">
              Projects
            </a>
            <a href="#skills-section" className="hover:text-black hover:underline transition-all">
              Capabilities
            </a>
            <a href="#sandbox-section" className="hover:text-black hover:underline transition-all flex items-center gap-1.5">
              <Terminal className="h-3 w-3" />
              <span>Sandbox</span>
            </a>
            <a 
              href="#chatbot-section" 
              className="hover:text-black transition-colors flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded"
            >
              <Sparkles className="h-3 w-3 text-black animate-pulse" />
              <span className="text-[#1A1A1A] font-extrabold">Resume Agent</span>
            </a>
          </div>

          {/* Quick email action */}
          <div className="flex items-center gap-3">
            <a
              id="header-cta-email"
              href={`mailto:${profileDetails.email}`}
              className="rounded border border-black bg-white hover:bg-black hover:text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest font-bold text-black transition-all"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Main Structural Layout */}
      <main className="relative">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <AutomationSandbox />
        <AiChatbot />
      </main>

      {/* Footer Block - Elegant Thorne Styling */}
      <footer id="portfolio-footer" className="bg-white text-gray-600 py-12 border-t border-black">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pb-8 border-b border-gray-200">
            
            {/* Left brand column */}
            <div>
              <div className="font-serif italic text-2xl text-black">
                {profileDetails.name}
              </div>
              <p className="font-sans text-xs mt-1 text-gray-500 max-w-sm leading-relaxed">
                Specialized in zero-touch pipeline automations, intelligent LLM integrations, and multi-agent systems that recover human operations by over 90%.
              </p>
            </div>

            {/* Right link index */}
            <div className="flex flex-col md:items-end gap-3 text-xs">
              <span className="text-gray-400 font-mono uppercase tracking-[0.2em] text-[9px] block">Direct Connection</span>
              
              <div className="flex flex-wrap gap-6 text-gray-500 font-medium">
                <a href={`mailto:${profileDetails.email}`} className="hover:text-black underline flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </a>
                <a href={`https://${profileDetails.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-black underline flex items-center gap-1">
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a href={`https://${profileDetails.github}`} target="_blank" rel="noreferrer" className="hover:text-black underline flex items-center gap-1">
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Footnotes */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[9px] text-gray-400 uppercase tracking-wider">
            <div>
              &copy; {new Date().getFullYear()} {profileDetails.name} Studio &bull; Built on Principles of Clarity and Intent
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-3 w-3 text-black" />
              <span>GCP Sandbox Architecture v.2026</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
