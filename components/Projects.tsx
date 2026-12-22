import type { Project } from "@/types/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import Tags from "./Tags";

type ProjectsProps = {
  title: string;
  codeLabel: string;
  projects: Project[];
};

export default function Projects({ title, codeLabel, projects }: ProjectsProps) {
  return (
    <Section id="projects" index="03" kicker="projects" title={title}>
      {/* 1 колонка на телефоне, 2 — от 768px (md) */}
      <ul className="grid gap-6 md:grid-cols-2">
        {/* .map() превращает массив данных в JSX. key — уникальный id для React */}
        {projects.map((project, i) => (
          // Если проектов нечётное число — последний растягиваем на всю ширину
          <li key={project.title} className="md:odd:last:col-span-2">
            {/* delay — карточки появляются "лесенкой" */}
            <Reveal delay={(i % 2) * 120} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_50px_-15px_var(--accent)] sm:p-8">
                {/* Свечение в углу, проявляется при наведении */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent/25 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono font-bold text-2xl text-muted/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* `a && <b/>` — показать бейдж, только если он есть */}
                  {project.badge && (
                    <span className="rounded-full border border-accent-2/40 px-3 py-1 font-mono text-xs text-accent-2">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>

                <div className="mt-6">
                  <Tags items={project.tech} />
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-medium transition-colors hover:text-accent-2"
                  >
                    {codeLabel}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
