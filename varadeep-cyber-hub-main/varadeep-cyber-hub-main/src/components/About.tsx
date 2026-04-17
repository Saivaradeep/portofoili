import { GraduationCap, ShieldCheck, Code2, Brain } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const education = [
  {
    degree: "B.Tech — Computer Science (Cyber Security)",
    school: "Institute of Aeronautical Engineering",
    period: "2020 – 2024",
    score: "CGPA: 7.51",
  },
  {
    degree: "Intermediate (TSBIE)",
    school: "Shine Junior College",
    period: "2020",
    score: "88.4%",
  },
  {
    degree: "Secondary Education",
    school: "Mother's Land High School",
    period: "2018",
    score: "CGPA: 9.2",
  },
];

const highlights = [
  { icon: ShieldCheck, label: "Security First", text: "Vulnerability assessment & penetration testing mindset." },
  { icon: Code2, label: "Full-Stack Builder", text: "End-to-end web apps with modern stacks & APIs." },
  { icon: Brain, label: "ML Driven", text: "Applied ML for phishing & behavioral analysis." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="01"
          label="About"
          title={<>Engineer at the intersection of <span className="text-gradient-cyber">code & security</span></>}
        />

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12">
          <div className="reveal space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate <span className="text-foreground font-semibold">Computer Science graduate specializing in Cyber Security</span> with
              hands-on experience identifying vulnerabilities, building secure systems, and shipping
              responsive applications. My foundation spans networking, threat analysis, and modern
              web development.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              I enjoy turning complex security problems into clean, defensible solutions — and I bring
              the same rigor to product engineering, where performance, accessibility, and code
              quality matter as much as the feature itself.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="bg-gradient-card border border-border rounded-xl p-4 hover:border-primary/50 transition-colors"
                >
                  <h.icon className="w-6 h-6 text-primary mb-3" />
                  <p className="font-semibold text-sm mb-1">{h.label}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{h.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-accent" />
              <h3 className="font-display text-xl font-bold">Education</h3>
            </div>
            {education.map((e, i) => (
              <div
                key={i}
                className="relative pl-6 pb-6 border-l border-border last:pb-0 group"
              >
                <span className="absolute -left-[6px] top-1 w-3 h-3 rounded-full bg-gradient-cyber shadow-glow" />
                <p className="font-mono text-xs text-accent mb-1">{e.period}</p>
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {e.degree}
                </h4>
                <p className="text-sm text-muted-foreground">{e.school}</p>
                <p className="text-sm font-mono text-primary mt-1">{e.score}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
