import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabbani Sai Varadeep — Cybersecurity & Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Sabbani Sai Varadeep — Cybersecurity enthusiast, full-stack developer and ML practitioner. Penetration testing, secure web apps, and applied machine learning.",
      },
      { property: "og:title", content: "Sabbani Sai Varadeep — Cybersecurity & Software Engineer" },
      {
        property: "og:description",
        content:
          "Cybersecurity-focused software engineer specializing in penetration testing, full-stack development, and machine learning.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
