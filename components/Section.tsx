import { container } from "@/lib/layout";
import Reveal from "./Reveal";

type SectionProps = {
  id: string; // для якорных ссылок: <a href="#projects">
  index: string; // "01" — номер секции
  kicker: string; // маленькая подпись над заголовком
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, index, kicker, title, children }: SectionProps) {
  return (
    // scroll-mt-20 — чтобы липкое меню не перекрывало заголовок при переходе по якорю
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <div className={container}>
        {/* pl-* — отступ слева: там проходит линия таймлайна (Timeline.tsx) */}
        <div className="relative pl-8 sm:pl-14">
          {/* Точка на таймлайне. Timeline.tsx ставит data-active="true",
              когда секция поднялась чуть выше середины экрана — точка загорается */}
          <span
            data-timeline-node
            aria-hidden
            className="absolute top-0 left-0 size-4 -translate-x-1/2 rounded-full border-2 border-accent/50 bg-background transition duration-500 data-[active=true]:scale-125 data-[active=true]:border-accent-2 data-[active=true]:bg-accent-2 data-[active=true]:shadow-[0_0_0_5px_color-mix(in_oklab,var(--accent-2)_25%,transparent),0_0_22px_var(--accent-2)]"
          />

          <Reveal className="mb-12 sm:mb-16">
            <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
              <span className="font-mono text-base font-bold tracking-normal text-accent-2">{index}</span>
              <span className="h-px w-10 bg-accent/40" />
              {kicker}
            </div>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
          </Reveal>
          {children}
        </div>
      </div>
    </section>
  );
}
