import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, Github, Linkedin, Send, MapPin } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

const contacts = [
  { icon: Mail, label: "Email", value: "saivaradeep123@gmail.com", href: "mailto:saivaradeep123@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 9063459881", href: "tel:+919063459881" },
  { icon: Github, label: "GitHub", value: "@saivaradeep", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Sabbani Saivaardeep", href: "https://linkedin.com" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
      setSubmitting(false);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="07"
          label="Contact"
          title={<>Let's <span className="text-gradient-cyber">build something</span></>}
          description="Have a project, a security challenge, or a role in mind? My inbox is always open."
        />

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10">
          {/* Contact info */}
          <div className="reveal space-y-4">
            <div className="bg-gradient-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4 text-accent">
                <MapPin className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Based in India</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Open to remote work, full-time roles, freelance security audits, and collaboration
                on open-source security tooling.
              </p>
              <div className="space-y-3">
                {contacts.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-gradient-cyber transition-all">
                      <c.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted-foreground">{c.label}</p>
                      <p className="text-sm font-medium">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="reveal bg-gradient-card border border-border rounded-2xl p-8 space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-input/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name"
                maxLength={100}
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-input/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="you@example.com"
                maxLength={255}
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="w-full bg-input/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Tell me about your project..."
                maxLength={1000}
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-cyber text-primary-foreground font-semibold hover:shadow-glow transition-all disabled:opacity-60"
            >
              {submitting ? "Sending..." : <>Send Message <Send className="w-4 h-4" /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
