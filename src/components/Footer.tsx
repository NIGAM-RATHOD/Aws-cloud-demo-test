"use client";

import { Heart, ExternalLink, Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-void/80 backdrop-blur-md py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left branding */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <div className="font-display font-semibold text-lg tracking-tight text-text-primary flex items-center justify-center md:justify-start gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber shadow-[0_0_8px_var(--accent-amber)]" />
            CLF Console
          </div>
          <p className="text-xs text-text-tertiary max-w-sm leading-relaxed">
            Mission-control style AWS Certified Cloud Practitioner (CLF-C02) exam simulator with 50 full papers & domain practice.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 mt-1 text-xs text-text-secondary">
            <a
              href="https://github.com/NIGAM-RATHOD/Aws-cloud-demo-test"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber transition-colors font-mono"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub Repository
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Center / Right: Buy Me a Coffee section */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary">
            <Coffee className="w-4 h-4 text-amber" />
            <span>Support the Project</span>
          </div>
          <a
            href="https://www.buymeacoffee.com/nigamrathoq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber/50 rounded-xl"
            title="Buy Me a Coffee"
          >
            {/* Standard Buy Me a Coffee Badge */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
              alt="Buy Me a Coffee"
              style={{ height: "54px", width: "195px" }}
              className="rounded-xl shadow-lg border border-amber/30 hover:border-amber/60 transition-colors"
            />
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-hairline-soft flex flex-col sm:flex-row items-center justify-between text-[11px] text-text-tertiary font-mono gap-2">
        <div>© {new Date().getFullYear()} CLF Console · Practice Simulator</div>
        <div className="flex items-center gap-1">
          Built with <Heart className="w-3 h-3 text-rose fill-rose inline" /> for AWS Certification Aspirants
        </div>
      </div>
    </footer>
  );
}
