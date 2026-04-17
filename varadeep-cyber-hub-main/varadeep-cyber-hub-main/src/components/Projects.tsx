import { ExternalLink, Github, Fish, Brain } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const projects = [
  {
    icon: Fish,
    title: "Phishing Website Detection",
    subtitle: "Machine Learning · Security",
    description:
      "Built an ML-powered classifier that detects phishing URLs by extracting lexical, host-based and content-based features. Improved baseline accuracy via ensemble classification algorithms.",
    tags: ["Python", "Scikit-learn", "Pandas", "Feature Engineering"],
    metric: "92%+ Detection Accuracy",
  },
  {
    icon: Brain,
    title: "Schizophrenia Detection from Social Media",
    subtitle: "NLP · Mental Health AI",
    description:
      "Analyzed user-generated text data to identify mental health risk indicators using linguistic and behavioral pattern recognition. Combined NLP techniques with classical ML pipelines.",
    tags: ["Python", "NLP", "Scikit-learn", "Data Analysis"],
    metric: "Research Publication",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="04"
          label="Projects"
          title={<>Selected <span className="text-gradient-cyber">work</span></>}
          description="Real-world applications of machine learning, security analysis and software engineering."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative bg-gradient-card border border-border rounded-2xl p-7 hover:border-primary/50 transition-all hover:-translate-y-1 overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Decorative corner */}
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-gradient-cyber opacity-10 rounded-full blur-3xl group-hover:opacity-30 transition-opacity" />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 rounded-xl bg-gradient-cyber flex items-center justify-center shadow-glow">
                    <p.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="flex gap-2">
                    <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="#" aria-label="Live demo" className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <p className="font-mono text-xs text-accent mb-2">{p.subtitle}</p>
                <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-1 rounded-md bg-secondary/60 border border-border text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">RESULT</span>
                  <span className="text-sm font-bold text-gradient-cyber">{p.metric}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
