export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "fullstack" | "webgl" | "frontend" | "systems" | "architecture";
  categoryLabel: string;
  tags: string[];
  year: string;
  summary: string;
  image: string;
  fallbackImage: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  features: string[];
  githubURL?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "0-001",
    slug: "empire-of-forex",
    title: "EMPIRE OF FOREX",
    subtitle: "Production Forex Trading & Investment SaaS Platform",
    category: "fullstack",
    categoryLabel: "Next.js / Express / Prisma / Postgres",
    tags: ["Next.js", "Express.js", "Prisma ORM", "PostgreSQL", "JWT (RBAC)", "Socket.io", "Tailwind CSS", "Zod"],
    year: "2025 - Present",
    summary: "An end-to-end production forex trading and investment SaaS platform featuring role-based access control, automated JWT refresh-token rotation, live signal management ('Signal Desk'), real-time messaging, multi-channel messaging integrations (WhatsApp, Meta Cloud API, Telegram), and GitHub Actions CI/CD.",
    image: "/images/project_lunar.jpg",
    fallbackImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh22OXHaxSe3dx1n5lkzo0FbOg9G-eILT-cSttr4jJulD05XrOlwda_n6OmpHr2h30ocUpnwCHd9M9-LB2lObPH8R4ZZJEFxvqnMG0OCwr2mcrq9GFLc9npniNHbVeZG0JR8GbLeUbo132vm7IMy5CyfDFvOm7ZZ73-68e9-0Xk3yRmSz_FcXtFBZxS9gL7xAv9FPk-SRBry7BOJJWnYZtZRctMVeI8ZzPNmcHtvESkAFaSBabGkys",
    challenge: "Building a secure, multi-tier financial investment and signal platform requiring granular role-based access control (SUPER_ADMIN, SIGNAL_ADMIN, CONTENT_ADMIN), real-time WebSockets, and zero-downtime deployment pipelines.",
    solution: "Architected a decoupled two-repo system (Next.js on Vercel + Express/Prisma on Render), implemented JWT refresh token rotation with Axios interceptors, integrated Socket.io + MongoDB for real-time chat, and automated ephemeral database migration CI/CD with GitHub Actions.",
    metrics: [
      { label: "Auth Modules", value: "16+ Modules" },
      { label: "Database ORM", value: "Prisma / Postgres" },
      { label: "RBAC Roles", value: "4 Scoped Tiers" }
    ],
    features: [
      "Signal Desk: Trading-signal CRUD engine with Prisma schemas, Zod validation, and RBAC-gated React admin UI",
      "JWT authentication with access/refresh token rotation, Zod-validated auth flows, and audit logging (AdminLog)",
      "Multi-platform messaging integration layer covering WhatsApp Business API, Facebook Messenger, Instagram DM, and Telegram Bot API",
      "Real-time chat powered by Socket.io and MongoDB with JWT-authenticated WebSocket middleware",
      "Magazine-style blog module built with Next.js App Router, ISR, and custom image uploader",
      "Automated CI/CD with GitHub Actions feeding Vercel & Render hooks with ephemeral Postgres migration gating"
    ]
  },
  {
    id: "0-002",
    slug: "python-forex-bot",
    title: "OANDA TRADING BOT & AI CHATBOT",
    subtitle: "Automated Backtesting, Paper & Live Trading System",
    category: "systems",
    categoryLabel: "Python / OANDA API / Quantitative",
    tags: ["Python", "OANDA API", "Algorithmic Trading", "Backtesting", "Pandas", "AI Chatbot"],
    year: "2026",
    summary: "Automated forex trading bot with backtesting, paper trading, and live execution modes integrated directly against the OANDA REST/v20 API, alongside a companion AI trend-analysis chatbot.",
    image: "/images/project_atlas.jpg",
    fallbackImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAz1Twd4c-fAfTjAZDQJZa9kv_EIEe9RWoJTrk0VaWP9N0ecSViZqw8QhIN4AKY_7ykk_sBApIvhukG9Y2rO5aBImgc8tYA88QZ7K8M5LMX4yLOfm7VDMGByJUM3bu68LJJasJjNViqECYBsC5dmQOG8gIKEZlQ8Qeno2vt_Rpr9OJOIwlBedqTH4BvoXOXr6VGaH-3PeoWHVcDoGO7nHRVP-eAuoTQqK0BKwTe9Od-vGLwWfANJxEF",
    challenge: "Executing quantitative forex strategies with low latency while managing risk parameters, slippage control, and providing real-time technical analysis feedback to traders.",
    solution: "Engineered a modular Python algorithmic trading engine with historical tick backtesting, live websocket event loops for order execution, and an LLM-powered trend analysis assistant.",
    metrics: [
      { label: "Execution Modes", value: "Backtest / Paper / Live" },
      { label: "API Integration", value: "OANDA REST v20" },
      { label: "Analysis Engine", value: "Real-Time AI Chatbot" }
    ],
    features: [
      "Automated signal generation, technical indicator computation, and trailing stop-loss management",
      "Backtesting framework supporting historical price tick processing and risk-adjusted metrics calculation",
      "Live OANDA broker API execution for currency pair positions and orderbook monitoring",
      "Companion trend-analysis AI chatbot providing natural-language market structure insights"
    ]
  },
  {
    id: "0-003",
    slug: "realtime-chat-app",
    title: "REALTIME CHAT APPLICATION",
    subtitle: "Authenticated WebSocket-Powered Messaging Platform",
    category: "fullstack",
    categoryLabel: "Next.js / WebSocket / MongoDB",
    tags: ["Next.js", "WebSocket", "MongoDB", "Node.js", "JWT Auth", "Real-Time"],
    year: "2026",
    summary: "Full-stack real-time chat application with JWT-authenticated users, supporting both one-on-one direct messages and group chat rooms, built with a Next.js frontend, WebSocket-driven backend, and MongoDB for persistent storage.",
    image: "/images/project_chat.jpg",
    fallbackImage: "https://res.cloudinary.com/xxx8fpey/image/upload/f_auto,q_auto/1907.i402.033.Isometric_background",
    githubURL: "https://github.com/basakjoy/appForchat",  
    challenge: "Delivering instant, reliable message delivery across both private DMs and multi-user group rooms, while securing access with token-based authentication and keeping conversation history persisted and synchronized across sessions.",
    solution: "Built a decoupled frontend/backend architecture — a Next.js client authenticating via JWT and communicating over persistent WebSocket connections to a Node.js backend, with MongoDB handling durable storage of users, DM threads, group rooms, and message history for instant reconnection and history retrieval.",
    metrics: [
      { label: "Architecture", value: "Frontend + Backend" },
      { label: "Messaging", value: "Real-Time WebSocket" },
      { label: "Auth", value: "JWT-Secured" }
    ],
    features: [
      "JWT-authenticated user sessions with secure route protection",
      "Real-time bidirectional messaging over persistent WebSocket connections",
      "Support for both one-on-one direct messages and group chat rooms",
      "Persistent conversation and message history stored in MongoDB",
      "Live message delivery without page refresh or polling"
    ]
  },
  {
    id: "0-004",
    slug: "forex-ib-landing",
    title: "FOREX IB MARKETING PLATFORM",
    subtitle: "High-Converting IB Marketing & Broker Comparison Platform",
    category: "architecture",
    categoryLabel: "WordPress / Elementor / SEO",
    tags: ["WordPress", "Elementor", "Polylang", "Contact Form 7", "SEO (92%)", "Jetpack"],
    year: "2026",
    summary: "High-converting introducing broker (IB) marketing landing page featuring an interactive broker comparison table, multi-language localization via Polylang, and optimized on-page SEO.",
    image: "/images/project_solace.jpg",
    fallbackImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfrvPCRhagA9uO7r3HjV1MIxjnyz71-d1GMMiksLZdd_Wmly7clJ3fbfwgg3dqDmnrNCfRToWeOOwvOzcS0D_46yjnvUgKUilBo2LKRU60Nz2_0fTNSscDYwzmRfkbcjk5My6SKmgW99Jio_Mw3UBifobxZa1hMU4rMww-uDpiIIjk0fTeWXeri5_pkuuIkseZPSW52p7Y5jhWaU3EHyyANDDMgKTZSJnCT8uFobzzLBK0m7FOrtXz",
    challenge: "Maximizing conversion rate and organic search ranking for a multi-regional forex broker marketing campaign.",
    solution: "Designed a high-speed responsive landing experience on WordPress with custom Elementor widgets, Polylang multi-language switcher, and optimized asset delivery achieving a 92% on-page SEO score.",
    metrics: [
      { label: "SEO Score", value: "92% On-Page" },
      { label: "Localization", value: "Multi-Language" },
      { label: "Client Results", value: "5+ Delivered" }
    ],
    features: [
      "Interactive broker comparison table highlighting spread rates, leverage, and regulatory licensing",
      "Multi-language support powered by Polylang for global investor targeting",
      "Custom lead-generation forms integrated with Contact Form 7 and CRM webhooks",
      "High-performance caching and image compression achieving 92% Google Lighthouse SEO score"
    ]
  }
];
