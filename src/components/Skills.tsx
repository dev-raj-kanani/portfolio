"use client";

import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    color: "from-blue-500 to-cyan-500",
    skills: ["Python", "JavaScript", "HTML/CSS"],
  },
  {
    title: "Backend",
    color: "from-emerald-500 to-teal-500",
    skills: ["Django", "Django REST Framework", "FastAPI", "Celery", "Redis", "SQLAlchemy"],
  },
  {
    title: "Frontend (Basic)",
    color: "from-violet-500 to-purple-500",
    skills: ["React", "Tailwind CSS", "HTML/CSS", "Jinja2"],
  },
  {
    title: "Databases",
    color: "from-orange-500 to-amber-500",
    skills: ["PostgreSQL", "MySQL", "SQLite", "Elasticsearch"],
  },
  {
    title: "DevOps & Cloud",
    color: "from-rose-500 to-pink-500",
    skills: ["Docker", "Nginx", "Git", "GitHub", "Azure Blob", "Azure Functions", "RabbitMQ", "CI/CD", "AWS EC2", "AWS S3", "AWS RDS", "AWS IAM"],
  },
  {
    title: "Data & ML",
    color: "from-indigo-500 to-blue-500",
    skills: ["Pandas", "NumPy", "TensorFlow", "Scikit-Learn", "OpenCV", "Selenium", "NLP/NER", "OCR"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and tools I use to bring ideas to life"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <AnimatedSection key={category.title} delay={catIdx * 0.08}>
              <div className="glass-card p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                  <h3 className="font-bold text-lg">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIdx * 0.08 + i * 0.03 }}
                      className="px-3 py-1.5 rounded-lg bg-[var(--bg)] border border-[var(--card-border)] text-sm text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
