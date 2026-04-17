import { ArrowRight, Download, Mail, Github, Linkedin, Terminal } from "lucide-react";
import profile from "@/assets/profile.png";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-center w-full">
        {/* Left: text */}
        <div className="space-y-8 animate-[fade-in_0.8s_ease-out]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-xs font-mono text-primary">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
              <span className="relative rounded-full w-2 h-2 bg-primary" />
            </span>
            AVAILABLE FOR HIRE
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm text-accent flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span>~/whoami</span>
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              SABBANI <br />
              <span className="text-gradient-cyber">SAI VARADEEP</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground font-mono">
              <span className="text-primary">{"<"}</span>
              Cybersecurity Enthusiast / Software Developer / ML Practitioner
              <span className="text-primary">{" />"}</span>
            </p>
          </div>

          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            I build secure, intelligent systems — bridging full-stack development with
            offensive security and machine learning. From penetration testing to
            production-grade web apps, I architect solutions that are both robust and resilient.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gradient-cyber text-primary-foreground font-semibold hover:shadow-glow transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-primary/40 text-foreground hover:bg-primary/10 transition-colors"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </div>

          <div className="flex items-center gap-5 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <span className="h-px w-12 bg-border" />
            <span className="font-mono text-xs text-muted-foreground">saivaradeep123@gmail.com</span>
          </div>
        </div>

        {/* Right: profile image */}
        <div className="relative flex justify-center lg:justify-end animate-[fade-in_1s_ease-out_0.2s_both]">
          <div className="relative">
            {/* Glowing orbit rings */}
            <div className="absolute inset-0 -m-8 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-0 -m-16 rounded-full border border-accent/15 animate-[spin_30s_linear_infinite_reverse]" />

            {/* Glow blob */}
            <div className="absolute inset-0 bg-gradient-cyber rounded-full blur-3xl opacity-30 animate-[glow-pulse_3s_ease-in-out_infinite]" />

            {/* Image frame */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-3xl overflow-hidden border-2 border-primary/40 shadow-glow bg-card">
              <img
                src={profile}
                alt="Sabbani Sai Varadeep portrait"
                className="w-full h-full object-cover"
                width={420}
                height={420}
              />
              {/* Scan line */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="h-20 w-full bg-gradient-to-b from-transparent via-primary/30 to-transparent animate-[scan_4s_linear_infinite]" />
              </div>
              {/* Corner brackets */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-primary" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-primary" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-6 bg-card/90 backdrop-blur border border-border rounded-xl px-3 py-2 shadow-card animate-[float_6s_ease-in-out_infinite]">
              <p className="text-[10px] font-mono text-muted-foreground">CGPA</p>
              <p className="text-sm font-bold text-primary">7.51 / 10</p>
            </div>
            <div className="absolute -bottom-4 -right-6 bg-card/90 backdrop-blur border border-border rounded-xl px-3 py-2 shadow-card animate-[float_6s_ease-in-out_infinite_1s]">
              <p className="text-[10px] font-mono text-muted-foreground">EXPERIENCE</p>
              <p className="text-sm font-bold text-accent">3+ Internships</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
