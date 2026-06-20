import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Github, CheckCircle2, Copy, Check } from "lucide-react";
import { useState } from "react";
import { profileDetails } from "../data";

export default function Hero() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <header id="portfolio-hero" className="relative border-b border-slate-100 bg-white pt-24 pb-16">
      {/* Subtle graphic accent - light elegant grid lines */}
      <div 
        id="bg-grid-accent" 
        className="absolute inset-0 pointer-events-none opacity-[0.2]"
        style={{
          backgroundImage: `linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          
          {/* Main Info Columns */}
          <div className="md:col-span-2 flex flex-col justify-center">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs tracking-wider uppercase text-slate-500">
                Available for Senior/Junior AI Developer roles
              </span>
            </motion.div>

            {/* Profile Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="hero-name"
              className="font-serif text-6xl font-light tracking-tighter italic text-black md:text-7xl"
            >
              {profileDetails.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="hero-title"
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 flex items-center gap-2"
            >
              {profileDetails.title}
              <span className="text-[10px] tracking-normal font-normal text-gray-400 font-sans normal-case">
                &mdash; {profileDetails.subtitle}
              </span>
            </motion.h2>

            {/* AI Highlight Banner */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              id="hero-summary"
              className="mt-6 font-sans text-sm leading-relaxed text-gray-500 max-w-xl"
            >
              {profileDetails.summary}
            </motion.p>
            
            {/* Quick Stat Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6"
            >
              <div>
                <span className="block font-serif text-3xl font-light italic text-black">&gt; 90%</span>
                <span className="font-mono text-[9px] uppercase text-gray-400 tracking-wider">Manual Work Cut</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-light italic text-black">10-Node</span>
                <span className="font-mono text-[9px] uppercase text-gray-400 tracking-wider">n8n Expert</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-light italic text-black">3.92 / 4.0</span>
                <span className="font-mono text-[9px] uppercase text-gray-400 tracking-wider">DIU Software Eng.</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Contact Box (Classy Sidebar style) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            id="hero-contact-sidebar"
            className="rounded border border-gray-200 bg-white p-6 shadow-tiny"
          >
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black mb-4 pb-2 border-b border-gray-200">
              Profile & Connections
            </h3>
            
            <div className="space-y-4 font-mono text-[11px]">
              {/* Location */}
              <div className="flex items-center gap-3 text-gray-500">
                <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                <span>{profileDetails.location}</span>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between gap-2 group">
                <a 
                  href={`mailto:${profileDetails.email}`}
                  className="flex items-center gap-3 text-gray-700 hover:text-black transition-colors truncate"
                  title="Send email"
                >
                  <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="underline decoration-gray-300 hover:decoration-black truncate">
                    {profileDetails.email}
                  </span>
                </a>
                <button
                  id="btn-copy-email"
                  onClick={() => handleCopy(profileDetails.email, "email")}
                  className="p-1 text-gray-400 hover:text-black rounded hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Copy email"
                >
                  {copiedText === "email" ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-2 group">
                <a 
                  href={`tel:${profileDetails.phone}`}
                  className="flex items-center gap-3 text-gray-700 hover:text-black transition-colors"
                >
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span>{profileDetails.phone}</span>
                </a>
                <button
                  id="btn-copy-phone"
                  onClick={() => handleCopy(profileDetails.phone, "phone")}
                  className="p-1 text-gray-400 hover:text-black rounded hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Copy phone"
                >
                  {copiedText === "phone" ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-gray-400" />
                <a 
                  href={`https://${profileDetails.linkedin}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-700 hover:text-black underline decoration-gray-300 hover:decoration-black"
                >
                  linkedin.com/in/ikh-tiar
                </a>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-3">
                <Github className="h-4 w-4 text-gray-400" />
                <a 
                  href={`https://${profileDetails.github}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-700 hover:text-black underline decoration-gray-300 hover:decoration-black"
                >
                  github.com/IKH-TIAR
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <a
                id="btn-hire-quick"
                href={`mailto:${profileDetails.email}?subject=Hiring Inquiry - Ikhtiar Hossen`}
                className="w-full inline-flex items-center justify-center gap-2 rounded border border-black bg-black px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest font-bold text-white transition-all hover:bg-white hover:text-black"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Hire Ikhtiar
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </header>
  );
}
