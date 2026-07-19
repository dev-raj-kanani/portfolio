"use client";

import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--card-border)] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] flex items-center justify-center">
            <Terminal className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm text-[var(--muted)]">
            Raj Kanani &copy; {new Date().getFullYear()}
          </span>
        </div>
        <p className="text-xs text-[var(--muted)]">
          Designed & Developed by Raj Kanani
        </p>
      </div>
    </footer>
  );
}
