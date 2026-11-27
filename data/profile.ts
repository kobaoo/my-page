import type { Profile } from "@/types/profile";

// Все тексты сайта живут здесь. Компоненты только показывают эти данные.

export const profile: Profile = {
  name: "Koblandy Seipolla",
  nickname: "kobaoo",
  roles: [
    "Go-разработчик",
    "бэкенд и микросервисы",
    "будущий AI Product Engineer",
  ],
  tagline:
    "Проектирую и пишу бэкенд на Go: REST и gRPC API, микросервисы, очереди и конкурентный код. Учусь в магистратуре Astana IT University.",
  location: "Астана, Казахстан",
  status: "Открыт к стажировке",

  stack: [
    "Go",
    "gRPC",
    "protobuf",
    "PostgreSQL",
    "Redis",
    "RabbitMQ",
    "Docker",
    "REST",
    "OpenAPI",
    "Encore",
    "Goose",
    "Python",
    "Next.js",
    "TypeScript",
    "Linux",
    "Grafana",
    "Prometheus",
    "AWS",
    "Keycloak",
    "Git",
    "Claude Code",
  ],

  about: [
    "Go-разработчик с коммерческим опытом в микросервисной архитектуре. Пишу REST и gRPC API, работаю с PostgreSQL, Redis и брокерами сообщений, применяю конкурентные паттерны Go. Есть практический опыт с Python и ML.",
    "Окончил бакалавриат Astana IT University и Alem School. Сейчас учусь в магистратуре AITU по вечернему графику — это позволяет совмещать учёбу с полноценной работой.",
    "Быстро осваиваю новое: сейчас прокачиваю Next.js и разработку в паре с AI-инструментами вроде Claude Code. Хочу делать реальные продукты, которыми пользуются люди.",
  ],

  facts: [
    { icon: "pin", label: "Город", value: "Астана" },
    { icon: "globe", label: "Языки", value: "Казахский, русский, английский B2" },
  ],

  stats: [
    { value: 6, label: "месяцев коммерческого опыта" },
    { value: 2, label: "компании" },
    { value: 6, suffix: "+", label: "проектов в портфолио" },
    { value: 3.43, decimals: 2, label: "GPA бакалавриата" },
  ],

  experience: [
    {
      company: "AndersenLab",
      role: "Backend Go (лаборатория)",
      period: "Июль — сентябрь 2026",
      summary:
        "Mi-Bank — учебная банковская система на микросервисной архитектуре.",
      points: [
        "Разрабатывал микросервисы на Go, межсервисное взаимодействие — gRPC и protobuf.",
        "Реализовывал user stories: API, запросы к PostgreSQL, миграции на Goose, интеграция с Redis, unit- и интеграционные тесты.",
        "Работал в Scrum-команде с двухнедельными спринтами: задачи в Jira, дейли, ревью и ретро.",
      ],
      stack: ["Go", "PostgreSQL", "Redis", "gRPC", "AWS Cognito"],
    },
    {
      company: "ТОО PetroSkills Pro",
      role: "Backend Go",
      period: "Март — май 2026",
      summary: "Стартап-платформа для контроля обучения сотрудников компании.",
      points: [
        "Реализовывал API-эндпоинты и пользовательские сценарии.",
        "Писал миграции базы данных.",
      ],
      stack: ["Go (Encore)", "Next.js", "Keycloak", "PostgreSQL"],
      link: { label: "sanalms.kz", href: "https://sanalms.kz/" },
    },
  ],

  projects: [
    {
      title: "Sana Platform",
      badge: "В продакшене",
      description:
        "Бэкенд LMS-платформы для контроля обучения сотрудников (sanalms.kz, фронтенд — на Next.js). Сервисы на Encore.go, авторизация через Keycloak (JWT / OIDC) с ролями admin, HR и employee. Схемы БД на Ent с кодогенерацией, миграции через Atlas, cron-рассылка писем об истекающих сертификатах, интеграционные тесты и деплой в Kubernetes через GitLab CI.",
      tech: [
        "Go",
        "Encore",
        "PostgreSQL",
        "Keycloak",
        "Ent",
        "Atlas",
        "Kubernetes",
        "GitLab CI",
      ],
      link: "https://github.com/kobaoo/sana-platform",
    },
    {
      title: "MarketFlow",
      description:
        "Система обработки цен криптовалют в реальном времени. Конкурентные паттерны Go, кэширование в Redis и чистая гексагональная архитектура для масштабируемости и надёжности.",
      tech: ["Go", "PostgreSQL", "Redis", "Docker", "Concurrency"],
      link: "https://github.com/kobaoo/marketflow",
    },
    {
      title: "1337b04rd",
      description:
        "Анонимная имиджборда: посты, комментарии и загрузка изображений в S3-хранилище. REST API, сессии, интеграция с Rick and Morty API и автоудаление неактивных публикаций.",
      tech: ["Go", "PostgreSQL", "MinIO (S3)", "Docker", "Hexagonal"],
      link: "https://github.com/kobaoo/1337b04rd",
    },
    {
      title: "IIoT Monitoring Platform",
      badge: "Дипломный проект",
      description:
        "Микросервисная платформа для мониторинга промышленного оборудования и поиска аномалий с помощью ML: быстрый анализ на Random Forest, углублённый на XGBoost, объяснение предсказаний через SHAP.",
      tech: ["Python", "Next.js", "InfluxDB", "MQTT", "Grafana", "XGBoost"],
      link: "https://github.com/Zhanel77/iiot_monitoring_platform",
    },
    {
      title: "Ride-Hail",
      description:
        "Бэкенд сервиса такси в духе Uber: подбирает водителей, обрабатывает поездки и обновляет статусы в реальном времени. Сервисы общаются через RabbitMQ, клиенты — через WebSocket.",
      tech: ["Go", "PostgreSQL", "RabbitMQ", "WebSocket", "JWT"],
      link: "https://github.com/kobaoo/ride-hail",
    },
  ],

  education: [
    {
      institution: "Astana IT University",
      degree: "Магистратура, Computer Science and Engineering",
      period: "2026 — н. в.",
      description: "Вечерний формат — совмещаю учёбу с работой.",
    },
    {
      institution: "Astana IT University",
      degree: "Бакалавриат, Computer Science",
      period: "2023 — 2026",
      description: "GPA 3.43",
    },
    {
      institution: "Alem School",
      degree: "Backend-разработка на Go",
      period: "2024 — 2025",
      link: {
        label: "Посмотреть сертификат",
        href: "https://drive.google.com/file/d/1eNzqCIOQgl0AaRWtzfshpJNjkt6h6QR7/view?usp=sharing",
      },
    },
  ],

  // Цели — "квест": откуда иду → ближайшая цель → долгосрочная
  quest: [
    { level: "lvl 01", label: "Сейчас", title: "Backend на Go" },
    { level: "lvl 02", label: "Ближайшая цель", title: "Фуллстек на Next.js" },
    {
      level: "lvl ∞",
      label: "Долгосрочная цель",
      title: "AI Product Engineer",
    },
  ],

  learning: [
    {
      topic: "Next.js и React",
      why: "Server Components, App Router и быстрые продуктовые интерфейсы.",
    },
    {
      topic: "AI-разработка",
      why: "Работать с Claude Code как с напарником: ставить задачи, ревьюить результат, не терять понимание кода.",
    },
    {
      topic: "Machine Learning",
      why: "Углубиться в ML: от классических моделей до нейросетей — понимать, как они учатся, а не только вызывать готовые.",
    },
    {
      topic: "LLM и AI-агенты",
      why: "RAG, tool use, оценка качества ответов — встраивать ИИ в продукты так, чтобы им можно было доверять.",
    },
    {
      topic: "Firebase, Stripe, Trigger.dev",
      why: "Авторизация, платежи и фоновые задачи — то, из чего состоят реальные продукты.",
    },
    {
      topic: "Продуктовое мышление",
      why: "Понимать, зачем фича нужна пользователю, а не только как её написать.",
    },
  ],

  hobbies: [
    { icon: "dumbbell", label: "Спорт" },
    { icon: "fish", label: "Рыбалка" },
    { icon: "pingpong", label: "Настольный теннис" },
    { icon: "chess", label: "Шахматы" },
    { icon: "music", label: "Гитара и пение" },
  ],

  contacts: [
    { label: "Telegram", value: "@kobao_o", href: "https://t.me/kobao_o" },
    {
      label: "GitHub",
      value: "github.com/kobaoo",
      href: "https://github.com/kobaoo",
    },
    {
      label: "Email",
      value: "koblandikz@gmail.com",
      href: "mailto:koblandikz@gmail.com",
    },
  ],
};
