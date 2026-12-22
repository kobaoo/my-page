import type { Education as EducationItem } from "@/types/profile";
import Reveal from "./Reveal";
import Section from "./Section";
// `as EducationItem` — переименование при импорте: имя `Education` занято компонентом.

type EducationProps = {
  title: string;
  items: EducationItem[];
};

export default function Education({ title, items }: EducationProps) {
  return (
    <Section id="education" index="04" kicker="education" title={title}>
      <ol className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.degree}>
            <Reveal delay={i * 120} className="h-full">
              <div className="relative h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                {/* Светящаяся полоска сверху карточки */}
                <span className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-accent-2/70 to-transparent" />
                <p className="font-mono text-sm text-accent-2">{item.period}</p>
                <h3 className="mt-3 text-xl font-bold">{item.institution}</h3>
                <p className="mt-1">{item.degree}</p>
                {item.description && <p className="mt-3 text-muted">{item.description}</p>}
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-mono text-sm underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {item.link.label} ↗
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
