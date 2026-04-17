import {
  Code, Shield, Wrench, Database, MonitorCog, Brain, Users
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    icon: Code,
    title: "Programming",
    items: ["Python", "Java", "SQL", "C", "C++", "HTML", "CSS", "JavaScript"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    items: ["Penetration Testing", "Network Security", "Vulnerability Assessment"],
    accent: true,
  },
  {
    icon: Wrench,
    title: "Security Tools",
    items: ["Wireshark", "Nmap", "Nessus", "Hashcat", "SIEM", "IDS/IPS", "EDR"],
  },
  {
    icon: Brain,
    title: "ML & Data",
    items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "MongoDB"],
  },
  {
    icon: MonitorCog,
    title: "Operating Systems",
    items: ["Linux", "Windows"],
  },
  {
    icon: Users,
    title: "Soft Skills",
    items: ["Problem Solving", "Communication", "Teamwork", "Critical Thinking"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="02"
          label="Tech Stack"
          title={<>Tools I use to <span className="text-gradient-cyber">build & defend</span></>}
          description="A versatile toolkit spanning offensive security, full-stack development, and applied machine learning."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g, i) => (
            <div
              key={g.title}
              className={`reveal group relative bg-gradient-card border rounded-2xl p-6 transition-all hover:-translate-y-1 ${
                g.accent
                  ? "border-primary/40 shadow-glow"
                  : "border-border hover:border-primary/40"
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className={`absolute top-6 right-6 w-10 h-10 rounded-lg flex items-center justify-center ${
                g.accent ? "bg-gradient-cyber" : "bg-primary/10 group-hover:bg-gradient-cyber"
              } transition-all`}>
                <g.icon className={`w-5 h-5 ${g.accent ? "text-primary-foreground" : "text-primary group-hover:text-primary-foreground"}`} />
              </div>
              <h3 className="font-display text-lg font-bold mb-4 pr-12">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
