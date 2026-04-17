import { Award } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const certs = [
  { name: "Google Cybersecurity Professional Certificate", year: "2025", issuer: "Google" },
  { name: "CompTIA Security+", year: "2026", issuer: "CompTIA" },
  { name: "Cyber Threat Intelligence", year: "2023", issuer: "IBM" },
  { name: "Cyber Security Essentials", year: "2023", issuer: "Cisco" },
  { name: "Python (Basic)", year: "2024", issuer: "HackerRank" },
];

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="05"
          label="Credentials"
          title={<>Verified <span className="text-gradient-cyber">certifications</span></>}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <div
              key={c.name}
              className="reveal group flex items-center gap-4 bg-gradient-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 group-hover:bg-gradient-cyber group-hover:border-transparent transition-all">
                <Award className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm leading-tight">{c.name}</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  {c.issuer} · {c.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
