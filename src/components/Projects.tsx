"use client";

import { useState } from "react";
import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Zap, Database, Brain, Layers } from "lucide-react";

const projects = [
  {
    title: "Vedanta PMS",
    subtitle: "Power Management System",
    period: "Jun 2025 - Oct 2025",
    icon: Zap,
    iconColor: "text-yellow-500",
    tech: ["Django", "React", "Celery", "Redis", "PostgreSQL", "Selenium", "Azure MSAL", "AG Grid", "Recharts"],
    description:
      "Enterprise power consumption and generation monitoring platform for Vedanta with real-time dashboards, IEX market data integration, and automated report generation.",
    details: [
      "Implemented automated web scraping for energy exchange data, bill management, import scheduling, and water charge reimbursement workflows",
      "Delivered across 5,200+ commits with Azure MSAL authentication for 500+ users",
    ],
  },
  {
    title: "DCM Shriram",
    subtitle: "PI to Azure Data Utility",
    period: "Oct 2025 - Dec 2025",
    icon: Database,
    iconColor: "text-blue-500",
    tech: ["Django", "Celery", "Redis", "PostgreSQL", "Azure SDK", "PIconnect", "ThreadPoolExecutor"],
    description:
      "Middleware for extracting time-series data from OSIsoft PI servers (dual-server failover) and transmitting to Azure Blob Storage / Azure Functions with automatic chunking and batching.",
    details: [
      "Built multi-priority queue routing, circuit breaker patterns, granular locking, and FTP/SFTP capabilities",
      "Comprehensive audit logging and health monitoring system",
    ],
  },
  {
    title: "Avaada Solar",
    subtitle: "Energy Forecasting & DSM Optimization",
    period: "Jan 2026 - Mar 2026",
    icon: Zap,
    iconColor: "text-emerald-500",
    tech: ["FastAPI", "PostgreSQL", "SQLAlchemy", "XGBoost", "Docker", "Selenium", "React Router v7"],
    description:
      "Microservices-based solar energy forecasting and monitoring platform for Avaada Energy's Pavagada (3 plots, 210 MW) and Bhadla solar plants, with real-time 15-minute block generation tracking and dual forecast source comparison (IIT vs Avaada).",
    details: [
      "Built BESS simulation engine with block-wise (96 blocks/day) charge/discharge optimization, reducing DSM deviation penalties by 30%+",
      "Automated data collection via web scraping and scheduled FTP/SFTP ingestion for real-time plant data pipelines",
      "Implemented XGBoost + RandomForest ML forecasting with solar position features, weather data, and historical lag values",
    ],
  },
  {
    title: "e-Logbook",
    subtitle: "Operational Logbook SaaS",
    period: "Feb 2026 - May 2026",
    icon: Layers,
    iconColor: "text-violet-500",
    tech: ["FastAPI", "React 19", "SQLAlchemy", "PostgreSQL", "Redis", "TanStack Query", "Shadcn/UI"],
    description:
      "Architected and developed a multi-tenant industrial e-Logbook SaaS that digitizes manual plant operations through configurable form templates, digital shift handovers, automated approval workflows, scheduled log generation, real-time PI system integration, role-based access control (RBAC), notifications, and end-to-end audit trails.",
    details: [],
  },
  {
    title: "JSW Steel DQM",
    subtitle: "Data Quality Management",
    period: "May 2026 - Present",
    icon: Database,
    iconColor: "text-rose-500",
    tech: ["Python", "Django", "React", "PostgreSQL", "REST API"],
    description:
      "Quality management dashboard for steel manufacturing with QC inspection monitoring, genealogy traceability, defect analysis, and automated judgment rules engine.",
    details: [
      "Built decision center for non-conforming product routing with candidate order matching, grade management, and material group classification",
    ],
  },
  {
    title: "Job Management System",
    subtitle: "Contract & Workflow Automation",
    period: "Jun 2024 - May 2025",
    icon: Layers,
    iconColor: "text-cyan-500",
    tech: ["Python", "Django REST Framework", "PostgreSQL", "DocuSign API", "AWS EC2", "AWS S3", "AWS RDS"],
    description:
      "Comprehensive system for tracking jobs, contracts (DocuSign), materials, labor, invoicing, payments, and work orders with end-to-end automation. Deployed and managed on AWS infrastructure.",
    details: [
      "Integrated DocuSign API for digital contract signing and automated contract lifecycle management",
      "Managed AWS EC2, S3, RDS & IAM for secure, scalable deployment and data storage",
    ],
  },
  {
    title: "Document Management System",
    subtitle: "OCR & NER Processing",
    period: "Aug 2023 - Mar 2024",
    icon: Brain,
    iconColor: "text-orange-500",
    tech: ["Python", "Flask", "OCR", "NER", "PostgreSQL"],
    description:
      "OCR-based document processing system that extracts text from scanned documents and applies Named Entity Recognition (NER) for automated entity identification and classification.",
    details: [],
  },
  {
    title: "Object Detection System",
    subtitle: "Industrial Product Counting",
    period: "Mar 2022 - Aug 2023",
    icon: Brain,
    iconColor: "text-pink-500",
    tech: ["Python", "TensorFlow", "Scikit-Learn", "OpenCV", "Computer Vision"],
    description:
      "ML-powered system for detecting and counting industrial products (TMT bars, pipes) from uploaded images using trained object detection models and computer vision algorithms.",
    details: [],
  },
];

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = project.icon;

  return (
    <AnimatedSection delay={index * 0.08}>
      <div className="glass-card p-6 h-full flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--card-border)]">
              <Icon className={`w-5 h-5 ${project.iconColor}`} />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{project.title}</h3>
              <p className="text-sm text-[var(--muted)]">{project.subtitle}</p>
            </div>
          </div>
          <span className="text-xs text-[var(--muted)] whitespace-nowrap mt-1">{project.period}</span>
        </div>

        <p className="text-sm text-[var(--muted)] leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <AnimatePresence>
          {expanded && project.details.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <ul className="space-y-2 pt-2 border-t border-[var(--card-border)]">
                {project.details.map((d, i) => (
                  <li key={i} className="flex gap-2 text-sm text-[var(--muted)]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        {project.details.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs text-[var(--accent)] hover:underline self-start"
          >
            {expanded ? "Show less" : "Show more"}
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        )}
      </div>
    </AnimatedSection>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Key Projects"
          subtitle="Enterprise solutions I've architected and delivered"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
