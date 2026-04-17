import { Code2, ShieldAlert, Brain, Palette } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Responsive frontend interfaces and robust backend APIs — from static sites to full-stack applications with database integration.",
  },
  {
    icon: ShieldAlert,
    title: "Cybersecurity Analysis",
    description: "Vulnerability assessments, threat detection and security audits using industry-standard tools and methodologies.",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Building, training and deploying ML models for classification, NLP and predictive analytics use-cases.",
  },
  {
    icon: Code2,
    title: "Software Engineer",
    description: "Designing and developing scalable, secure, and high-performance applications with clean code, efficient backend systems, and user-focused frontend experiences.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="06"
          label="Services"
          title={<>What I can <span className="text-gradient-cyber">do for you</span></>}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative bg-gradient-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all hover:-translate-y-2"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-cyber rounded-t-2xl scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:bg-gradient-cyber group-hover:border-transparent transition-all">
                <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              <span className="absolute bottom-6 right-6 font-mono text-xs text-muted-foreground/40 group-hover:text-primary transition-colors">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
