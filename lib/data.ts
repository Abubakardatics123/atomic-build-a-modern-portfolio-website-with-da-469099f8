export const siteConfig = {
  name: "Alex Morgan",
  title: "Full-Stack Developer & UI Engineer",
  description:
    "I build beautiful, performant web applications with modern technologies. Passionate about clean code, great UX, and open source.",
  email: "alex@alexmorgan.dev",
  location: "San Francisco, CA",
  social: {
    github: "https://github.com/alexmorgan",
    linkedin: "https://linkedin.com/in/alexmorgan",
    twitter: "https://twitter.com/alexmorgan",
  },
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 93 },
      { name: "Framer Motion", level: 82 },
      { name: "Vue.js", level: 75 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 80 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 78 },
      { name: "Redis", level: 72 },
      { name: "GraphQL", level: 76 },
    ],
  },
  {
    category: "Tools & DevOps",
    items: [
      { name: "Git & GitHub", level: 95 },
      { name: "Docker", level: 80 },
      { name: "AWS", level: 74 },
      { name: "Vercel", level: 90 },
      { name: "Figma", level: 78 },
      { name: "CI/CD", level: 76 },
    ],
  },
];

export const projects = [
  {
    slug: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    description:
      "A comprehensive analytics platform for SaaS businesses with real-time metrics, custom reports, and team collaboration features.",
    longDescription: `This project was born out of a need for a unified analytics solution that could handle the complexity of modern SaaS metrics without sacrificing usability. The dashboard aggregates data from multiple sources and presents it in an intuitive, actionable format.

The frontend is built with Next.js 14 and uses React Query for efficient data fetching and caching. The charting library is Recharts, customized heavily to match the design system. Real-time updates are powered by WebSockets via Socket.io.

On the backend, a Node.js/Express API handles data aggregation from various third-party services. PostgreSQL stores historical data with TimescaleDB extension for time-series optimization. Redis is used for caching frequently accessed metrics.`,
    image: "/images/saas-analytics-dashboard.jpg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Recharts"],
    category: "Full-Stack",
    github: "https://github.com/alexmorgan/saas-dashboard",
    live: "https://saas-dashboard-demo.vercel.app",
    featured: true,
    challenges:
      "Handling real-time data updates at scale while keeping the UI responsive was the biggest challenge. Implemented virtual scrolling and memoization strategies to keep performance smooth even with thousands of data points.",
    learnings:
      "Deepened my understanding of WebSocket architecture, time-series databases, and the importance of progressive data loading for complex dashboards.",
    year: "2024",
  },
  {
    slug: "ai-writing-assistant",
    title: "AI Writing Assistant",
    description:
      "An intelligent writing tool powered by GPT-4 that helps users craft better content with real-time suggestions, tone analysis, and SEO optimization.",
    longDescription: `The AI Writing Assistant was designed to bridge the gap between raw AI capabilities and practical writing workflows. Unlike generic AI chat interfaces, this tool is purpose-built for content creation with features like document management, version history, and collaborative editing.

The application uses Next.js App Router with Server Actions for seamless AI integration. The OpenAI API is called server-side to keep API keys secure. A custom streaming implementation provides real-time text generation feedback.

The editor is built on top of TipTap, a headless rich-text editor framework, with custom extensions for AI suggestions and SEO analysis. User documents are stored in Supabase with row-level security for privacy.`,
    image: "/images/ai-writing-assistant-tool.jpg",
    tags: ["Next.js", "OpenAI", "TipTap", "Supabase", "Tailwind"],
    category: "AI/ML",
    github: "https://github.com/alexmorgan/ai-writer",
    live: "https://ai-writer-demo.vercel.app",
    featured: true,
    challenges:
      "Implementing smooth streaming text generation in the editor without causing layout shifts or losing cursor position required careful state management and custom TipTap transaction handling.",
    learnings:
      "Gained deep expertise in streaming APIs, rich text editor internals, and building AI-native UX patterns that feel natural rather than bolted-on.",
    year: "2024",
  },
  {
    slug: "ecommerce-platform",
    title: "Modern E-Commerce Platform",
    description:
      "A full-featured e-commerce solution with product management, cart, checkout with Stripe, order tracking, and an admin dashboard.",
    longDescription: `This e-commerce platform was built as a modern alternative to heavy, monolithic solutions. It prioritizes performance, developer experience, and customer UX above all else.

The storefront uses Next.js with ISR (Incremental Static Regeneration) for product pages, achieving sub-100ms page loads. The cart and checkout flow are client-side with optimistic updates for a snappy feel. Stripe handles all payment processing with webhook integration for order fulfillment.

The admin dashboard is a separate Next.js app sharing the same component library. It features inventory management, order processing, customer analytics, and discount code management.`,
    image: "/images/modern-ecommerce-storefront.jpg",
    tags: ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Cloudinary"],
    category: "Full-Stack",
    github: "https://github.com/alexmorgan/ecommerce",
    live: "https://ecommerce-demo.vercel.app",
    featured: true,
    challenges:
      "Ensuring inventory consistency during concurrent purchases required implementing optimistic locking at the database level and careful Stripe webhook idempotency handling.",
    learnings:
      "Mastered payment processing edge cases, webhook reliability patterns, and the nuances of building for high-concurrency e-commerce scenarios.",
    year: "2023",
  },
  {
    slug: "devops-monitoring",
    title: "DevOps Monitoring Suite",
    description:
      "A self-hosted infrastructure monitoring tool with alerting, log aggregation, and performance dashboards for development teams.",
    longDescription: `Built for teams who want the power of enterprise monitoring without the enterprise price tag. This self-hosted solution provides comprehensive visibility into infrastructure health, application performance, and log streams.

The monitoring agent is a lightweight Node.js process that collects metrics and ships them to a central API. The API is built with Fastify for maximum throughput and stores time-series data in InfluxDB. Alerts are delivered via Slack, PagerDuty, or email.

The frontend dashboard uses React with SWR for data fetching and Recharts for visualization. The UI is designed for on-call engineers — high information density with clear visual hierarchy for quick incident assessment.`,
    image: "/images/devops-monitoring-dashboard.jpg",
    tags: ["Node.js", "InfluxDB", "Docker", "React", "Fastify"],
    category: "DevOps",
    github: "https://github.com/alexmorgan/devops-monitor",
    live: "https://devops-monitor-demo.vercel.app",
    featured: false,
    challenges:
      "Designing an efficient data ingestion pipeline that could handle thousands of metric data points per second without dropping data or overwhelming the database.",
    learnings:
      "Learned the intricacies of time-series data modeling, efficient metric aggregation strategies, and building reliable alerting systems with minimal false positives.",
    year: "2023",
  },
  {
    slug: "design-system",
    title: "Open Source Design System",
    description:
      "A comprehensive React component library with 50+ components, full TypeScript support, dark mode, and Storybook documentation.",
    longDescription: `This design system was extracted from production code across multiple projects and refined into a standalone, reusable library. It prioritizes accessibility, customization, and developer experience.

Every component is built with accessibility in mind, following WAI-ARIA guidelines and tested with screen readers. The theming system uses CSS custom properties for runtime theme switching without JavaScript. TypeScript types are generated automatically from component props.

The documentation site is built with Storybook and deployed to Chromatic for visual regression testing. Each component has interactive examples, prop tables, and usage guidelines.`,
    image: "/images/react-design-system-components.jpg",
    tags: ["React", "TypeScript", "Storybook", "Rollup", "CSS Variables"],
    category: "Open Source",
    github: "https://github.com/alexmorgan/design-system",
    live: "https://design-system-docs.vercel.app",
    featured: false,
    challenges:
      "Balancing flexibility with consistency — making components customizable enough for diverse use cases while maintaining a coherent visual language across the entire system.",
    learnings:
      "Developed a deep appreciation for component API design, the complexity of accessible UI patterns, and the operational challenges of maintaining an open source project.",
    year: "2023",
  },
  {
    slug: "realtime-collab",
    title: "Real-Time Collaboration Tool",
    description:
      "A Notion-inspired collaborative workspace with real-time editing, nested pages, rich media embeds, and team permissions.",
    longDescription: `Inspired by the collaborative features of Notion and Figma, this tool brings real-time multi-user editing to structured documents. Multiple users can edit the same document simultaneously with conflict-free merging using CRDTs.

The real-time sync is powered by Yjs, a CRDT framework, with a custom WebSocket server for transport. The editor is built on ProseMirror with custom plugins for collaborative cursors, comments, and inline suggestions.

User authentication and team management use Clerk. Document storage uses a hybrid approach — structured data in PostgreSQL and binary CRDT state in Redis for fast sync.`,
    image: "/images/realtime-collaboration-workspace.jpg",
    tags: ["React", "Yjs", "ProseMirror", "WebSockets", "PostgreSQL"],
    category: "Full-Stack",
    github: "https://github.com/alexmorgan/collab-tool",
    live: "https://collab-demo.vercel.app",
    featured: false,
    challenges:
      "Implementing CRDT-based conflict resolution that handles complex document structures like nested lists and tables while maintaining a responsive editing experience.",
    learnings:
      "Gained expertise in distributed systems concepts, CRDT algorithms, and the engineering challenges of building collaborative software at scale.",
    year: "2022",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
