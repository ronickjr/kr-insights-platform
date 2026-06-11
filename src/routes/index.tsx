import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KR Insights — Centro de Inteligência para Mídia Paga" },
      { name: "description", content: "Conecte Meta, Google, LinkedIn e X Ads em um único ambiente. Insights automáticos, decisões mais rápidas, performance em escala." },
      { property: "og:title", content: "KR Insights — Centro de Inteligência para Mídia Paga" },
      { property: "og:description", content: "Pare de analisar métricas. Comece a tomar decisões." },
    ],
  }),
  component: LandingPage,
});

/* ---------- shared helpers ---------- */

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 700ms ease ${delay}ms, transform 700ms cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Counter({ to, suffix = "", prefix = "", duration = 1800 }: { to: number; suffix?: string; prefix?: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{prefix}{val.toLocaleString("pt-BR")}{suffix}</span>;
}

/* ---------- icons (inline SVGs to avoid extra deps) ---------- */
const Icon = {
  Check: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12" /></svg>
  ),
  Bolt: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>
  ),
  Arrow: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  ),
  Star: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
  ),
  Menu: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
  ),
  X: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  ),
};

/* Brand SVG marks for ad platforms (simplified) */
const BrandMark = ({ name, className = "" }: { name: "meta" | "google" | "linkedin" | "x"; className?: string }) => {
  switch (name) {
    case "meta":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-label="Meta Ads">
          <defs><linearGradient id="mg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#0081FB"/><stop offset="1" stopColor="#00C6FF"/></linearGradient></defs>
          <path fill="url(#mg)" d="M6 22c0-6 3-12 8-12 3 0 5 2 7 5 2 3 4 7 7 7 2 0 3-1 3-3s-1-3-3-3c-2 0-3 2-5 5-3 4-5 7-9 7-5 0-8-3-8-6z"/>
        </svg>
      );
    case "google":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-label="Google Ads">
          <path fill="#FBBC04" d="M14 6 5 22a4 4 0 0 0 7 4l9-16a4 4 0 0 0-7-4z"/>
          <path fill="#34A853" d="M19 22a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/>
          <path fill="#4285F4" d="M22 6l9 16a4 4 0 0 1-7 4L15 10a4 4 0 0 1 7-4z" opacity=".9"/>
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-label="LinkedIn Ads">
          <rect width="36" height="36" rx="6" fill="#0A66C2"/>
          <path fill="#fff" d="M11 14h3v11h-3zM12.5 9.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM16 14h3v1.6c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.3 2.3 4.3 5.3V25h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V25h-3z"/>
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-label="X Ads">
          <rect width="36" height="36" rx="6" fill="#000"/>
          <path fill="#fff" d="m20.5 16.4 6.4-7.4h-2.1l-5.5 6.4-4.4-6.4H9l6.7 9.8L9 27.4h2.1l5.9-6.8 4.7 6.8H27zM18 19.3l-.7-1L11.7 10h2.5l4.4 6.3.7 1 5.7 8.2h-2.5z"/>
        </svg>
      );
  }
};

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#solucao", label: "Plataforma" },
    { href: "#integracoes", label: "Integrações" },
    { href: "#beneficios", label: "Benefícios" },
    { href: "#clientes", label: "Clientes" },
  ];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-bold">K</span>
          <span className="font-display text-lg font-bold tracking-tight">KR Insights</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l.label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="#cta" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Entrar</a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]">
            Solicitar demo <Icon.Arrow className="h-4 w-4" />
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-border" aria-label="Menu">
          {open ? <Icon.X className="h-5 w-5" /> : <Icon.Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">{l.label}</a>
            ))}
            <a href="#cta" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">Solicitar demo</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero dashboard mockup ---------- */
