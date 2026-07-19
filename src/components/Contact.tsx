"use client";

import { AnimatedSection, SectionHeading } from "./AnimatedSection";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./icons";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "kananiraj1487@gmail.com",
    href: "mailto:kananiraj1487@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6353468226",
    href: "tel:+916353468226",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/raj-kanani",
    href: "https://linkedin.com/in/raj-kanani",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/raj-kanani",
    href: "https://github.com/raj-kanani",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Ahmedabad, India",
    href: null,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="Get in Touch"
          subtitle="Let's discuss how I can contribute to your team or project"
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {contactLinks.map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 0.08}>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="glass-card p-5 flex items-start gap-4 group"
                >
                  <item.icon className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-[var(--muted)] mb-0.5">{item.label}</p>
                    <p className="font-medium text-sm truncate group-hover:text-[var(--accent)] transition-colors">
                      {item.value}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)] ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ) : (
                <div className="glass-card p-5 flex items-start gap-4">
                  <item.icon className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-[var(--muted)] mb-0.5">{item.label}</p>
                    <p className="font-medium text-sm">{item.value}</p>
                  </div>
                </div>
              )}
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <div className="glass-card p-8 md:p-12">
            <h3 className="text-2xl font-bold mb-4">
              Ready to build something{" "}
              <span className="gradient-text">amazing</span> together?
            </h3>
            <p className="text-[var(--muted)] mb-6 max-w-lg mx-auto">
              I&apos;m currently open to new opportunities in backend engineering, full-stack development,
              and enterprise software architecture roles.
            </p>
            <a
              href="mailto:kananiraj1487@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-[var(--accent)]/25"
            >
              <Mail className="w-4 h-4" />
              Send me an email
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
