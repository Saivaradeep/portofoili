import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-cyber flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold">Sabbani Sai Varadeep</span>
        </div>
        <p className="text-xs font-mono text-muted-foreground">
          © {new Date().getFullYear()} · Designed & built with security in mind.
        </p>
      </div>
    </footer>
  );
}
