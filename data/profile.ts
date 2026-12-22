import type { Lang, Profile } from "@/types/profile";

// Все тексты сайта живут здесь. Компоненты только показывают эти данные.

const ru: Profile = {
  ui: {
    metaTitle: "Koblandy Seipolla — Go-разработчик",
    metaDescription:
      "Backend-разработчик на Go: микросервисы, gRPC, PostgreSQL, Redis. Опыт, проекты, образование и контакты.",
    nav: {
      about: "Обо мне",
      experience: "Опыт",
      projects: "Проекты",
      education: "Образование",
      learning: "Учусь",
      contacts: "Контакты",
      toTop: "Наверх",
    },
    themeLabel: "Переключить светлую/тёмную тему",
    themeTitle: "Сменить тему",
    langLabel: "Switch to English",
    heroProjects: "Смотреть проекты",
    heroContact: "Связаться",
    heroScrollLabel: "К разделу Обо мне",
    sections: {
      about: "Обо мне",
      experience: "Опыт работы",
      projects: "Проекты",
      education: "Образование",
      learning: "Чему хочу научиться",
      hobbies: "Вне кода",
      contacts: "Контакты",
    },
    codeOnGithub: "Код на GitHub",
    contactsHeading: "Давайте сделаем что-то полезное вместе",
    contactsText: "Открыт к стажировке и интересным задачам. Быстрее всего отвечаю в Telegram.",
    footerMade: "Сделано на Next.js",
    footerCity: "Астана",
  },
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

const en: Profile = {
  ui: {
    metaTitle: "Koblandy Seipolla — Go Developer",
    metaDescription:
      "Backend developer in Go: microservices, gRPC, PostgreSQL, Redis. Experience, projects, education and contacts.",
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      learning: "Learning",
      contacts: "Contacts",
      toTop: "Back to top",
    },
    themeLabel: "Toggle light/dark theme",
    themeTitle: "Change theme",
    langLabel: "Переключить на русский",
    heroProjects: "View projects",
    heroContact: "Get in touch",
    heroScrollLabel: "Go to the About section",
    sections: {
      about: "About me",
      experience: "Work experience",
      projects: "Projects",
      education: "Education",
      learning: "What I want to learn",
      hobbies: "Beyond code",
      contacts: "Contacts",
    },
    codeOnGithub: "Code on GitHub",
    contactsHeading: "Let's build something useful together",
    contactsText: "Open to an internship and interesting tasks. Telegram is the fastest way to reach me.",
    footerMade: "Built with Next.js",
    footerCity: "Astana",
  },
  name: "Koblandy Seipolla",
  nickname: "kobaoo",
  roles: ["Go developer", "backend and microservices", "future AI Product Engineer"],
  tagline:
    "I design and build Go backends: REST and gRPC APIs, microservices, queues and concurrent code. Studying for a master's degree at Astana IT University.",
  location: "Astana, Kazakhstan",
  status: "Open to an internship",

  stack: ru.stack,

  about: [
    "Go developer with commercial experience in microservice architecture. I build REST and gRPC APIs, work with PostgreSQL, Redis and message brokers, and use Go's concurrency patterns. I also have hands-on experience with Python and ML.",
    "I graduated from Astana IT University (bachelor's) and Alem School. Now I'm doing a master's at AITU on an evening schedule, which lets me combine study with a full-time job.",
    "I pick up new things fast: right now I'm levelling up Next.js and pair-programming with AI tools like Claude Code. I want to build real products that people use.",
  ],

  facts: [
    { icon: "pin", label: "City", value: "Astana" },
    { icon: "globe", label: "Languages", value: "Kazakh, Russian, English B2" },
  ],

  stats: [
    { value: 6, label: "months of commercial experience" },
    { value: 2, label: "companies" },
    { value: 6, suffix: "+", label: "portfolio projects" },
    { value: 3.43, decimals: 2, label: "bachelor's GPA" },
  ],

  experience: [
    {
      company: "AndersenLab",
      role: "Backend Go (lab program)",
      period: "July — September 2026",
      summary: "Mi-Bank — a training banking system built on microservices.",
      points: [
        "Built Go microservices; service-to-service communication via gRPC and protobuf.",
        "Implemented user stories: APIs, PostgreSQL queries, Goose migrations, Redis integration, unit and integration tests.",
        "Worked in a Scrum team with two-week sprints: Jira tasks, dailies, reviews and retros.",
      ],
      stack: ["Go", "PostgreSQL", "Redis", "gRPC", "AWS Cognito"],
    },
    {
      company: "PetroSkills Pro LLP",
      role: "Backend Go",
      period: "March — May 2026",
      summary: "A startup platform for tracking employee training in a company.",
      points: ["Implemented API endpoints and user scenarios.", "Wrote database migrations."],
      stack: ["Go (Encore)", "Next.js", "Keycloak", "PostgreSQL"],
      link: { label: "sanalms.kz", href: "https://sanalms.kz/" },
    },
  ],

  projects: [
    {
      title: "Sana Platform",
      badge: "In production",
      description:
        "Backend of an LMS platform for employee training control (sanalms.kz, Next.js frontend). Services on Encore.go, auth via Keycloak (JWT / OIDC) with admin, HR and employee roles. DB schemas in Ent with code generation, Atlas migrations, a cron job that emails about expiring certificates, integration tests and Kubernetes deploys via GitLab CI.",
      tech: ru.projects[0].tech,
      link: "https://github.com/kobaoo/sana-platform",
    },
    {
      title: "MarketFlow",
      description:
        "A real-time cryptocurrency price processing system. Go concurrency patterns, Redis caching and clean hexagonal architecture for scalability and reliability.",
      tech: ru.projects[1].tech,
      link: "https://github.com/kobaoo/marketflow",
    },
    {
      title: "1337b04rd",
      description:
        "An anonymous imageboard: posts, comments and image uploads to S3 storage. REST API, sessions, Rick and Morty API integration and auto-deletion of inactive posts.",
      tech: ru.projects[2].tech,
      link: "https://github.com/kobaoo/1337b04rd",
    },
    {
      title: "IIoT Monitoring Platform",
      badge: "Graduation project",
      description:
        "A microservice platform for monitoring industrial equipment and detecting anomalies with ML: fast analysis with Random Forest, deep analysis with XGBoost, prediction explanations via SHAP.",
      tech: ru.projects[3].tech,
      link: "https://github.com/Zhanel77/iiot_monitoring_platform",
    },
    {
      title: "Ride-Hail",
      description:
        "Backend of an Uber-style taxi service: matches drivers, handles rides and updates statuses in real time. Services talk via RabbitMQ, clients via WebSocket.",
      tech: ru.projects[4].tech,
      link: "https://github.com/kobaoo/ride-hail",
    },
  ],

  education: [
    {
      institution: "Astana IT University",
      degree: "Master's, Computer Science and Engineering",
      period: "2026 — present",
      description: "Evening format — I combine study with work.",
    },
    {
      institution: "Astana IT University",
      degree: "Bachelor's, Computer Science",
      period: "2023 — 2026",
      description: "GPA 3.43",
    },
    {
      institution: "Alem School",
      degree: "Backend development in Go",
      period: "2024 — 2025",
      link: {
        label: "View certificate",
        href: ru.education[2].link!.href,
      },
    },
  ],

  quest: [
    { level: "lvl 01", label: "Now", title: "Backend in Go" },
    { level: "lvl 02", label: "Next goal", title: "Full-stack with Next.js" },
    { level: "lvl ∞", label: "Long-term goal", title: "AI Product Engineer" },
  ],

  learning: [
    {
      topic: "Next.js and React",
      why: "Server Components, App Router and fast product interfaces.",
    },
    {
      topic: "AI-assisted development",
      why: "Work with Claude Code as a partner: set tasks, review the result, keep understanding the code.",
    },
    {
      topic: "Machine Learning",
      why: "Go deeper into ML: from classic models to neural networks — understand how they learn, not just call ready-made ones.",
    },
    {
      topic: "LLMs and AI agents",
      why: "RAG, tool use, evaluating answer quality — building AI into products so that people can trust it.",
    },
    {
      topic: "Firebase, Stripe, Trigger.dev",
      why: "Auth, payments and background jobs — what real products are made of.",
    },
    {
      topic: "Product thinking",
      why: "Understand why a feature matters to the user, not just how to write it.",
    },
  ],

  hobbies: [
    { icon: "dumbbell", label: "Sports" },
    { icon: "fish", label: "Fishing" },
    { icon: "pingpong", label: "Table tennis" },
    { icon: "chess", label: "Chess" },
    { icon: "music", label: "Guitar and singing" },
  ],

  contacts: ru.contacts,
};

// Все языки в одном объекте: profiles["en"] или profiles["ru"]
export const profiles: Record<Lang, Profile> = { en, ru };
