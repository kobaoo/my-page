"use client";

// Кнопка светлой/тёмной темы.
// Тема хранится в атрибуте <html data-theme="light|dark"> и в localStorage.
// Какую иконку показать, решает CSS (классы light:/dark:), а не useState —
// поэтому нет расхождения между HTML с сервера и браузером (hydration mismatch).

import { useLayoutEffect } from "react";

// Тема, которую нужно показать: сохранённый выбор → настройка системы
function getPreferredTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

type ThemeToggleProps = {
  label: string;
  title: string;
};

export default function ThemeToggle({ label, title }: ThemeToggleProps) {
  // В dev-режиме React (Strict Mode) пересоздаёт <html> и стирает data-theme,
  // который поставил скрипт из layout.tsx. Возвращаем его до отрисовки.
  // В продакшене это ничего не меняет — атрибут уже стоит.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = getPreferredTheme();
  }, []);

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";

    const apply = () => {
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // View Transitions API есть не во всех браузерах — тогда просто меняем тему
    if (!("startViewTransition" in document) || reduceMotion) {
      apply();
      return;
    }

    // Центр кнопки — отсюда пойдёт круг новой темы
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Радиус до самого дальнего угла экрана — чтобы круг закрыл всё
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    // Браузер делает "снимок" старой страницы, применяет apply(), и мы анимируем новый снимок
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={title}
      className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card text-muted transition hover:border-accent hover:text-foreground"
    >
      {/* Луна — в светлой теме (переключит на тёмную) */}
      <svg viewBox="0 0 24 24" className="hidden size-4 light:block" fill="currentColor" aria-hidden>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      {/* Солнце — в тёмной теме (переключит на светлую) */}
      <svg viewBox="0 0 24 24" className="size-4 light:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
