"use client";

import { useRouter } from "next/navigation";
import type { Lang } from "@/types/profile";

type LangToggleProps = {
  lang: Lang; // текущий язык
  label: string; // aria-label
};

// Кнопка "EN / RU": пишет выбор в cookie и просит Next.js заново отрендерить
// серверные компоненты — они прочитают новую cookie и вернут страницу на другом языке.
export default function LangToggle({ lang, label }: LangToggleProps) {
  const router = useRouter();
  const next: Lang = lang === "en" ? "ru" : "en";

  function toggle() {
    // max-age — год; path=/ — cookie видна на всех страницах сайта
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh(); // перезапрашивает серверные компоненты без перезагрузки страницы
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid h-9 shrink-0 place-items-center rounded-lg border border-border bg-card px-2.5 font-mono text-xs font-semibold text-muted uppercase transition hover:border-accent hover:text-foreground"
    >
      {next}
    </button>
  );
}
