import { motion } from "motion/react";
import { BrainCircuit, Cpu, Database, Layers, Check } from "lucide-react";
import { useState } from "react";
import { skillCategories } from "../data";

export default function Skills() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  // Define tasks that highlight certain skills
  const presetTasks = [
    {
      id: "task-rag",
      label: "Build RAG Pipelines",
      skillsUsed: ["Python", "LangChain", "Qdrant", "Chroma", "MongoDB Atlas", "GitHub", "FastAPI"]
    },
    {
      id: "task-workflow",
      label: "Zero-Touch Automation",
      skillsUsed: ["Python", "Go", "N8N", "Make", "Git", "GitHub"]
    },
    {
      id: "task-backend",
      label: "Scalable Web APIs",
      skillsUsed: ["Go", "Python", "FastAPI", "PostgreSQL", "MongoDB Atlas", "Git"]
    }
  ];

  // Helper to determine if a skill should be highlighted
  const isSkillHighlighted = (skillName: string) => {
    if (!selectedTask) return true;
    const task = presetTasks.find(t => t.id === selectedTask);
    return task?.skillsUsed.includes(skillName) || false;
  };

  const getIconForCategory = (title: string) => {
    if (title.includes("Languages")) return <Cpu className="h-4 w-4 text-black" />;
    if (title.includes("Frameworks")) return <BrainCircuit className="h-4 w-4 text-black" />;
    if (title.includes("Databases")) return <Database className="h-4 w-4 text-black" />;
    return <Layers className="h-4 w-4 text-black" />;
  };

  return (
    <section id="skills-section" className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-baseline md:justify-between gap-6 border-b border-gray-200 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Inventory</p>
            <h2 className="font-serif text-3xl italic font-light text-black">
              Technical Capabilities
            </h2>
          </div>

          {/* Interactive filter guidelines */}
          <div className="flex flex-col gap-2 shrink-0">
            <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">Highlight skills by goal</span>
            <div className="flex flex-wrap gap-2">
              {presetTasks.map(t => (
                <button
                  key={t.id}
                  id={`btn-${t.id}`}
                  onClick={() => setSelectedTask(selectedTask === t.id ? null : t.id)}
                  className={`border px-3 py-1 font-mono text-[9px] uppercase tracking-wider font-bold transition-all ${
                    selectedTask === t.id 
                      ? "bg-black text-white border-black" 
                      : "bg-white border-gray-200 text-gray-500 hover:text-black hover:border-black"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.05 }}
              className="rounded border border-gray-100 bg-white p-5 flex flex-col justify-between hover:border-black transition-all"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-gray-150">
                  {getIconForCategory(cat.title)}
                  <h3 className="font-serif italic text-base text-black truncate">
                    {cat.title}
                  </h3>
                </div>

                {/* Individual Skill List */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, sIdx) => {
                    const highlighted = isSkillHighlighted(skill);
                    return (
                      <div
                        key={sIdx}
                        className={`font-mono text-[9px] uppercase tracking-wider rounded px-2 py-1 transition-all flex items-center gap-1.5 ${
                          highlighted 
                            ? "bg-gray-50 text-gray-700 border border-gray-100" 
                            : "bg-gray-50/20 text-gray-300 border border-transparent select-none opacity-40"
                        }`}
                      >
                        {selectedTask && highlighted && (
                          <Check className="h-3 w-3 text-black shrink-0" />
                        )}
                        <span>{skill}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
