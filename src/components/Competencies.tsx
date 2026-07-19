"use client";

import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import {
  Code2,
  Server,
  BarChart3,
  Cloud,
  Cpu,
  Timer,
  Database,
  Rocket,
  Brain,
  Users,
} from "lucide-react";

const competencies = [
  { icon: Code2, label: "Full-Stack Development" },
  { icon: Server, label: "REST API Architecture" },
  { icon: BarChart3, label: "Real-Time Dashboards" },
  { icon: Cloud, label: "Cloud Integration (Azure)" },
  { icon: Cpu, label: "Industrial IoT / SCADA" },
  { icon: Timer, label: "Async Task Processing" },
  { icon: Database, label: "Database Design" },
  { icon: Rocket, label: "CI/CD & Deployment" },
  { icon: Brain, label: "Machine Learning" },
  { icon: Users, label: "Agile / Scrum" },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "8+", label: "Enterprise Projects" },
  { value: "5,200+", label: "Commits (Single Project)" },
  { value: "500+", label: "Users Served" },
];

export function Competencies() {
  return (
    <section className="section-alt py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Core Competencies"
          subtitle="Domains and methodologies I excel in"
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--muted)]">{stat.label}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Competency grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {competencies.map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 0.05}>
              <div className="glass-card p-4 text-center group cursor-default">
                <item.icon className="w-8 h-8 mx-auto mb-2 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Education */}
        <AnimatedSection className="mt-16">
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 text-center">Education</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center md:text-left">
                <h4 className="font-bold text-lg">Master of Computer Application</h4>
                <p className="text-[var(--accent)]">Maharaja Agrasen University</p>
                <p className="text-sm text-[var(--muted)]">2021 - 2023</p>
              </div>
              <div className="text-center md:text-left">
                <h4 className="font-bold text-lg">Bachelor of Computer Application</h4>
                <p className="text-[var(--accent)]">Saurashtra University</p>
                <p className="text-sm text-[var(--muted)]">2018 - 2021</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
