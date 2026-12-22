import type { Experience as ExperienceItem } from "@/types/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import Tags from "./Tags";

type ExperienceProps = {
  title: string;
  items: ExperienceItem[];
};

export default function Experience({ title, items }: ExperienceProps) {
  return (
    <Section id="experience" index="02" kicker="experience" title={title}>
      <ol className="space-y-6">
        {items.map((job) => (
          <li key={job.company}>
            <Reveal>
              {/* На десктопе: слева период и компания, справа детали */}
              <article className="grid gap-6 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/40 sm:p-8 lg:grid-cols-[260px_1fr] lg:gap-12">
                <div>
                  <p className="font-mono text-sm text-accent-2">{job.period}</p>
                  <h3 className="mt-2 text-2xl font-bold">{job.company}</h3>
                  <p className="mt-1 text-muted">{job.role}</p>
                  {job.link && (
                    <a
                      href={job.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block font-mono text-sm underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                    >
                      {job.link.label} ↗
                    </a>
                  )}
                </div>

                <div>
                  <p className="text-lg">{job.summary}</p>
                  <ul className="mt-4 space-y-2 text-muted">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-accent-2" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Tags items={job.stack} />
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
