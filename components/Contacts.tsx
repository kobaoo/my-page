import type { Contact } from "@/types/profile";
import Reveal from "./Reveal";
import Section from "./Section";

type ContactsProps = {
  contacts: Contact[];
};

export default function Contacts({ contacts }: ContactsProps) {
  return (
    <Section id="contacts" index="07" kicker="contacts" title="Контакты">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.16),transparent_65%)]"
          />

          <p className="text-gradient max-w-3xl font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl">
            Давайте сделаем что-то полезное вместе
          </p>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Открыт к стажировке и интересным задачам. Быстрее всего отвечаю в Telegram.
          </p>

          <ul className="relative mt-10 grid gap-4 md:grid-cols-3">
            {contacts.map((contact) => {
              // Внешние ссылки открываем в новой вкладке, mailto: — нет
              const external = contact.href.startsWith("http");
              return (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-background/60 px-5 py-4 transition hover:-translate-y-0.5 hover:border-accent-2"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-xs tracking-wider text-muted uppercase">
                        {contact.label}
                      </span>
                      {/* truncate — длинный email не сломает вёрстку на узком экране */}
                      <span className="block truncate font-medium">{contact.value}</span>
                    </span>
                    <span className="text-muted transition group-hover:translate-x-1 group-hover:text-accent-2">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
