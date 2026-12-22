import Typewriter from "./Typewriter";

type HeroProps = {
  name: string;
  roles: string[];
  tagline: string;
  location: string;
  status: string;
  projectsLabel: string;
  contactLabel: string;
  scrollLabel: string;
};

// Размеры орбит (в rem) — кольца вокруг центра
const orbits = [26, 42, 60];

export default function Hero({
  name,
  roles,
  tagline,
  location,
  status,
  projectsLabel,
  contactLabel,
  scrollLabel,
}: HeroProps) {
  return (
    // Высота — весь экран минус меню (svh учитывает адресную строку на телефоне)
    <header
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* Фон: свечение + орбиты. hero-zoom — при прокрутке вниз они "приближаются" и тают */}
      <div aria-hidden className="hero-zoom pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-[46rem] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />

        {/* Вращающиеся орбиты с "планетой" на каждой */}
        {orbits.map((size, i) => (
          <div
            key={size}
            className="orbit absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--orbit)] light:border-[1.5px]"
            style={{
              width: `${size}rem`,
              height: `${size}rem`,
              animationDuration: `${70 + i * 35}s`,
              animationDirection: i % 2 ? "reverse" : "normal",
            }}
          >
            {/* Цвета орбит и планет — из переменных темы (--orbit, --planet в globals.css) */}
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 bg-[var(--planet)] shadow-[0_0_14px_var(--planet)]" />
          </div>
        ))}

        {/* Парящие "кристаллы" */}
        <span className="float absolute top-[22%] left-[12%] hidden size-3.5 rotate-45 bg-accent shadow-[0_0_16px_var(--accent)] md:block" />
        <span className="float absolute right-[14%] bottom-[26%] hidden size-3 rotate-45 bg-[var(--planet)] shadow-[0_0_16px_var(--planet)] [animation-delay:-3s] md:block" />
      </div>

      {/* hero-content — при прокрутке вниз уплывает вверх и тает (globals.css) */}
      <div className="hero-content flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {status}
        </div>

        {/* Unbounded широкий — поэтому размеры меньше, чем были у Inter */}
        <h1 className="text-gradient mt-8 text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
          {name}
        </h1>

        <p className="mt-6 h-8 font-mono text-lg text-accent-2 sm:text-2xl">
          <span className="text-muted">&gt; </span>
          <Typewriter words={roles} />
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{tagline}</p>
        <p className="mt-4 font-mono text-sm text-muted">📍 {location}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg border-2 border-accent-2 bg-accent-2 px-6 py-3 font-mono text-sm font-semibold text-on-accent shadow-[0_0_30px_-6px_var(--accent-2)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_-4px_var(--accent-2)]"
          >
            {projectsLabel}
          </a>
          <a
            href="#contacts"
            className="rounded-lg border-2 border-border bg-card px-6 py-3 font-mono text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent"
          >
            {contactLabel}
          </a>
        </div>
      </div>

      {/* Подсказка "листай вниз" */}
      <a
        href="#about"
        aria-label={scrollLabel}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.3em] text-muted uppercase transition-colors hover:text-foreground"
      >
        scroll
        <span className="mt-2 block animate-bounce text-accent-2">↓</span>
      </a>
    </header>
  );
}
