import { container } from "@/lib/layout";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "Обо мне" },
  { href: "#experience", label: "Опыт" },
  { href: "#projects", label: "Проекты" },
  { href: "#education", label: "Образование" },
  { href: "#learning", label: "Учусь" },
  { href: "#contacts", label: "Контакты" },
];

type NavProps = {
  nickname: string;
};

// Липкое меню без JavaScript: обычные якорные ссылки.
// На телефоне список прокручивается по горизонтали.
export default function Nav({ nickname }: NavProps) {
  return (
    <nav className="sticky top-0 z-20 border-b border-border bg-background">
      {/* Без backdrop-blur: размытие поверх анимированного фона нагружает видеокарту */}
      <div className={`${container} flex h-16 items-center gap-6`}>
        <a href="#top" className="shrink-0 font-pixel text-xl" aria-label="Наверх">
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
        <ThemeToggle />
      </div>
      {/* Полоса прогресса прокрутки (CSS в globals.css) */}
      <div className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-accent to-accent-2" />
    </nav>
  );
}
