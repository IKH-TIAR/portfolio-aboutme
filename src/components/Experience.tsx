import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, Zap } from "lucide-react";
import { experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience-section" className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Section Header */}
        <div className="mb-12 border-b border-gray-200 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Chronology</p>
          <h2 className="font-serif text-3xl italic font-light text-black">
            Selected Experience
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-gray-100 pl-6 ml-3 space-y-12">
          
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline bubble icon - Clean Minimalist Dot */}
              <div 
                className="absolute -left-[30px] top-2 flex h-2 w-2 items-center justify-center rounded-full bg-black"
              />

              {/* Card wrapper */}
              <div 
                id={`exp-card-${exp.id}`} 
                className="group rounded border border-gray-100 bg-white p-6 transition-all hover:border-black/50"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
                  <div>
                    {/* Role */}
                    <h3 className="font-serif italic text-lg text-black flex items-center gap-2">
                      {exp.role}
                      {index === 0 && (
                        <span className="inline-flex items-center rounded bg-black px-1.5 py-0.5 text-[8px] font-mono font-medium uppercase text-white tracking-widest">
                          Active
                        </span>
                      )}
                    </h3>
                    
                    {/* Company */}
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-0.5 font-bold">
                      {exp.company}
                    </p>
                  </div>

                  {/* Metadata block */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 font-sans text-xs text-gray-500 leading-relaxed">
                  {exp.bullets.map((bullet, bIndex) => {
                    const styledBullet = bullet
                      .replace(/(10-node n8n workflow|zero human input|over 90%|50\+ applicants weekly|200\+ daily product queries|500\+ prospects monthly|70%|100\+ e-commerce product images daily|automated daily SEO articles|four hours to 15 minutes|4 hours to 15 minutes)/gi, 
                        "<strong>$1</strong>");

                    return (
                      <li key={bIndex} className="flex gap-3 items-start">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-black" />
                        <span 
                          className="prose-strong:font-bold prose-strong:text-black prose-strong:font-mono"
                          dangerouslySetInnerHTML={{ __html: styledBullet }}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          ))}

          {/* Education timeline entry inside the same Chronology */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative"
          >
            <div 
              className="absolute -left-[30px] top-2 flex h-2 w-2 items-center justify-center rounded-full bg-black"
            />

            <div 
              id="exp-education-card"
              className="rounded border border-gray-100 bg-white p-6 transition-all hover:border-black/50"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-serif italic text-lg text-black">
                    BSc in Software Engineering
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-0.5 font-bold">
                    Daffodil International University (Major in Data Science)
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>2021 – 2025</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>Dhaka, Bangladesh</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 py-2 px-3 bg-gray-50/50 rounded border border-gray-100 max-w-fit font-mono text-[10px]">
                <div>
                  <span className="text-gray-400 uppercase tracking-widest text-[8px] block">Academic CGPA</span>
                  <span className="font-bold text-black text-xs">3.92 / 4.00</span>
                </div>
                <div className="h-4 w-[1px] bg-gray-250" />
                <div>
                  <span className="text-gray-400 uppercase tracking-widest text-[8px] block">Specialization</span>
                  <span className="font-medium text-gray-600">Data Science & AI Integrations</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
