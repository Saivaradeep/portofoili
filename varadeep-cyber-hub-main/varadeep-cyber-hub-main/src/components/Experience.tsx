import { Briefcase } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const jobs = [
  {
    role: "Cybersecurity Virtual Intern",
    company: "Goldman Sachs",
    period: "Jun 2023 – Aug 2023",
    points: [
      "Identified weak password hashing algorithms using Hashcat across simulated environments.",
      "Suggested cryptographic improvements aligned with current industry standards (bcrypt, Argon2).",
    ],
    tag: "Security",
  },
  {
    role: "Web Development Intern",
    company: "Let's Grow More",
    period: "Apr 2023 – May 2023",
    points: [
      "Built responsive UI components using HTML, CSS and vanilla JavaScript.",
      "Integrated backend services with Python and MongoDB for full-stack delivery.",
    ],
    tag: "Development",
  },
  {
    role: "Visual & Graphic Design Intern",
    company: "GAO-Tek Inc",
    period: "Mar 2024 – Sep 2024",
    points: [
      "Designed UI layouts with focus on usability, hierarchy and typography.",
      "Customized and themed WordPress websites for client-facing deployments.",
    ],
    tag: "Design",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="03"
          label="Experience"
          title={<>Where I've <span className="text-gradient-cyber">put it to work</span></>}
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          <div className="space-y-12">
            {jobs.map((job, i) => (
              <div
                key={i}
                className={`reveal relative grid sm:grid-cols-2 gap-6 ${
                  i % 2 === 0 ? "" : "sm:[&>*:first-child]:order-2"
                }`}
              >
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 mb-3 ${i % 2 === 0 ? "sm:flex-row-reverse" : ""}`}>
                    <Briefcase className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-mono text-primary">{job.tag}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold">{job.role}</h3>
                  <p className="text-accent font-semibold">{job.company}</p>
                  <p className="text-xs font-mono text-muted-foreground mt-1">{job.period}</p>
                </div>

                {/* Dot */}
                <span className="absolute left-4 sm:left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-glow" />

                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pl-12" : "sm:pr-12"}`}>
                  <div className="bg-gradient-card border border-border rounded-xl p-5 hover:border-primary/40 transition-colors">
                    <ul className="space-y-2">
                      {job.points.map((p, k) => (
                        <li key={k} className="text-sm text-muted-foreground flex gap-2 leading-relaxed">
                          <span className="text-primary mt-1">▹</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
