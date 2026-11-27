import type { IconName } from "@/types/profile";

// Свои SVG-иконки вместо эмодзи: эмодзи выглядят по-разному на Windows, macOS и Android,
// а SVG везде одинаковый и красится цветом текста (stroke="currentColor").
// Каждая иконка — набор линий в сетке 24×24. У каждой свой CSS-класс анимации
// (icon-lift, icon-swim, ...) — сами анимации описаны в globals.css.

// Record<IconName, ...> — TypeScript потребует нарисовать иконку для КАЖДОГО имени из IconName
const icons: Record<IconName, { anim: string; body: React.ReactNode }> = {
  // Гантель: гриф + блины. Анимация — "поднимает" вверх
  dumbbell: {
    anim: "icon-lift",
    body: <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />,
  },
  // Рыба: тело, хвост и глаз. Анимация — виляет, как в воде
  fish: {
    anim: "icon-swim",
    body: (
      <>
        <path d="M3 12c3-5 10-5 14 0-4 5-11 5-14 0Z" />
        <path d="M17 12l4-3v6Z" />
        <circle cx="7.5" cy="11" r="0.8" fill="currentColor" />
      </>
    ),
  },
  // Ракетка и мячик. Анимируется только мячик (класс icon-ball внутри)
  pingpong: {
    anim: "icon-pingpong",
    body: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m14.2 14.2 4.3 4.3" />
        <circle className="icon-ball" cx="19" cy="5.5" r="1.8" />
      </>
    ),
  },
  // Пешка. Анимация — "ход": подпрыгивает и встаёт обратно
  chess: {
    anim: "icon-hop",
    body: (
      <>
        <circle cx="12" cy="6.5" r="2.5" />
        <path d="M9.5 10.5h5M10.5 10.5 9.5 17M13.5 10.5l1 6.5M7 20.5h10l-1-3.5H8Z" />
      </>
    ),
  },
  // Ноты. Анимация — покачивается в такт
  music: {
    anim: "icon-sway",
    body: (
      <>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </>
    ),
  },
  // Метка на карте. Анимация — "падает" и отскакивает
  pin: {
    anim: "icon-drop",
    body: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  // Глобус. Анимация — поворачивается
  globe: {
    anim: "icon-spin",
    body: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
  },
};

type IconProps = {
  name: IconName;
  className?: string;
};

export default function Icon({ name, className = "" }: IconProps) {
  const { anim, body } = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden // иконка декоративная: смысл передаёт подпись рядом
      className={`icon ${anim} ${className}`}
    >
      {body}
    </svg>
  );
}
