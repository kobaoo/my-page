import { Fragment } from "react";
import type { LearningGoal, QuestStep } from "@/types/profile";
import Reveal from "./Reveal";
import Section from "./Section";

type LearningProps = {
  title: string;
  quest: QuestStep[];
  goals: LearningGoal[];
};

export default function Learning({ title, quest, goals }: LearningProps) {
  return (
    <Section id="learning" index="05" kicker="learning" title={title}>
      {/* "Квест": где я сейчас → ближайшая цель → долгосрочная.
          На телефоне шаги идут столбиком, на десктопе — в ряд со стрелками */}
      <Reveal className="mb-10">
        <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {quest.map((step, i) => {
            const isLast = i === quest.length - 1;
            return (
              // Fragment — "невидимая обёртка": даёт вернуть шаг + стрелку без лишнего div
              <Fragment key={step.level}>
                <li
                  className={`flex-1 rounded-2xl border p-5 ${
                    isLast
                      ? "border-accent-2/60 bg-accent-2/10 shadow-[0_0_30px_-10px_var(--accent-2)]"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono font-bold text-lg text-accent">{step.level}</span>
                    <span className="font-mono text-xs tracking-wider text-muted uppercase">
                      {step.label}
                    </span>
                  </div>
                  <p className={`mt-2 font-display text-lg font-bold ${isLast ? "text-accent-2" : ""}`}>
                    {step.title}
                  </p>
                </li>
                {!isLast && (
                  <li aria-hidden className="text-center font-mono text-xl text-accent-2">
                    <span className="hidden md:inline">→</span>
                    <span className="md:hidden">↓</span>
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>
      </Reveal>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* map отдаёт вторым аргументом индекс — используем для номера и задержки */}
        {goals.map((goal, i) => (
          <li key={goal.topic}>
            <Reveal delay={i * 100} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent-2/50">
                <span className="font-mono font-bold text-lg text-accent">
                  skill {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold">{goal.topic}</h3>
                <p className="mt-2 leading-relaxed text-muted">{goal.why}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
