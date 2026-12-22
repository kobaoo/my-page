import { container } from "@/lib/layout";
import type { Lang, Ui } from "@/types/profile";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";

type NavProps = {
  nickname: string;
  ui: Ui;
  lang: Lang;
};

// Липкое меню без JavaScript: обычные якорные ссылки.
// На телефоне список прокручивается по горизонтали.
export default function Nav({ nickname, ui, lang }: NavProps) {
  // Подписи ссылок берём из текстов выбранного языка
  const links = [
    { href: "#about", label: ui.nav.about },
    { href: "#experience", label: ui.nav.experience },
    { href: "#projects", label: ui.nav.projects },
    { href: "#education", label: ui.nav.education },
    { href: "#learning", label: ui.nav.learning },
    { href: "#contacts", label: ui.nav.contacts },
  ];

  return (
    <nav className="sticky top-0 z-20 border-b border-border bg-background">
      {/* Без backdrop-blur: размытие поверх анимированного фона нагружает видеокарту */}
      <div className={`${container} flex h-16 items-center gap-6`}>
        <a href="#top" className="shrink-0 font-pixel text-xl" aria-label={ui.nav.toTop}>
          {nickname}
          <span className="blink text-accent-2">_</span>
        </a>
        <ul className="ml-auto flex min-w-0 gap-1 overflow-x-auto text-sm text-muted [scrollbar-width:none]">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="rounded-md px-3 py-1.5 transition-colors hover:bg-accent/10 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <LangToggle lang={lang} label={ui.langLabel} />
        <ThemeToggle label={ui.themeLabel} title={ui.themeTitle} />
      </div>
      {/* Полоса прогресса прокрутки (CSS в globals.css) */}
      <div className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-accent to-accent-2" />
    </nav>
  );
}
