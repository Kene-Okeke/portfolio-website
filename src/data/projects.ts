export type ProjectStatus = "LIVE" | "BUILDING" | "COMPLETE";

export type CaseStudySection = {
  title: string;
  content: string | string[];
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  status: ProjectStatus;
  stack: string[];
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    overview: string;
    problem: string;
    solution: string;
    features: string[];
    technology: string[];
    architecture: string;
    challenges: string[];
    result: string;
    screenshots: { src: string; alt: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "vibe-deploy",
    name: "Vibe Deploy",
    type: "Founder · One-Click Deployment Platform",
    status: "LIVE",
    stack: ["Python", "Docker", "Gemini API", "Caddy", "Oracle Cloud"],
    description:
      "One-click deployment platform for apps built with AI tools like Cursor, Lovable, Bolt, Claude and ChatGPT. Upload a ZIP, get a live URL. No Dockerfile, git or server needed.",
    liveUrl: "https://vibedeploy.org",
    githubUrl: "https://github.com/Kene-Okeke/vibe-agent",
    caseStudy: {
      overview:
        "Vibe Deploy (vibedeploy.org) is a deployment platform I founded and built for vibe coders, non-technical founders and students who build apps with AI. You upload a ZIP of your project, and Vibe Deploy finds every app inside it, builds each one in its own container, checks that it answers and gives it a live address at name.vibedeploy.org. It launched as a public beta on 4 December 2026, with a Free plan and a $15/month Pro plan.",
      problem:
        "AI tools made building apps easy, but shipping them is still hard. Hosting platforms assume you already understand git, Dockerfiles, build commands, ports, environment variables and servers. Most people building with Cursor, Lovable or ChatGPT hit a wall at that last step.",
      solution:
        "Turn the whole deployment into a single upload. Every deploy moves through the same stages (upload, inspect, plan, build, verify, go live), and the user sees each step and log line live. Deterministic rules detect the framework, package manager, commands, port and runtime, and an AI model fills only the gaps the rules can't.",
      features: [
        "Upload a ZIP of a frontend, a backend or both; no git, Dockerfile or server setup",
        "Automatic detection and deployment of React + Vite, Next.js, Node.js/Express, FastAPI, Flask, Laravel and static sites",
        "Each app built and run in its own container, with live build logs",
        "Health checks before going live; the previous version keeps serving until the new one is healthy",
        "Failures explained in plain words, with missing environment variables requested by name",
        "AI fixes for build settings; code changes are only proposed and applied after the user approves",
        "Managed databases: created, connected and migrated automatically, including PostgreSQL",
        "Frontend and backend in one ZIP wired to a single address",
        "Free and Pro plans enforced by the infrastructure: CPU/memory limits, storage, traffic and deploy quotas",
      ],
      technology: [
        "Python 3.13",
        "Pydantic",
        "Gemini API",
        "Docker",
        "Caddy",
        "uv",
        "Oracle Cloud",
        "PostgreSQL",
      ],
      architecture:
        "A web platform takes the upload and hands each deployment to the open-source Vibe Agent build worker. The agent inspects the archive, produces a typed build plan, renders a Dockerfile, builds and verifies the image, and registers the app with Caddy, which gives every app its own subdomain. It runs on Oracle Cloud servers in France, with per-app containers and managed databases.",
      challenges: [
        "Rules first, model second: deterministic detection handles common cases, and the LLM can only fill fields the rules couldn't decide",
        "Zero-downtime releases: traffic only moves to a new version after it passes a health check",
        "Keeping secrets safe: .env files and keys never enter images, and logs are scrubbed before any model sees them",
        "Keeping the free tier sustainable: idle backend apps sleep after 30 minutes and wake on the next visit",
      ],
      result:
        "Launched publicly on 4 December 2026. People can now go from an AI-built project on their laptop to a live URL with a single upload, and the platform runs as a real business with Free and Pro plans.",
      screenshots: [
        {
          src: "/projects/vibe-deploy/home-dark.jpg",
          alt: "Vibe Deploy home page in dark mode",
        },
        {
          src: "/projects/vibe-deploy/home-light.jpg",
          alt: "Vibe Deploy home page in light mode with the ZIP upload card",
        },
        {
          src: "/projects/vibe-deploy/fact-sheet.jpg",
          alt: "The About Vibe Deploy fact sheet page",
        },
      ],
    },
  },

  {
    slug: "vibe-agent",
    name: "Vibe Agent",
    type: "Open-Source AI Deployment Engine",
    status: "LIVE",
    stack: ["Python", "Pydantic", "Gemini API", "Docker", "uv"],
    description:
      "The open-source Python build worker behind Vibe Deploy. It inspects a codebase, writes a typed build plan, renders a Dockerfile, builds and verifies the image, and uses an LLM only for what the rules can't decide.",
    githubUrl: "https://github.com/Kene-Okeke/vibe-agent",
    liveUrl: "https://vibedeploy.org",
    caseStudy: {
      overview:
        "Vibe Agent is the open-source deployment engine I co-founded and lead, and it powers Vibe Deploy in production. Point it at a project and it analyses the stack, then generates, builds and validates a production container. The source is public on GitHub.",
      problem:
        "AI-generated projects are messy: monorepos, missing lockfiles, dev servers left in start scripts, and frontends that need build-time variables. A deployment engine has to turn all of that into a working container reliably, without guessing and without leaking secrets.",
      solution:
        "A pipeline of small, testable stages that hand typed Pydantic data to each other. The Inspector maps apps, workspaces and lockfiles. The Planner produces a validated BuildPlan. An LLM fallback fills only the unknown fields. The Renderer writes the Dockerfile, and the Builder builds and verifies the image, with a guarded fix loop when a build fails.",
      features: [
        "Inspector that maps apps, workspaces, shared packages and lockfiles, skipping node_modules, .git and virtualenvs",
        "Typed BuildPlan (Pydantic) with framework, runtime, package manager, commands, port and a confidence level",
        "Gemini fallback at temperature 0 in JSON mode, only for fields the rules couldn't decide",
        "Multi-stage Dockerfile and .dockerignore rendering, with build args for VITE_ and NEXT_PUBLIC_ variables",
        "Self-healing build loop: up to 3 attempts, with a 10-minute build timeout",
        "Build-plan fixes applied automatically; changes to user code need explicit approval",
        "Every suggested fix validated against the real files before it is applied",
        "Managed databases with migrations and data import",
      ],
      technology: [
        "Python 3.13",
        "Pydantic",
        "Gemini API",
        "Docker",
        "Multi-stage builds",
        "Caddy",
        "uv",
      ],
      architecture:
        "Inspector → Manifest → Planner → BuildPlan → (LLM fallback) → Renderer → Dockerfile → Builder/Fixer → image. Each stage has a typed contract, so every decision can be inspected and the AI step can be switched off entirely without breaking the pipeline.",
      challenges: [
        "Keeping the LLM from overriding decisions: the prompt lists what's already decided under 'do not change' and asks only for the unknown fields",
        "Making AI fixes safe: plan fixes retry automatically, while code edits wait for a human",
        "Hostile input: 14 purpose-built test archives cover zip-slip path escapes, oversized and over-full uploads, binaries, broken JSON and monorepos",
        "Testing against reality: 25 runnable checks, most of them building real Docker images",
      ],
      result:
        "Vibe Agent runs in production as the build worker behind vibedeploy.org, and it's open source for anyone to read, run or contribute to.",
      screenshots: [],
    },
  },

  {
    slug: "shop-eleven",
    name: "Shop Eleven",
    type: "Full-stack e-commerce web application",
    status: "LIVE",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Cloudinary"],
    description:
      "Full-stack e-commerce app with product browsing, cart, Cloudinary media management, and WhatsApp checkout.",
    liveUrl: "https://shopeleven.store",
    githubUrl: "https://github.com/Kene-Okeke/shop-eleven-store",
    caseStudy: {
      overview:
        "Shop Eleven is a production e-commerce application with product browsing, admin product management, client-side cart with localStorage, Cloudinary image handling, and WhatsApp checkout. Built with Laravel and MySQL for small operators who need a self-hosted store.",
      problem:
        "The project needed a self-hosted e-commerce experience that could handle product discovery, cart management, and order handoff without relying on a third-party marketplace. Inventory and media had to stay manageable, and the storefront had to work reliably across desktop and mobile.",
      solution:
        "Built a Laravel application with Blade templates and dynamic product listings backed by MySQL. Cart state is handled in JavaScript with localStorage. Product images are managed through Cloudinary, and checkout routes order details through WhatsApp so customers can confirm purchases in a familiar channel.",
      features: [
        "Product catalog with categories and detail pages",
        "Admin product management interface",
        "Client-side cart with localStorage — add, update, and remove",
        "Cloudinary integration for product images",
        "WhatsApp checkout for order confirmation",
        "Responsive desktop and mobile storefront",
      ],
      technology: [
        "Laravel",
        "PHP",
        "MySQL",
        "Blade templates",
        "JavaScript",
        "Cloudinary API",
        "WhatsApp checkout",
      ],
      architecture:
        "Monolithic Laravel MVC with Eloquent ORM and Blade for server-rendered views, client-side cart in JavaScript with localStorage, Cloudinary for media storage, and WhatsApp message generation for checkout handoff.",
      challenges: [
        "Designing client-side cart logic with localStorage that persists without requiring login",
        "Integrating Cloudinary for reliable product image delivery",
        "Building a practical WhatsApp checkout flow that compiles order details cleanly",
      ],
      result:
        "Delivered a working full-stack e-commerce application with storefront, admin tooling, media handling, and a practical WhatsApp-based checkout path in a maintainable Laravel structure.",
      screenshots: [
        {
          src: "/projects/shop-eleven/home.png",
          alt: "Shop Eleven homepage showing product grid",
        },
        {
          src: "/projects/shop-eleven/product.png",
          alt: "Shop Eleven product detail page",
        },
        {
          src: "/projects/shop-eleven/cart.png",
          alt: "Shop Eleven shopping cart view",
        },
      ],
    },
  },

  {
    slug: "recall",
    name: "Recall",
    type: "Full-Stack Learning Platform",
    status: "LIVE",
    stack: ["React", "Laravel", "PHP", "REST API", "MySQL"],
    description:
      "A spaced-repetition learning platform that personalizes review sessions based on performance, helping users build consistent study habits and retain knowledge.",
    liveUrl: "https://recall-1qvg.vercel.app/",
    githubUrl: "https://github.com/Kene-Okeke/recall",
    caseStudy: {
      overview:
        "Recall is a full-stack learning platform that helps users track what they study and schedule future reviews based on their performance. It combines a React frontend with a Laravel backend to deliver a personalized study experience.",
      problem:
        "Learners often forget what they study when they do not revisit information consistently. Deciding what to review and when to review it can also make maintaining a study routine difficult.",
      solution:
        "Built a spaced-repetition application that records review performance and uses it to schedule future study sessions, helping users organize their learning and monitor progress.",
      features: [
        "Performance-based review scheduling",
        "Personalized study queue",
        "Topic-level progress tracking",
        "Study streak tracking",
        "Learning analytics",
      ],
      technology: ["React", "Laravel", "PHP", "REST API", "MySQL"],
      architecture:
        "Decoupled frontend and backend architecture, with React handling the user interface and communicating with a Laravel backend through a REST API. MySQL stores application data and review history.",
      challenges: [
        "Designing review scheduling around user performance",
        "Connecting a React frontend to a separate Laravel backend",
        "Tracking review history and topic progress",
        "Building a consistent daily learning workflow",
      ],
      result:
        "Deployed a working learning platform that turns topic reviews into a structured study routine, with progress tracking and personalized review scheduling.",
      screenshots: [
        {
          src: "/projects/recall/home.jpg",
          alt: "Recall landing screen",
        },
      ],
    },
  },

  {
    slug: "adrf-group",
    name: "ADRF Group",
    type: "Corporate Web Experience & UX Revamp",
    status: "LIVE",
    stack: ["WordPress", "Elementor Pro", "JavaScript", "PHP", "Custom CSS"],
    description:
      "Production corporate website revamp combining custom WordPress development, Elementor architecture, JavaScript interactions, responsive UX engineering, and improved content architecture.",
    liveUrl: "https://adrf.com/",
    caseStudy: {
      overview:
        "ADRF Group required a complete digital experience refresh to modernize its corporate presence, improve information architecture, and create a responsive website that communicates its services more effectively.",
      problem:
        "The existing experience had outdated layouts, inconsistent responsive behavior, and a content structure that made important information difficult to discover and maintain.",
      solution:
        "Rebuilt the website on WordPress using Elementor Pro, custom CSS, JavaScript interactions, and PHP theme-level customization. The redesign focused on restructuring content, improving navigation, creating reusable page patterns, and delivering a responsive experience across device sizes.",
      features: [
        "Custom Elementor Pro page architecture",
        "Custom JavaScript interactions and UI enhancements",
        "Responsive layouts across desktop, tablet, and mobile",
        "Improved information architecture and navigation",
        "Custom CSS styling and component refinement",
        "Contact forms with validation",
        "SEO-friendly content structure",
        "Maintainable content editing workflow",
      ],
      technology: [
        "WordPress",
        "Elementor Pro",
        "JavaScript",
        "Custom CSS",
        "PHP",
        "WordPress Theme Hooks",
      ],
      architecture:
        "WordPress CMS using Elementor Pro for page composition, custom CSS for visual and responsive behavior, JavaScript for interactive functionality and UI enhancements, and PHP theme hooks for deeper WordPress customization.",
      challenges: [
        "Reworking the existing information architecture without disrupting the site's content hierarchy",
        "Building reusable Elementor structures while maintaining consistent responsive behavior",
        "Implementing custom JavaScript interactions alongside Elementor's frontend system",
        "Maintaining performance while working within a heavily visual WordPress environment",
      ],
      result:
        "Delivered a significantly modernized corporate web experience with improved navigation, responsive behavior, custom interactions, and a maintainable WordPress architecture.",
      screenshots: [
        {
          src: "/projects/adrf-group/home.jpg",
          alt: "ADRF Group homepage",
        },
      ],
    },
  },

  {
    slug: "tryspring",
    name: "TrySpring",
    type: "Website Design & Development",
    status: "LIVE",
    stack: ["WordPress", "Elementor", "Custom CSS", "JavaScript"],
    description:
      "A marketing website built with WordPress and Elementor, featuring custom scroll animations, luxury gold gradient text effects, strategic copywriting, an FAQ section, and responsive layouts.",
    liveUrl: "https://www.tryspring.io/",
    caseStudy: {
      overview:
        "TrySpring is a marketing website built with WordPress and Elementor, enhanced with custom CSS and JavaScript to create a polished, responsive user experience.",
      problem:
        "The website needed a visually distinctive presentation, clear messaging, and a responsive layout that communicated its value proposition effectively across devices.",
      solution:
        "Customized the website with CSS scroll animations, luxury gold gradient text effects, strategic copywriting, a dedicated FAQ section, and mobile-responsive styling.",
      features: [
        "Custom CSS scroll animations",
        "Luxury gold gradient text effects",
        "Copywriting and content strategy",
        "Custom FAQ section development",
        "Mobile-responsive design",
      ],
      technology: ["WordPress", "Elementor", "Custom CSS", "JavaScript"],
      architecture:
        "WordPress provides the content management foundation, Elementor supports page construction, and custom CSS and JavaScript enhance visual effects, animations, and responsive interactions.",
      challenges: [
        "Creating smooth scroll animations with custom CSS",
        "Implementing polished gold gradient text effects",
        "Maintaining responsive layouts across screen sizes",
        "Presenting website content with clear messaging and hierarchy",
      ],
      result:
        "Delivered a responsive marketing website with custom visual effects, structured content, and a polished presentation.",
      screenshots: [],
    },
  },

  {
    slug: "tap-munn",
    name: "Tap Mun'n",
    type: "Web Application / Game",
    status: "BUILDING",
    stack: ["Next.js", "React", "Prisma", "PostgreSQL", "Tailwind CSS"],
    description:
      "Interactive web application with game mechanics, user profiles, and real-time scoring built with Next.js and PostgreSQL.",
    githubUrl: "https://github.com/Kene-Okeke/Tap-Munn",
    caseStudy: {
      overview:
        "Tap Mun'n is an interactive web-based game application that combines engaging gameplay with user account management and leaderboard functionality. Currently in active development using the Next.js App Router.",
      problem:
        "Creating a lightweight, browser-based game experience that tracks user progress, maintains scores, and scales without native app distribution.",
      solution:
        "Building a Next.js application with React for interactive UI, Prisma ORM connected to PostgreSQL for persistent user data and scores, and Tailwind CSS for a polished interface.",
      features: [
        "Interactive tap-based gameplay",
        "User registration and profile management",
        "Score tracking and leaderboard",
        "Responsive design for mobile and desktop",
        "Session persistence and game state management",
      ],
      technology: [
        "Next.js 14+",
        "React",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      architecture:
        "Full-stack Next.js with App Router, API routes for game logic and user operations, Prisma as the data layer, and PostgreSQL for relational storage of users, sessions, and scores.",
      challenges: [
        "Optimizing game loop performance within React's rendering model",
        "Designing a schema that supports both anonymous and registered play sessions",
        "Balancing game difficulty progression with user retention",
      ],
      result:
        "Core gameplay and user system architecture are in place. Ongoing development focuses on leaderboard features and mobile UX refinements.",
      screenshots: [
        {
          src: "/projects/tap-munn/gameplay.png",
          alt: "Tap Mun'n gameplay screen",
        },
        {
          src: "/projects/tap-munn/auth.png",
          alt: "Tap Mun'n authentication view",
        },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
