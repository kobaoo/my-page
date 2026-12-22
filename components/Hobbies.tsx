import type { Hobby } from "@/types/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Section from "./Section";

type HobbiesProps = {
  title: string;
  hobbies: Hobby[];
};

export default function Hobbies({ title, hobbies }: HobbiesProps) {
  return (
    <Section id="hobbies" index="06" kicker="offline" title={title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {hobbies.map((hobby, i) => (
          <li key={hobby.label}>
            <Reveal delay={i * 100} className="h-full">
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/50">
                {/* shrink-0 — плашка не сжимается, когда подпись в две строки */}
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-2 transition-colors group-hover:bg-accent/20">
                  <Icon name={hobby.icon} className="size-7" />
                </span>
                <span className="text-lg font-semibold">{hobby.label}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
