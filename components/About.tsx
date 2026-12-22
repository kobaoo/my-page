import type { Fact, Stat } from "@/types/profile";
import Counter from "./Counter";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";

type AboutProps = {
  title: string;
  paragraphs: string[];
  facts: Fact[];
  stats: Stat[];
};

export default function About({ title, paragraphs, facts, stats }: AboutProps) {
  return (
    <Section id="about" index="01" kicker="about" title={title}>
      {/* На широком экране — две колонки: текст слева, цифры справа */}
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed sm:text-xl">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          {/* dl/dt/dd — семантичный HTML для пар "название — значение" */}
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((fact) => (
              <div key={fact.label} className="group flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-2">
                  <Icon name={fact.icon} className="size-5" />
                </span>
                <div>
                  <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-medium">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 self-start">
          {stats.map((stat, i) => (
            <li key={stat.label}>
              <Reveal delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <div className="font-mono font-bold text-4xl text-accent-2 sm:text-5xl">
                    <Counter value={stat.value} decimals={stat.decimals} />
                    {stat.suffix}
                  </div>
                  <div className="mt-2 text-sm text-muted">{stat.label}</div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
