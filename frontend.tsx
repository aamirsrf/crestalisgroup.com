import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";

/* ─────────────── Navbar ─────────────── */
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-3">
          <span className="font-heading text-lg font-bold text-white tracking-tight">
            Crestalis Group
          </span>
        </a>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/aamirashraff"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href="mailto:aamir@crestalisgroup.com"
            className="text-xs text-muted-foreground hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ─────────────── Hero ─────────────── */
function Hero() {
  return (
    <section className="pt-40 pb-32 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,_#ffffff06_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="flex flex-col items-center text-center">
          {/* Logo mark */}
          <div className="mb-12 animate-fade-in-scale">
            <img
              src="./logo.png"
              alt="Crestalis Group"
              className="object-contain" style={{width: '80px', height: '80px'}}
            />
          </div>

          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-up">
            Holding Company
          </p>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight animate-fade-up-d1">
            Building Companies
            <br />
            <span className="text-muted-foreground">That Scale</span>
          </h1>

          <p className="mt-8 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl animate-fade-up-d2">
            Crestalis Group builds, operates, and scales high-growth ventures
            across consulting, lead generation, and emerging industries.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Ventures ─────────────── */
function Ventures() {
  const ventures = [
    {
      name: "InfoConsulting.io",
      description:
        "Growth consulting for high-ticket coaching, consulting, and education companies. We audit, optimize, and scale every stage of the growth engine.",
      tags: ["Growth Strategy", "Sales Optimization", "Revenue Scaling"],
      url: "https://infoconsulting.io",
      accent: "#9b2335",
    },
    {
      name: "theLeadGen.io",
      description:
        "Premium lead generation for insurance agencies. Exclusive, high-intent leads delivered through advanced digital acquisition strategies.",
      tags: ["Lead Generation", "Insurance", "Digital Acquisition"],
      url: "https://theleadgen.io",
      accent: "#6366f1",
    },
  ];

  return (
    <section className="pb-32 relative">
      <div className="divider mb-24" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-fade-up">
            Our Ventures
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight animate-fade-up-d1">
            Portfolio Companies
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {ventures.map((v, i) => (
            <a
              key={v.name}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`venture-card rounded-2xl p-8 md:p-10 block group cursor-pointer ${
                i === 0 ? "animate-fade-up-d2" : "animate-fade-up-d3"
              }`}
            >
              {/* Accent line at top */}
              <div
                className="w-8 h-0.5 rounded-full mb-8 transition-all duration-500 group-hover:w-16"
                style={{ backgroundColor: v.accent }}
              />

              <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                {v.name}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {v.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {v.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium tracking-wide uppercase px-3 py-1 rounded-full border border-border-light text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Footer ─────────────── */
function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-heading text-sm font-semibold text-zinc-600 tracking-tight">
          Crestalis Group
        </span>
        <div className="flex items-center gap-6">
          <a
            href="mailto:aamir@crestalisgroup.com"
            className="text-xs text-zinc-600 hover:text-white transition-colors"
          >
            aamir@crestalisgroup.com
          </a>
        </div>
        <p className="text-xs text-zinc-700">
          &copy; {new Date().getFullYear()} Crestalis Group LLC
        </p>
      </div>
    </footer>
  );
}

/* ─────────────── App ─────────────── */
function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Ventures />
      <Footer />
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
