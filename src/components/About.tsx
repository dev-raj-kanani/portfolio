"use client";

import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import { Briefcase, GraduationCap, Building2, Code2 } from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "4+ Years",
    description: "Professional experience in backend & full-stack development",
  },
  {
    icon: Building2,
    title: "Enterprise Clients",
    description: "Vedanta, JSW Steel, DCM Shriram, Avaada Energy",
  },
  {
    icon: Code2,
    title: "5,200+ Commits",
    description: "On a single enterprise project — Vedanta PMS",
  },
  {
    icon: GraduationCap,
    title: "MCA Graduate",
    description: "Master of Computer Application, Maharaja Agrasen University",
  },
];

export function About() {
  return (
    <section id="about" className="section-alt py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="About Me"
          subtitle="Passionate about building robust systems that power real industries"
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <AnimatedSection>
            <div className="space-y-4 text-[var(--muted)] leading-relaxed">
              <p>
                I&apos;m a results-driven <span className="text-[var(--fg)] font-medium">Software Engineer</span> with
                over 4 years of hands-on experience building scalable backend systems and web applications
                across <span className="text-[var(--fg)] font-medium">industrial and enterprise domains</span>.
              </p>
              <p>
                My expertise lies in <span className="text-[var(--accent)] font-medium">Python</span> ecosystems —
                particularly <span className="text-[var(--accent)] font-medium">Django, FastAPI, Celery, and Redis</span> —
                where I architect real-time data pipelines, RESTful APIs, and async task processing systems
                that handle mission-critical operations.
              </p>
              <p>
                I&apos;ve delivered end-to-end solutions for major enterprises including Vedanta, JSW Steel,
                DCM Shriram, and Avaada Energy — spanning power management, solar forecasting, steel quality
                control, industrial IoT data platforms, and operational SaaS tools.
              </p>
              <p>
                Beyond backend, I collaborate on frontend development with <span className="text-[var(--accent)] font-medium">React</span>,
                integrate cloud services (<span className="text-[var(--accent)] font-medium">Azure</span>), and work with
                industrial data sources like <span className="text-[var(--accent)] font-medium">OSIsoft PI</span> and AVEVA systems.
              </p>
            </div>
          </AnimatedSection>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="glass-card p-5 h-full">
                  <item.icon className="w-8 h-8 text-[var(--accent)] mb-3" />
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