function DashboardMockup() {
  const bars = [62, 78, 45, 88, 70, 95, 58, 82, 73, 90, 66, 84];
  return (
    <div className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-6 md:p-8">
      {/* top bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60"/>
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60"/>
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60"/>
        </div>
        <div className="rounded-md bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">app.krinsights.com / overview</div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary animate-[pulse-glow_2s_ease-in-out_infinite]"/>
          ao vivo
        </div>
      </div>

      {/* KPI row */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Investimento total", value: "R$ 482.1k", delta: "+12.4%" },
          { label: "Leads gerados", value: "8.927", delta: "+18.2%" },
          { label: "ROAS médio", value: "5.34x", delta: "+0.42" },
          { label: "CPL médio", value: "R$ 24,80", delta: "-9.1%" },
        ].map((k, i) => (
          <div key={k.label} className="rounded-xl border border-border bg-secondary/40 p-3" style={{ animation: `float-up 6s ease-in-out ${i * 0.4}s infinite` }}>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{k.label}</div>
            <div className="mt-1 font-display text-lg font-bold">{k.value}</div>
            <div className="text-xs text-primary">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* main grid */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* chart */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-secondary/40 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Comparação entre plataformas</div>
              <div className="font-display text-base font-semibold">Performance últimos 30 dias</div>
            </div>
            <div className="flex gap-2 text-[10px]">
              {["Meta","Google","LinkedIn","X"].map((p, idx) => (
                <span key={p} className="flex items-center gap-1 text-muted-foreground"><span className={`h-2 w-2 rounded-full ${["bg-primary","bg-blue-400","bg-sky-300","bg-white/70"][idx]}`}/>{p}</span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex h-40 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col gap-0.5 origin-bottom" style={{ animation: `grow-bar 900ms cubic-bezier(.2,.7,.2,1) ${i * 60}ms both` }}>
                <div className="rounded-sm bg-primary/80" style={{ height: `${h}%` }} />
                <div className="rounded-sm bg-blue-400/70" style={{ height: `${h * 0.7}%` }} />
                <div className="rounded-sm bg-sky-300/60" style={{ height: `${h * 0.4}%` }} />
                <div className="rounded-sm bg-white/40" style={{ height: `${h * 0.25}%` }} />
              </div>
            ))}
          </div>
        </div>

        {/* KR Score */}
        <div className="relative rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-4 neon-glow">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-primary">KR Score™</div>
            <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary">ÓTIMO</span>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="10" fill="none" className="text-secondary"/>
                <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round" className="text-primary" strokeDasharray={`${(87/100) * 314} 314`} style={{ filter: "drop-shadow(0 0 8px currentColor)" }}/>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <div className="font-display text-3xl font-bold"><Counter to={87}/></div>
                  <div className="text-[10px] text-muted-foreground">/ 100</div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Saúde geral das campanhas considerando ROAS, CPL, CTR e conversões.
          </p>
        </div>
      </div>

      {/* best campaign row */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-secondary/40 p-4">
          <div className="text-xs text-muted-foreground">Melhor campanha</div>
          <div className="mt-1 flex items-center justify-between">
            <div className="font-display font-semibold">Atlas — Lead Gen / BR</div>
            <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs text-primary">ROAS 7.8x</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full bg-gradient-to-r from-primary to-primary/60" style={{ width: "78%" }}/>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-secondary/40 p-4">
          <div className="flex items-center gap-2 text-xs text-primary"><Icon.Bolt className="h-3.5 w-3.5"/> insight automático</div>
          <div className="mt-1 text-sm">Google Ads gerou <span className="font-semibold text-foreground">34% mais leads</span> esta semana com CPL estável.</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- sections ---------- */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="absolute inset-x-0 top-0 h-[600px] radial-fade pointer-events-none"/>
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)", backgroundSize: "48px 48px" }}/>
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto mb-6 inline-flex w-full justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-[pulse-glow_2s_ease-in-out_infinite]"/>
              Centro de inteligência para mídia paga
            </span>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mx-auto max-w-4xl text-center font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-gradient">Pare de analisar métricas.</span>
            <br/>
            <span className="relative inline-block">
              Comece a tomar
              <span className="relative ml-3">
                <span className="relative z-10 text-primary">decisões.</span>
                <span className="absolute inset-x-0 bottom-1 h-3 -z-0 bg-primary/20 blur-md"/>
              </span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base text-muted-foreground sm:text-lg">
            Conecte Meta, Google, LinkedIn e X Ads em um único ambiente e descubra oportunidades de crescimento em segundos.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-10px_var(--neon)] transition-all hover:scale-[1.03]">
              Solicitar demonstração
              <Icon.Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#solucao" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary">
              Ver plataforma
            </a>
          </div>
        </Reveal>

        <Reveal delay={320} className="mt-14 md:mt-20">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-b from-primary/20 to-transparent blur-2xl"/>
            <DashboardMockup />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LogosMarquee() {
  const logos = [
    "Atlas Growth","Nexa Digital","Aurora Performance","ScaleHub","Lumina Ads",
    "Vértice Marketing","Rocket Leads","Alpha Growth","Polaris Media","Insight Partners",
  ];
  const row = [...logos, ...logos];
  return (
    <section className="border-y border-border bg-secondary/20 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-sm text-muted-foreground">
          Mais de <span className="font-semibold text-foreground">500 equipes de marketing</span> já centralizam seus dados com a KR Insights.
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <div className="flex w-max gap-12 animate-[marquee_40s_linear_infinite]">
            {row.map((l, i) => (
              <div key={i} className="flex items-center gap-2 text-muted-foreground/70 shrink-0">
                <span className="grid h-7 w-7 place-items-center rounded-md border border-border bg-card text-primary text-xs font-bold">{l[0]}</span>
                <span className="font-display text-lg font-semibold tracking-tight">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const items = [
    "Dados espalhados entre plataformas",
    "Relatórios manuais e demorados",
    "Dificuldade de comparar resultados",
    "Horas perdidas consolidando métricas",
    "Decisões lentas, oportunidades perdidas",
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">O problema</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Seu time perde mais tempo <span className="text-primary">analisando dados</span> do que gerando resultados?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Equipes de performance abrem dezenas de abas todos os dias só para entender o que está acontecendo. O custo é tempo, foco e crescimento.
            </p>
            <ul className="mt-8 space-y-3">
              {items.map((it) => (
                <li key={it} className="flex items-start gap-3 text-sm">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-destructive/15 text-destructive">×</span>
                  <span className="text-muted-foreground">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="glass-card relative aspect-square rounded-3xl p-8">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-6 p-8">
              {(["meta","google","linkedin","x"] as const).map((b, i) => (
                <div key={b} className="relative grid place-items-center rounded-2xl border border-border bg-card/80 p-4" style={{ animation: `float-up 5s ease-in-out ${i * 0.5}s infinite` }}>
                  <BrandMark name={b} className="h-12 w-12" />
                  <div className="absolute -top-2 -right-2 rounded-full bg-destructive/20 px-2 py-0.5 text-[10px] font-semibold text-destructive border border-destructive/40">desconectado</div>
                </div>
              ))}
            </div>
            {/* broken connection lines */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="30" y1="30" x2="70" y2="70" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 3" className="text-destructive/40"/>
              <line x1="70" y1="30" x2="30" y2="70" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 3" className="text-destructive/40"/>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Solution() {
  const features = [
    "Integração automática",
    "Métricas unificadas",
    "Comparação entre canais",
    "Insights automáticos",
    "Relatórios instantâneos",
  ];
  return (
    <section id="solucao" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-1/3 h-[400px] radial-fade pointer-events-none"/>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs uppercase tracking-wider text-primary border border-primary/20">A solução</span>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Todos os seus resultados em <span className="text-gradient">uma única visão.</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-center">
          <Reveal className="lg:col-span-2">
            <ul className="space-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><Icon.Check className="h-5 w-5"/></span>
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-3">
            <div className="glass-card rounded-3xl p-5">
              {/* unified dashboard */}
              <div className="flex items-center justify-between">
                <div className="font-display text-sm font-semibold">Visão Unificada</div>
                <div className="flex -space-x-2">
                  {(["meta","google","linkedin","x"] as const).map((b) => (
                    <span key={b} className="grid h-7 w-7 place-items-center rounded-full border border-border bg-card"><BrandMark name={b} className="h-4 w-4"/></span>
                  ))}
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { l: "Investimento", v: "R$ 482k" },
                  { l: "Leads", v: "8.927" },
                  { l: "ROAS", v: "5.34x" },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl border border-border bg-secondary/40 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{m.l}</div>
                    <div className="font-display text-lg font-bold">{m.v}</div>
                  </div>
                ))}
              </div>
              {/* sparkline */}
              <div className="mt-5 rounded-xl border border-border bg-secondary/40 p-4">
                <div className="text-xs text-muted-foreground">Tendência consolidada</div>
                <svg viewBox="0 0 300 80" className="mt-2 h-24 w-full">
                  <defs>
                    <linearGradient id="sp" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="var(--neon)" stopOpacity="0.5"/>
                      <stop offset="1" stopColor="var(--neon)" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <path d="M0 60 L30 50 L60 55 L90 35 L120 40 L150 25 L180 30 L210 18 L240 22 L270 10 L300 14 L300 80 L0 80 Z" fill="url(#sp)"/>
                  <path d="M0 60 L30 50 L60 55 L90 35 L120 40 L150 25 L180 30 L210 18 L240 22 L270 10 L300 14" stroke="var(--neon)" strokeWidth="2" fill="none" style={{ filter: "drop-shadow(0 0 6px var(--neon))" }}/>
                </svg>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {(["meta","google","linkedin","x"] as const).map((b, i) => (
                  <div key={b} className="rounded-lg border border-border bg-secondary/40 p-2 text-center">
                    <BrandMark name={b} className="mx-auto h-5 w-5"/>
                    <div className="mt-1 text-[10px] text-muted-foreground">{["38%","29%","21%","12%"][i]}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AISection() {
  const insights = [
    { t: "CPL da campanha Atlas caiu 22%", k: "otimização" },
    { t: "Google Ads gerou 34% mais leads esta semana", k: "tendência" },
    { t: "Orçamento da campanha Aurora pode ser ampliado sem aumentar o CPA", k: "oportunidade" },
    { t: "ROAS da campanha Nexa atingiu recorde histórico", k: "marco" },
  ];
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"/>
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs uppercase tracking-wider text-primary">
              <Icon.Bolt className="h-3 w-3"/> KR Insights AI
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              A inteligência que encontra <span className="text-primary">oportunidades</span> antes da sua equipe.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Modelos proprietários cruzam dados de todas as plataformas em tempo real e entregam recomendações acionáveis para o seu time.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass-card relative rounded-3xl p-6 neon-glow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Icon.Bolt className="h-4 w-4"/></span>
                <div>
                  <div className="font-display text-sm font-semibold">Insights Automáticos</div>
                  <div className="text-[11px] text-muted-foreground">Atualizado há 1 min</div>
                </div>
              </div>
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">AO VIVO</span>
            </div>
            <ul className="mt-5 space-y-3">
              {insights.map((i, idx) => (
                <li key={idx} className="group flex items-start gap-3 rounded-xl border border-border bg-card/60 p-3 transition-all hover:border-primary/40 hover:bg-card">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary/15 text-primary"><Icon.Bolt className="h-3.5 w-3.5"/></span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm">{i.t}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{i.k}</div>
                  </div>
                  <Icon.Arrow className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"/>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { t: "Economize horas toda semana", d: "Pare de consolidar relatórios manualmente. Tudo automático." },
    { t: "Centralize todas as plataformas", d: "Meta, Google, LinkedIn e X Ads em um único ambiente." },
    { t: "Encontre oportunidades rapidamente", d: "IA proprietária identifica padrões antes da sua equipe." },
    { t: "Compare campanhas com facilidade", d: "Métricas padronizadas entre canais e clientes." },
    { t: "Crie relatórios instantaneamente", d: "Templates white-label prontos para clientes." },
    { t: "Escale sua operação", d: "Atenda mais clientes sem aumentar o tamanho do time." },
  ];
  return (
    <section id="beneficios" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">Benefícios</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Tudo o que sua operação precisa para crescer.</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((b, i) => (
            <Reveal key={b.t} delay={i * 60}>
              <div className="group h-full rounded-2xl border border-border bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-[0_20px_60px_-30px_var(--neon)]">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-base font-semibold">{b.t}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { n: "Marina Rocha", r: "Diretora de Performance", c: "Atlas Growth", q: "Reduzimos mais de 70% do tempo gasto na consolidação de relatórios.", i: "MR" },
    { n: "Felipe Mendes", r: "CEO", c: "ScaleHub", q: "A KR Insights virou o painel principal da nossa operação.", i: "FM" },
    { n: "Camila Duarte", r: "Head de Mídia", c: "Aurora Performance", q: "Hoje tomamos decisões muito mais rápidas e confiáveis.", i: "CD" },
  ];
  return (
    <section id="clientes" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">Prova social</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Times de performance que confiam na KR.</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <Reveal key={t.n} delay={i * 100}>
              <div className="glass-card flex h-full flex-col rounded-2xl p-6">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => <Icon.Star key={k} className="h-4 w-4"/>)}
                </div>
                <p className="mt-4 flex-1 text-base leading-relaxed">"{t.q}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-sm font-semibold text-primary">{t.i}</span>
                  <div>
                    <div className="text-sm font-semibold">{t.n}</div>
                    <div className="text-xs text-muted-foreground">{t.r} · {t.c}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { n: 500, suf: "+", l: "Equipes atendidas" },
    { n: 18, suf: "M+", l: "Em investimento monitorado" },
    { n: 120, suf: "k+", l: "Campanhas analisadas" },
    { n: 4, suf: "B+", l: "Impressões consolidadas" },
  ];
  return (
    <section className="relative py-20 md:py-28 border-y border-border bg-secondary/20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((s, i) => (
          <Reveal key={s.l} delay={i * 100}>
            <div className="text-center">
              <div className="font-display text-4xl font-bold sm:text-5xl md:text-6xl text-primary" style={{ textShadow: "0 0 30px color-mix(in oklab, var(--neon) 50%, transparent)" }}>
                <Counter to={s.n} suffix={s.suf}/>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Integrations() {
  const brands: Array<"meta" | "google" | "linkedin" | "x"> = ["meta","google","linkedin","x"];
  return (
    <section id="integracoes" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs uppercase tracking-wider text-primary">Integrações</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">Conecte suas plataformas em poucos minutos.</h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="relative grid grid-cols-5 items-center gap-4">
              {brands.slice(0,2).map((b) => (
                <div key={b} className="glass-card grid place-items-center rounded-2xl p-6 hover:border-primary/40 transition-colors">
                  <BrandMark name={b} className="h-12 w-12"/>
                </div>
              ))}
              <div className="relative grid place-items-center">
                <div className="grid h-24 w-24 place-items-center rounded-3xl bg-primary text-primary-foreground neon-glow">
                  <span className="font-display text-2xl font-bold">KR</span>
                </div>
              </div>
              {brands.slice(2).map((b) => (
                <div key={b} className="glass-card grid place-items-center rounded-2xl p-6 hover:border-primary/40 transition-colors">
                  <BrandMark name={b} className="h-12 w-12"/>
                </div>
              ))}
            </div>
            {/* connection lines */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 30" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ln" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="var(--neon)" stopOpacity="0"/>
                  <stop offset="0.5" stopColor="var(--neon)" stopOpacity="1"/>
                  <stop offset="1" stopColor="var(--neon)" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {[10, 30, 70, 90].map((x, i) => (
                <line key={i} x1={x} y1="15" x2="50" y2="15" stroke="url(#ln)" strokeWidth="0.4" style={{ filter: "drop-shadow(0 0 1px var(--neon))" }}/>
              ))}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-graphite p-8 md:p-16 text-center">
          <div className="absolute -top-24 left-1/2 h-64 w-[140%] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"/>
          <Reveal>
            <h2 className="relative font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Transforme dados dispersos em <span className="text-primary">decisões inteligentes.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="relative mx-auto mt-5 max-w-2xl text-muted-foreground">
              Descubra como a KR Insights ajuda equipes de marketing a ganhar velocidade, clareza e escala.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="mailto:contato@krinsights.com" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-10px_var(--neon)] transition-transform hover:scale-[1.03]">
                Solicitar demonstração <Icon.Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1"/>
              </a>
              <a href="#solucao" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                Conhecer a plataforma
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { t: "Produto", links: ["Plataforma","Recursos","Integrações","KR Score"] },
    { t: "Empresa", links: ["Clientes","Sobre","Carreiras","Contato"] },
    { t: "Recursos", links: ["Blog","Docs","Suporte","Status"] },
  ];
  return (
    <footer className="border-t border-border bg-graphite/60">
      <div className="mx-auto max-w-7xl px-6 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-bold">K</span>
            <span className="font-display text-lg font-bold">KR Insights</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Centro de inteligência para mídia paga. Unifique dados, acelere decisões e escale sua operação.
          </p>
          <a href="mailto:contato@krinsights.com" className="mt-4 inline-block text-sm text-primary hover:underline">contato@krinsights.com</a>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <div className="font-display text-sm font-semibold">{c.t}</div>
            <ul className="mt-4 space-y-2">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col-reverse sm:flex-row items-center justify-between gap-4 px-6 py-6">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} KR Insights. Todos os direitos reservados.</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <span className="opacity-30">·</span>
            <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            <span className="opacity-30">·</span>
            <a href="#" className="hover:text-foreground transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <LogosMarquee />
        <Problem />
        <Solution />
        <AISection />
        <Benefits />
        <Testimonials />
        <Stats />
        <Integrations />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
