import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Pixelify_Sans, Unbounded } from "next/font/google";
import Starfield from "@/components/Starfield";
import InlineScript from "@/components/InlineScript";
import "./globals.css";

// next/font скачивает шрифты при сборке и раздаёт их с нашего домена.
// cyrillic-ext нужен для казахских букв (Қ, Ә, Ү ...).
// Основной текст: современный геометрический гротеск
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

// Заголовки: широкий "космический" шрифт
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

const mono = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin", "cyrillic"],
});

// Пиксельный шрифт — только для латинских акцентов (логотип, номера секций)
const pixel = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Koblandy Seipolla — Go-разработчик",
  description:
    "Backend-разработчик на Go: микросервисы, gRPC, PostgreSQL, Redis. Опыт, проекты, образование и контакты.",
};

// Выполняется в <head> ДО отрисовки страницы: сразу ставит нужную тему.
// Без этого страница сначала мелькнула бы тёмной, а потом стала светлой.
// Порядок: сохранённый выбор → настройка системы → тёмная по умолчанию.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: data-theme ставит скрипт выше, а не React —
    // говорим React не ругаться, что атрибут не совпадает с серверным HTML
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${manrope.variable} ${unbounded.variable} ${mono.variable} ${pixel.variable} antialiased`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-svh">
        {/* Без JavaScript анимация появления не сработает — тогда просто показываем всё */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Starfield />
        {children}
      </body>
    </html>
  );
}
