import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emmanuel Ogar — Software Engineer" },
      { name: "description", content: "Emmanuel Ogar builds products with React: a coding agent, an invoice system and a study platform." },
      { property: "og:title", content: "Emmanuel Ogar — Software Engineer" },
      { property: "og:description", content: "Builder of Calvras, DueOtter and ExamGlow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "hey.shikari@gmail.com";
const PHONE = "+233 248191726";

const projects = [
  { name: "Calvras", url: "https://calvras.com", tag: "Coding agent", line: "Code that writes itself.", desc: "An AI coding agent that reads your codebase, plans changes and ships working code beside you.", tone: "bg-tone-1" },
  { name: "DueOtter", url: "https://dueotter.com", tag: "Invoicing", line: "Get paid. Faster.", desc: "Create, send and track invoices and payments — without the spreadsheet mess.", tone: "bg-tone-2" },
  { name: "ExamGlow", url: "https://examglow.com", tag: "Education", line: "Study smarter.", desc: "A study platform that helps students prepare for exams with focused practice and revision.", tone: "bg-tone-3" },
];

const stack = ["React", "TypeScript", "Next.js", "Node.js", "Tailwind CSS", "PostgreSQL", "APIs", "LLM tooling"];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-apple motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-10 opacity-0 blur-sm"} ${className}`}>
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? "border-b border-border bg-background/75 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-5 text-xs">
        <a href="#top" className="text-sm font-semibold tracking-tight">Emmanuel Ogar</a>
        <nav className="flex gap-5 text-muted-foreground sm:gap-8">
          <a href="#work" className="transition-colors hover:text-foreground">Work</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen scroll-smooth bg-background font-sans text-foreground antialiased">
      <Nav />
      <main>
        <section className="mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-5 pt-20 text-center">
          <Reveal><p className="text-base font-medium text-muted-foreground sm:text-lg">Software Engineer</p></Reveal>
          <Reveal delay={120}>
            <h1 className="mt-3 text-5xl font-semibold leading-[1.02] tracking-tighter sm:text-7xl md:text-8xl">
              I build things<br />people actually use.
            </h1>
          </Reveal>
          <Reveal delay={260}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Hi, I'm Emmanuel. A coding agent, an invoicing system, a study platform — designed, built and shipped with React.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#work" className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.04] active:scale-95">See my work</a>
              <a href={`mailto:${EMAIL}`} className="group text-sm font-medium text-foreground">Get in touch <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">›</span></a>
            </div>
          </Reveal>
        </section>

        <section id="work" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-20">
          <Reveal><h2 className="text-center text-4xl font-semibold tracking-tight sm:text-6xl">Selected work.</h2></Reveal>
          <div className="mt-14 space-y-6">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <a href={p.url} target="_blank" rel="noreferrer"
                  className={`group block overflow-hidden rounded-[28px] ${p.tone} px-6 pt-12 text-center transition-transform duration-700 ease-apple hover:scale-[1.01] sm:px-12 sm:pt-16`}>
                  <p className="text-sm font-medium text-muted-foreground">{p.tag}</p>
                  <h3 className="mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">{p.name}</h3>
                  <p className="mt-3 text-xl font-medium sm:text-2xl">{p.line}</p>
                  <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{p.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-link">
                    Visit {p.url.replace("https://", "")} <span className="transition-transform duration-300 group-hover:translate-x-1">›</span>
                  </span>
                  <div className="mx-auto mt-12 max-w-2xl translate-y-6 rounded-t-2xl border border-b-0 border-border bg-card shadow-window transition-transform duration-700 ease-apple group-hover:translate-y-2">
                    <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-dot" /><span className="h-2.5 w-2.5 rounded-full bg-dot" /><span className="h-2.5 w-2.5 rounded-full bg-dot" />
                      <span className="mx-auto rounded-md bg-secondary px-3 py-1 text-[11px] text-muted-foreground">{p.url.replace("https://", "")}</span>
                    </div>
                    <div className="space-y-3 p-6 pb-14 text-left">
                      <div className="h-3 w-1/3 rounded-full bg-secondary" />
                      <div className="h-3 w-2/3 rounded-full bg-secondary" />
                      <div className="grid grid-cols-3 gap-3 pt-3">
                        <div className="h-16 rounded-xl bg-secondary" /><div className="h-16 rounded-xl bg-secondary" /><div className="h-16 rounded-xl bg-secondary" />
                      </div>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-24">
          <Reveal>
            <p className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              I care about the details — <span className="text-muted-foreground">fast interfaces, clean code and products that feel effortless.</span>
            </p>
          </Reveal>
          <div className="mt-14 flex flex-wrap gap-3">
            {stack.map((s, i) => (
              <Reveal key={s} delay={i * 50}>
                <span className="inline-block rounded-full bg-secondary px-5 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-primary hover:text-primary-foreground">{s}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-12 bg-inverse px-5 py-28 text-center text-inverse-foreground">
          <Reveal><h2 className="text-4xl font-semibold tracking-tight sm:text-7xl">Let's build something.</h2></Reveal>
          <Reveal delay={150}>
            <div className="mx-auto mt-12 flex max-w-lg flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={`mailto:${EMAIL}`} className="rounded-full bg-inverse-foreground px-7 py-3.5 text-sm font-medium text-inverse transition-transform duration-300 hover:scale-[1.04]">{EMAIL}</a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="rounded-full border border-inverse-muted px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:bg-inverse-foreground hover:text-inverse">{PHONE}</a>
            </div>
          </Reveal>
          <p className="mt-24 text-xs text-inverse-muted">© {new Date().getFullYear()} Emmanuel Ogar</p>
        </section>
      </main>
    </div>
  );
}
