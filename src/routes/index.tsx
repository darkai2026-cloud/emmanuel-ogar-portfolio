import { createFileRoute } from "@tanstack/react-router";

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
  { no: "01", name: "Calvras", url: "https://calvras.com", kind: "Coding agent", desc: "An AI coding agent that reads a codebase, plans changes and writes working code alongside developers." },
  { no: "02", name: "DueOtter", url: "https://dueotter.com", kind: "Invoicing", desc: "An invoice system for creating, sending and tracking invoices and payments without the spreadsheet mess." },
  { no: "03", name: "ExamGlow", url: "https://examglow.com", kind: "Education", desc: "A study website that helps students prepare for exams with focused practice and revision tools." },
];

const stack = ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL", "REST & APIs", "LLM tooling"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 font-mono text-sm">
        <span className="font-semibold">EO.</span>
        <nav className="flex gap-6">
          <a href="#work" className="hover:text-primary">Work</a>
          <a href="#stack" className="hover:text-primary">Stack</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="border-b border-foreground pb-16 pt-16 md:pt-28">
          <p className="font-mono text-sm text-muted-foreground">Software Engineer — Accra, Ghana</p>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight md:text-[8.5rem]">
            Emmanuel<br />Ogar<span className="text-primary">.</span>
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed md:text-xl">
            I build products people use every day — from a coding agent to an invoicing tool to a study platform. Mostly React, always shipped.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
            <a href={`mailto:${EMAIL}`} className="bg-foreground px-5 py-3 text-background hover:bg-primary hover:text-primary-foreground">Email me</a>
            <a href="#work" className="border border-foreground px-5 py-3 hover:bg-secondary">See work ↓</a>
          </div>
        </section>

        <section id="work" className="py-20">
          <h2 className="font-mono text-sm text-muted-foreground">Selected work</h2>
          <ul className="mt-8">
            {projects.map((p) => (
              <li key={p.name} className="border-t border-border last:border-b">
                <a href={p.url} target="_blank" rel="noreferrer" className="group grid gap-4 py-10 md:grid-cols-[80px_1fr_1.2fr_auto] md:items-baseline">
                  <span className="font-mono text-sm text-muted-foreground">{p.no}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-5xl group-hover:text-primary">{p.name}</h3>
                    <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.kind}</p>
                  </div>
                  <p className="max-w-md leading-relaxed">{p.desc}</p>
                  <span className="font-mono text-sm group-hover:text-primary">{p.url.replace("https://", "")} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="stack" className="grid gap-10 border-t border-foreground py-20 md:grid-cols-[1fr_2fr]">
          <h2 className="font-mono text-sm text-muted-foreground">What I work with</h2>
          <ul className="flex flex-wrap gap-3">
            {stack.map((s) => (
              <li key={s} className="border border-foreground px-4 py-2 font-mono text-sm">{s}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="border-t border-foreground py-20">
          <h2 className="font-mono text-sm text-muted-foreground">Contact</h2>
          <p className="mt-6 font-display text-5xl leading-tight md:text-7xl">Have something to build?</p>
          <div className="mt-10 grid gap-6 font-mono md:grid-cols-2">
            <a href={`mailto:${EMAIL}`} className="border-t border-border pt-4 hover:text-primary">
              <span className="block text-xs text-muted-foreground">EMAIL</span>{EMAIL}
            </a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="border-t border-border pt-4 hover:text-primary">
              <span className="block text-xs text-muted-foreground">PHONE</span>{PHONE}
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-8 font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} Emmanuel Ogar
      </footer>
    </div>
  );
}
