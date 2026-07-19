"use client";

import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    company: "CEREBULB India Pvt. Ltd",
    role: "Software Engineer (Full Stack)",
    location: "GIFT City, Gandhinagar",
    period: "Jun 2025 - Present",
    current: true,
    highlights: [
      "Delivered 5 enterprise projects across energy, steel, and SaaS domains using Django, FastAPI, React & PostgreSQL",
      "Built Vedanta PMS with real-time dashboards, IEX market integration & Azure MSAL auth for 500+ users across 5,200+ commits",
      "Engineered OSIsoft PI to Azure data middleware for DCM Shriram with circuit breaker patterns & multi-priority queue routing",
      "Built solar energy forecasting & DSM optimization platform for Avaada Energy (Pavagada & Bhadla plants) using FastAPI, XGBoost & automated scheduling",
      "Architected e-Logbook multi-tenant SaaS to digitize paper/Excel-based records with approval workflows, scheduled tasks & complete audit trails",
      "Building JSW Steel DQM with defect analysis, genealogy traceability & automated judgment rules engine",
    ],
  },
  {
    company: "WeServe Codes Pvt. Ltd (formerly Plutus Technologies Pvt. Ltd.)",
    role: "Software Engineer (Python / Backend)",
    location: "Ahmedabad",
    period: "Jun 2024 - May 2025",
    current: false,
    highlights: [
      "Built a comprehensive Job Management System covering contracts (DocuSign), materials, labor, invoicing & work order automation",
      "Developed scalable REST APIs with Django REST Framework & PostgreSQL for end-to-end workflow management",
      "Managed AWS infrastructure including EC2, S3, RDS & IAM for deployment and security management",
    ],
  },
  {
    company: "Plutus Technologies Pvt. Ltd",
    role: "Software Engineer (Python)",
    location: "Ahmedabad",
    period: "Mar 2022 - May 2024",
    current: false,
    highlights: [
      "Built OCR-based Document Management System using Flask & ML libraries for automated text extraction and NER classification",
      "Developed ML-powered Object Detection System using TensorFlow & OpenCV for industrial product counting (TMT bars, pipes)",
      "Designed end-to-end database architecture and REST APIs for multiple client projects",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-alt py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="Work Experience"
          subtitle="My professional journey building enterprise-grade systems"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.company} delay={i * 0.15}>
                <div className="relative pl-8 md:pl-20">
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 md:left-8 top-1 w-3 h-3 rounded-full -translate-x-[6px] ${
                      exp.current
                        ? "bg-emerald-500 shadow-lg shadow-emerald-500/50"
                        : "bg-[var(--accent)]"
                    }`}
                  >
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                    )}
                  </div>

                  <div className="glass-card p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-[var(--accent)]">
                          <Building2 className="w-4 h-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[var(--muted)] whitespace-nowrap">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                    </div>
                    <p className="text-sm text-[var(--muted)] mb-4">{exp.location}</p>
                    <ul className="space-y-2">
                      {exp.highlights.map((item, j) => (
                        <li key={j} className="flex gap-3 text-sm text-[var(--muted)] leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
