import type { ReactNode } from "react";
import { DisclaimerBanner } from "./DisclaimerBanner";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
  showDisclaimer?: boolean;
}

export function Layout({ children, showDisclaimer = true }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showDisclaimer && <DisclaimerBanner />}
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-body">
                © {new Date().getFullYear()} OcuScreen+. For research use only —
                not a medical device.
              </span>
            </div>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground font-body hover:text-foreground transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
