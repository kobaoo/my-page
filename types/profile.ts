// Типы описывают "форму" данных. Если в data/profile.ts забыть поле
// или ошибиться в названии — TypeScript подсветит ошибку ещё в редакторе.

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string; // одно предложение о продукте
  points: string[]; // что конкретно делал
  stack: string[];
  link?: { label: string; href: string }; // `?` = поле необязательное
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  description?: string;
  link?: { label: string; href: string }; // например, ссылка на сертификат
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  badge?: string; // "Дипломный проект", "В разработке"
};

export type Stat = {
  value: number;
  decimals?: number; // 3.43 → 2 знака после запятой
  suffix?: string; // "+" → 6+; число анимируется, суффикс — нет
  label: string;
};

// Шаг "квеста" в секции "Чему хочу научиться"
export type QuestStep = {
  level: string; // "lvl 02"
  label: string; // "Ближайшая цель"
  title: string; // "Фуллстек на Next.js"
};

export type LearningGoal = {
  topic: string;
  why: string;
};

// Имена иконок из components/Icon.tsx. Union-тип: опечатку в имени TypeScript сразу подсветит
export type IconName = "dumbbell" | "fish" | "pingpong" | "chess" | "music" | "pin" | "globe";

export type Hobby = {
  icon: IconName;
  label: string;
};

export type Contact = {
  label: string; // "GitHub"
  value: string; // текст на кнопке: "github.com/kobaoo"
  href: string; // "https://..." или "mailto:..."
};

export type Fact = {
  icon: IconName;
  label: string;
  value: string;
};

export type Profile = {
  name: string;
  nickname: string;
  roles: string[]; // фразы для эффекта печатной машинки в Hero
  tagline: string;
  location: string;
  status: string;
  stack: string[];
  about: string[];
  facts: Fact[];
  stats: Stat[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  quest: QuestStep[];
  learning: LearningGoal[];
  hobbies: Hobby[];
  contacts: Contact[];
};
