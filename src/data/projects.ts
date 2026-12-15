/**
 * Every project and its case study. Pages, cards, the sitemap and the
 * home page are all rendered from this file.
 */

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Tone = "light" | "dark";

export type Block =
  | {
      kind: "story";
      id?: string;
      eyebrow: string;
      title: string;
      body: string[];
    }
  | {
      kind: "statement";
      text: string;
    }
  | {
      kind: "image";
      image: Img;
      frame: "browser" | "plain";
      url?: string;
      caption?: string;
    }
  | {
      kind: "pair";
      images: [Img, Img];
      frame: "browser" | "phone";
      caption?: string;
    }
  | {
      kind: "steps";
      id?: string;
      eyebrow: string;
      title: string;
      intro?: string;
      steps: { title: string; body: string }[];
    }
  | {
      kind: "features";
      id?: string;
      eyebrow: string;
      title: string;
      items: { title: string; body: string }[];
    }
  | {
      kind: "decisions";
      id?: string;
      eyebrow: string;
      title: string;
      items: { title: string; body: string }[];
    }
  | {
      kind: "code";
      eyebrow: string;
      title: string;
      body: string;
      filename: string;
      code: string;
    }
  | {
      kind: "terminal";
      eyebrow: string;
      title: string;
      body: string;
    };

export type Project = {
  slug: string;
  name: string;
  /** Short label for cards, e.g. "Deployment platform" */
  kind: string;
  group: "flagship" | "product" | "client";
  status: string;
  year?: string;
  role: string;
  /** Apple-style one-line promise */
  tagline: string;
  summary: string;
  tone: Tone;
  /** Accent for gradients and highlights on this project's page */
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  cover?: Img;
  coverUrl?: string;
  metrics: { value: string; label: string }[];
  blocks: Block[];
  specs: { label: string; items: string[] }[];
};

const shopImg = (name: string, alt: string, width: number, height: number): Img => ({
  src: `/projects/shop-eleven/shop-eleven-${name}.png`,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "vibe-deploy",
    name: "Vibe Deploy",
    kind: "Deployment platform",
    group: "flagship",
    status: "Live · Public beta",
    year: "2026",
    role: "Founder & Engineer",
    tagline: "Built it with AI? Get it live.",
    summary:
      "A one-click deployment platform for apps built with Cursor, Lovable, Bolt, Claude and ChatGPT. Upload a ZIP and Vibe Deploy finds every app inside, builds each one in its own container, checks that it answers and gives it a live address. You don't need a Dockerfile, git or a server.",
    tone: "dark",
    accent: "#ffd60a",
    liveUrl: "https://vibedeploy.org",
    githubUrl: "https://github.com/Kene-Okeke/vibe-agent",
    cover: {
      src: "/projects/vibe-deploy/home-dark.jpg",
      alt: "The Vibe Deploy home page in dark mode, with the headline “Built it with AI? Get it live.” and a ZIP upload card",
      width: 1440,
      height: 700,
    },
    coverUrl: "vibedeploy.org",
    metrics: [
      { value: "1 ZIP", label: "Everything a user uploads to go live" },
      { value: "7", label: "Frameworks detected and deployed automatically" },
      { value: "0", label: "Dockerfiles, git or servers the user has to touch" },
      { value: "4 Dec", label: "2026 public beta launch, with Free and Pro plans" },
    ],
    blocks: [
      {
        kind: "story",
        id: "overview",
        eyebrow: "The problem",
        title: "AI made building easy. Shipping is still hard.",
        body: [
          "Millions of people now build working apps with Cursor, Lovable, Bolt and ChatGPT. Most of them hit the same wall at the last step. Hosting platforms assume you already understand git, Dockerfiles, build commands, ports, environment variables and servers.",
          "Vibe Deploy is for the people those tools leave behind: vibe coders, non-technical founders and students. They have a working app on their laptop and no idea how to put it on the internet. I set out to make that last step a single upload.",
        ],
      },
      {
        kind: "image",
        frame: "browser",
        url: "vibedeploy.org",
        image: {
          src: "/projects/vibe-deploy/home-light.jpg",
          alt: "The Vibe Deploy home page in light mode, showing the three steps Upload, Inspect and Deploy beside the ZIP upload card",
          width: 1440,
          height: 700,
        },
        caption: "The whole product starts with one action: drop in a ZIP.",
      },
      {
        kind: "steps",
        id: "how-it-works",
        eyebrow: "How it works",
        title: "From ZIP to live URL, without a single config file.",
        intro:
          "Every deployment moves through the same six stages, and the user sees each step and log line live on the deployment page.",
        steps: [
          {
            title: "Upload",
            body: "The user names the project and drops in a ZIP. Vibe Deploy keeps an exact snapshot, so every build can be reproduced.",
          },
          {
            title: "Inspect",
            body: "It finds every app inside the ZIP (a frontend, a backend or both) and skips node_modules, .git and virtualenvs.",
          },
          {
            title: "Plan",
            body: "It works out the framework, package manager, build and start commands, port and runtime version. AI fills only the gaps the rules can't.",
          },
          {
            title: "Build",
            body: "It writes a Dockerfile and builds each app in its own container. .env files, keys and local databases are never copied into an image.",
          },
          {
            title: "Verify",
            body: "Before anything goes live, it checks that the app answers and its pages load.",
          },
          {
            title: "Go live",
            body: "The app gets its own address at name.vibedeploy.org. The previous version keeps serving until the new one is healthy.",
          },
        ],
      },
      {
        kind: "statement",
        text: "A failed build never takes a site down. The old version keeps serving until the new one proves it works.",
      },
      {
        kind: "features",
        id: "features",
        eyebrow: "Product",
        title: "Designed for people who don't read build logs.",
        items: [
          {
            title: "Failures in plain words",
            body: "When a deploy fails, Vibe Deploy says why in everyday language and suggests next steps. When it can tell which environment variables are missing, it asks for them by name.",
          },
          {
            title: "AI fixes, with consent",
            body: "It can repair its own build settings automatically. A change to the user's code is only proposed, and only applied after they approve it.",
          },
          {
            title: "Managed databases",
            body: "When an app needs a database, Vibe Deploy creates one, connects it, runs the migrations and can load a data export from the ZIP. This works for Laravel, Node and Python apps, including PostgreSQL.",
          },
          {
            title: "Frontend and backend, wired up",
            body: "When a ZIP holds both a frontend and its backend, Vibe Deploy connects them so the browser talks to a single address.",
          },
          {
            title: "Environment variables done right",
            body: "VITE_ and NEXT_PUBLIC_ variables go in at build time, because the browser needs them. Every other secret only ever reaches the running server.",
          },
          {
            title: "A business, not a demo",
            body: "Free and Pro plans are enforced by the infrastructure: per-app CPU and memory limits, storage and traffic caps, daily deploy quotas and AI fix credits.",
          },
        ],
      },
      {
        kind: "pair",
        frame: "browser",
        images: [
          {
            src: "/projects/vibe-deploy/home-dark.jpg",
            alt: "Vibe Deploy in dark mode",
            width: 1440,
            height: 700,
          },
          {
            src: "/projects/vibe-deploy/fact-sheet.jpg",
            alt: "The About Vibe Deploy fact sheet page, listing its name, website, audience, hosting, pricing and launch status",
            width: 1440,
            height: 700,
          },
        ],
        caption:
          "Light and dark themes, plus plain-English guides and a public fact sheet.",
      },
      {
        kind: "decisions",
        id: "engineering",
        eyebrow: "Engineering decisions",
        title: "The calls that made it reliable.",
        items: [
          {
            title: "Rules first, model second.",
            body: "Deterministic detection handles the common cases quickly and the same way every time. The LLM is only asked for the fields the rules couldn't decide, and it can't overwrite anything they already decided.",
          },
          {
            title: "Health checks gate every release.",
            body: "Traffic only moves to a new version after it answers. Because the previous container keeps running until then, deploys never cause downtime.",
          },
          {
            title: "Secrets never leave the box.",
            body: "Env files and keys are excluded from images, and build logs and source files are scrubbed of the user's secrets before any model sees them.",
          },
          {
            title: "Built to run cheaply.",
            body: "On the Free plan, backend apps sleep after 30 idle minutes and wake on the next visit. That keeps the free tier sustainable on modest Oracle Cloud hardware.",
          },
        ],
      },
    ],
    specs: [
      { label: "Role", items: ["Founder", "Product design", "Platform and build-agent engineering"] },
      { label: "Deploys", items: ["React + Vite", "Next.js", "Node.js / Express", "FastAPI", "Flask", "Laravel (FrankenPHP)", "Static sites"] },
      { label: "Build agent", items: ["Python 3.13", "Pydantic", "Gemini API", "Docker", "uv"] },
      { label: "Infrastructure", items: ["Oracle Cloud (France)", "Caddy routing", "Per-app containers", "Managed databases"] },
      { label: "Plans", items: ["Free: $0, 1 app", "Pro: $15/month, 2 apps, custom domain, database"] },
      { label: "Status", items: ["Public beta since 4 December 2026"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vibe-agent",
    name: "Vibe Agent",
    kind: "Open-source AI build agent",
    group: "flagship",
    status: "Open source",
    year: "2026",
    role: "Co-founder & Lead Engineer",
    tagline: "A deployment engineer that runs on your machine.",
    summary:
      "The open-source Python build worker behind Vibe Deploy. Point it at a codebase and it inspects the stack, writes a typed build plan, renders a Dockerfile, builds the image and verifies it. It calls an LLM only for the decisions the rules can't make, and only inside strict guardrails.",
    tone: "dark",
    accent: "#2997ff",
    githubUrl: "https://github.com/Kene-Okeke/vibe-agent",
    liveUrl: "https://vibedeploy.org",
    metrics: [
      { value: "5", label: "Pipeline stages, each with a typed contract" },
      { value: "3", label: "Attempts in the guarded self-healing build loop" },
      { value: "14", label: "Hostile test archives, including zip-slip and oversized uploads" },
      { value: "25", label: "Runnable checks, most of them building real Docker images" },
    ],
    blocks: [
      {
        kind: "story",
        id: "overview",
        eyebrow: "Overview",
        title: "Turning “it works on my laptop” into a production container.",
        body: [
          "Vibe Agent takes the messy reality of AI-generated projects and returns a running container. That reality means monorepos, missing lockfiles, dev servers left in start scripts and frontends that need build-time variables.",
          "I designed it as a pipeline of small, testable stages that hand typed data to each other. That keeps every decision inspectable, and it means the AI part can be switched off entirely without breaking anything.",
        ],
      },
      {
        kind: "terminal",
        eyebrow: "In action",
        title: "One archive in. One live app out.",
        body: "An illustration of a full-stack ZIP going through the agent: it finds two apps, plans each one, lets the LLM fill a single unknown, builds, verifies and goes live.",
      },
      {
        kind: "steps",
        id: "how-it-works",
        eyebrow: "Architecture",
        title: "Five stages. Typed hand-offs. No magic.",
        steps: [
          {
            title: "Inspector",
            body: "Walks the archive, maps apps, workspaces, shared packages and lockfiles, and records the evidence: package.json, requirements.txt, composer.json.",
          },
          {
            title: "Planner",
            body: "Turns the evidence into a validated BuildPlan: framework, runtime, package manager, commands, port and a confidence level.",
          },
          {
            title: "LLM fallback",
            body: "Only for fields the rules couldn't decide. Gemini runs at temperature 0 in JSON mode, sees what's already decided and isn't allowed to change it.",
          },
          {
            title: "Renderer",
            body: "Writes a multi-stage Dockerfile and a .dockerignore from the plan, with build args injected for public frontend variables.",
          },
          {
            title: "Builder & fixer",
            body: "Builds the image under a 10-minute timeout. On failure it trims the log, picks the relevant files and asks for a fix, which it checks before applying.",
          },
        ],
      },
      {
        kind: "code",
        eyebrow: "The contract",
        title: "The model has to fit the schema.",
        body: "Every build decision lands in this Pydantic model. Literal types mean neither the rules nor the LLM can invent a framework or package manager the renderer doesn't support, and ports are range-checked before anything is built.",
        filename: "src/vibe_agent/generator/build_plan.py",
        code: `from typing import Literal
from pydantic import BaseModel, Field


class BuildPlan(BaseModel):
    """
    The generator's decision on how to build one service.
    """
    framework: Literal["next", "vite", "node-server", "fastapi", "flask", "static", "laravel"]
    runtime_version: str | None = None
    package_manager: Literal["npm", "pnpm", "yarn", "bun", "pip", "uv", "poetry", "composer"] | None = None
    has_lockfile: bool = False
    install_command: str | None = None
    build_command: str | None = None
    start_command: str | None = None
    output_dir: str | None = None
    port: int = Field(ge=1, le=65535)
    confidence: Literal["high", "medium", "low"]`,
      },
      {
        kind: "decisions",
        id: "engineering",
        eyebrow: "Guardrails",
        title: "AI where it helps. Guardrails everywhere else.",
        items: [
          {
            title: "The model fills gaps. It never overrides.",
            body: "The prompt lists what the rules already decided under “do not change”, and asks only for the unknown fields, each with its own constraints. For example, the start command must be a production one, never next dev or --reload.",
          },
          {
            title: "Plan fixes are automatic. Code fixes need a human.",
            body: "When a build fails, a fix to the build plan is applied and retried, up to three times. An edit to the user's source code is only ever proposed, and waits for their approval.",
          },
          {
            title: "Every fix is checked before it runs.",
            body: "A suggested fix is validated against the real file list and contents before it's applied. That blocks a hallucinated path or an edit to a file that doesn't exist.",
          },
          {
            title: "Tested against hostile input.",
            body: "Fourteen purpose-built archives exercise path-escape (zip-slip) attempts, oversized and over-full uploads, binaries, broken JSON, monorepos and ZIPs with two sites or no app at all.",
          },
        ],
      },
    ],
    specs: [
      { label: "Language", items: ["Python 3.13", "uv for dependencies"] },
      { label: "Core", items: ["Pydantic models", "Multi-stage Dockerfiles", "Docker builds"] },
      { label: "AI", items: ["Gemini API", "JSON mode, temperature 0", "Guarded fix loop"] },
      { label: "Routing", items: ["Caddy", "name.vibedeploy.org addresses"] },
      { label: "Databases", items: ["Managed databases, including PostgreSQL", "Migrations and data import"] },
      { label: "License", items: ["Open source on GitHub"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "shop-eleven",
    name: "Shop Eleven",
    kind: "E-commerce platform",
    group: "product",
    status: "Live",
    year: "2026",
    role: "Founder & Full-Stack Developer",
    tagline: "A real store. Real orders. Built from scratch.",
    summary:
      "A live e-commerce business I built and run end to end on AWS EC2. A Laravel storefront and admin dashboard with async product search, Cloudinary image delivery and a WhatsApp checkout that turns carts into structured orders.",
    tone: "light",
    accent: "#0071e3",
    liveUrl: "https://shopeleven.store",
    githubUrl: "https://github.com/Kene-Okeke/shop-eleven-store",
    cover: shopImg("shop", "Shop Eleven product discovery page with category filters and a product grid", 1024, 580),
    coverUrl: "shopeleven.store",
    metrics: [
      { value: "500+", label: "Orders processed in production" },
      { value: "AWS", label: "Self-hosted on EC2, with a managed MySQL database" },
      { value: "0", label: "Page reloads to search or filter the catalogue" },
    ],
    blocks: [
      {
        kind: "story",
        id: "overview",
        eyebrow: "The problem",
        title: "Own the store, not just a listing on someone else's marketplace.",
        body: [
          "Small sellers in West Africa often depend on marketplaces and Instagram DMs. Shop Eleven gives a store its own catalogue, its own brand and its own order flow.",
          "Customers check out through WhatsApp, the channel they already use to talk to sellers. The cart arrives as a clean, structured order message instead of a back-and-forth.",
        ],
      },
      {
        kind: "pair",
        frame: "phone",
        images: [
          shopImg("mobile-home", "Shop Eleven mobile home screen", 506, 1024),
          shopImg("mobile-shop", "Shop Eleven mobile shop with categories", 501, 1024),
        ],
        caption: "Designed mobile-first, because that's where its customers shop.",
      },
      {
        kind: "steps",
        id: "how-it-works",
        eyebrow: "Checkout",
        title: "From cart to confirmed order in one tap.",
        steps: [
          {
            title: "Browse",
            body: "Category filters and live search call Laravel API routes and re-render the grid without a page reload.",
          },
          {
            title: "Cart",
            body: "The cart lives in localStorage, so it survives refreshes and needs no account.",
          },
          {
            title: "Review",
            body: "An order summary totals quantities and prices before handoff.",
          },
          {
            title: "WhatsApp",
            body: "The cart is compiled into a structured order message and opened in WhatsApp for the seller to confirm.",
          },
        ],
      },
      {
        kind: "image",
        frame: "browser",
        url: "shopeleven.store/admin",
        image: shopImg("admin-dashboard", "Shop Eleven admin dashboard overview", 1024, 600),
        caption: "An authenticated admin dashboard for products, categories, stock and imagery.",
      },
      {
        kind: "features",
        id: "features",
        eyebrow: "Under the hood",
        title: "Small stack. Production habits.",
        items: [
          {
            title: "Laravel and MySQL",
            body: "Eloquent models for categories, products, orders, order items and users. Blade renders the pages and JSON API routes power search.",
          },
          {
            title: "Cloudinary media",
            body: "Product images upload through a small service class and are served from Cloudinary's CDN.",
          },
          {
            title: "Admin auth",
            body: "Store management sits behind Laravel authentication, separate from the public storefront.",
          },
          {
            title: "Production operations",
            body: "I run deployment, the database, the sitemap and the SEO foundations on AWS EC2, and debug real production incidents across the app server and the hosted MySQL database.",
          },
        ],
      },
      {
        kind: "code",
        eyebrow: "Media pipeline",
        title: "Images out of the server, into a CDN.",
        body: "Keeping product imagery off the EC2 instance makes the server stateless and the storefront fast. Admins upload once and Cloudinary handles resizing and delivery.",
        filename: "app/Services/CloudinaryService.php",
        code: `<?php

namespace App\\Services;

use Cloudinary\\Cloudinary;

class CloudinaryService
{
    protected $cloudinary;

    public function __construct()
    {
        $this->cloudinary = new Cloudinary([
            'cloud' => [
                'cloud_name' => config('cloudinary.cloud_name'),
                'api_key'    => config('cloudinary.api_key'),
                'api_secret' => config('cloudinary.api_secret'),
            ],
        ]);
    }

    public function upload($image)
    {
        $result = $this->cloudinary
            ->uploadApi()
            ->upload($image->getRealPath());

        return $result['secure_url'];
    }
}`,
      },
      {
        kind: "pair",
        frame: "browser",
        images: [
          shopImg("admin-products", "Shop Eleven admin product management table", 1024, 874),
          shopImg("database", "Shop Eleven relational database schema", 1024, 513),
        ],
        caption: "Product administration, and the relational schema behind it.",
      },
    ],
    specs: [
      { label: "Backend", items: ["Laravel", "PHP", "REST APIs", "Eloquent ORM"] },
      { label: "Frontend", items: ["Blade", "JavaScript", "Responsive CSS"] },
      { label: "Data", items: ["MySQL"] },
      { label: "Infrastructure", items: ["AWS EC2", "Cloudinary CDN"] },
      { label: "Checkout", items: ["WhatsApp order handoff"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tap-munn",
    name: "Tap Mun'n",
    kind: "Real-time web game",
    group: "product",
    status: "In development",
    year: "2026",
    role: "Full-Stack Engineer",
    tagline: "Real-time play. Real money. No room for error.",
    summary:
      "A full-stack tap-to-earn web game with solo and team modes, real-time multiplayer over Socket.IO, KYC verification and a wallet backed by a PostgreSQL transaction ledger with Flutterwave funding and withdrawals.",
    tone: "dark",
    accent: "#30d158",
    githubUrl: "https://github.com/Kene-Okeke/Tap-Munn",
    cover: {
      src: "/projects/tap-munn/gameplay.png",
      alt: "Tap Mun'n gameplay screen",
      width: 3024,
      height: 1964,
    },
    coverUrl: "tap-munn — gameplay",
    metrics: [
      { value: "Real-time", label: "Multiplayer over Socket.IO" },
      { value: "Ledger", label: "Every wallet movement recorded as a transaction" },
      { value: "Solo + team", label: "Game modes, with a live leaderboard" },
    ],
    blocks: [
      {
        kind: "story",
        id: "overview",
        eyebrow: "The challenge",
        title: "A game is fun until money is involved.",
        body: [
          "Tap Mun'n is a fast, social tap game: catch falling coins, earn tokens, climb the leaderboard and team up with friends. Once tokens can be funded, converted to money and withdrawn, the game is also a payments system, and every coin has to be accounted for while play happens in real time.",
        ],
      },
      {
        kind: "image",
        frame: "browser",
        url: "tap-munn — sign in",
        image: {
          src: "/projects/tap-munn/auth.png",
          alt: "Tap Mun'n authentication screen",
          width: 3024,
          height: 1964,
        },
      },
      {
        kind: "features",
        id: "features",
        eyebrow: "Engineering",
        title: "Built like a fintech. Plays like a game.",
        items: [
          {
            title: "Wallet and transaction ledger",
            body: "Wallet funding, earnings and withdrawals are written as ledger transactions in PostgreSQL via Prisma, so every credit and debit can be traced and reconciled.",
          },
          {
            title: "Flutterwave payments",
            body: "Wallet funding and bank withdrawals run through Flutterwave's payment infrastructure, with crypto wallets as an alternative.",
          },
          {
            title: "Real-time multiplayer",
            body: "A Node.js and TypeScript game server pushes scores, rankings and team state to players over Socket.IO.",
          },
          {
            title: "Fair play by design",
            body: "JWT authentication, KYC verification and daily play limits keep accounts protected and the economy balanced.",
          },
        ],
      },
    ],
    specs: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript"] },
      { label: "Realtime", items: ["Node.js", "Socket.IO"] },
      { label: "Data", items: ["PostgreSQL", "Prisma"] },
      { label: "Payments & auth", items: ["Flutterwave", "Crypto wallets", "JWT", "KYC"] },
      { label: "Motion", items: ["Framer Motion"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "recall",
    name: "Recall",
    kind: "Learning platform",
    group: "product",
    status: "Live",
    year: "2026",
    role: "Full-Stack Engineer",
    tagline: "Remember what matters.",
    summary:
      "A spaced-repetition learning platform that schedules each review based on how well you remembered last time. A React and Vite frontend talks to a containerised Laravel API on AWS EC2, shipped through CI/CD and monitored with Prometheus and Grafana.",
    tone: "dark",
    accent: "#ff9f0a",
    liveUrl: "https://recall-1qvg.vercel.app/",
    githubUrl: "https://github.com/Kene-Okeke/recall",
    cover: {
      src: "/projects/recall/home.jpg",
      alt: "The Recall landing screen with a retro terminal boot sequence and the tagline “Remember what matters”",
      width: 1440,
      height: 900,
    },
    coverUrl: "recall-1qvg.vercel.app",
    metrics: [
      { value: "Docker", label: "Containerised Laravel API on AWS EC2" },
      { value: "CI/CD", label: "Build and deploy automated on every change" },
      { value: "Grafana", label: "Live health and performance dashboards" },
    ],
    blocks: [
      {
        kind: "story",
        id: "overview",
        eyebrow: "The idea",
        title: "Review at the moment you're about to forget.",
        body: [
          "Most people forget what they study because they review at the wrong time, or not at all. Recall records how well you remembered each topic and uses that to schedule the next review. The result is a personal queue every day, plus streaks and progress to keep the habit going.",
        ],
      },
      {
        kind: "steps",
        id: "how-it-works",
        eyebrow: "Architecture",
        title: "A decoupled app, run like production.",
        steps: [
          {
            title: "React + Vite",
            body: "A single-page frontend on Vercel for the study queue, topic progress and analytics.",
          },
          {
            title: "Laravel API",
            body: "REST endpoints secured with Laravel Sanctum, with review history in MySQL.",
          },
          {
            title: "Docker on EC2",
            body: "The API ships as a container on AWS EC2, built and deployed by a CI/CD pipeline.",
          },
          {
            title: "Observability",
            body: "Prometheus scrapes service metrics and Grafana dashboards show health and latency in production.",
          },
        ],
      },
      {
        kind: "features",
        id: "features",
        eyebrow: "Product",
        title: "Small habits, compounding.",
        items: [
          { title: "Performance-based scheduling", body: "How well you remembered decides when you'll see a topic next." },
          { title: "Personal study queue", body: "Each day opens on exactly what's due, nothing more." },
          { title: "Streaks and progress", body: "Topic-level progress and streak tracking keep the habit visible." },
          { title: "Learning analytics", body: "A view of what's sticking and what isn't." },
        ],
      },
    ],
    specs: [
      { label: "Frontend", items: ["React", "Vite", "Vercel"] },
      { label: "Backend", items: ["Laravel", "PHP", "Sanctum", "REST APIs"] },
      { label: "Data", items: ["MySQL"] },
      { label: "Operations", items: ["Docker", "AWS EC2", "CI/CD", "Prometheus", "Grafana"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "garden-of-becoming",
    name: "The Garden of Becoming",
    kind: "Digital publishing",
    group: "client",
    status: "Client · Live",
        role: "Lead Developer, MC Tech",
    tagline: "$10K+ in 90 days. Zero manual fulfilment.",
    summary:
      "A digital publishing store for e-books and audiobooks: Stripe payments, a custom JavaScript audiobook preview player and protected, fully automated delivery. It processed more than $10K in its first 90 days.",
    tone: "light",
    accent: "#34c759",
    liveUrl: "https://thegardenofbecoming.com/",
    metrics: [
      { value: "$10K+", label: "Revenue in the first 90 days" },
      { value: "0", label: "Orders that needed manual fulfilment" },
      { value: "100%", label: "Digital products delivered on purchase" },
    ],
    blocks: [
      {
        kind: "steps",
        id: "how-it-works",
        eyebrow: "Fulfilment",
        title: "From checkout to download with no human in the loop.",
        steps: [
          { title: "Checkout", body: "WooCommerce checkout with a Stripe gateway." },
          { title: "Capture", body: "The Stripe payment moves the order straight into fulfilment." },
          { title: "Deliver", body: "Confirmation and delivery emails are sent automatically." },
          { title: "Protect", body: "Time-limited download links mean no permanent public file URLs." },
          { title: "Library", body: "Customers can come back and re-download anything they bought." },
        ],
      },
      {
        kind: "features",
        id: "features",
        eyebrow: "Highlights",
        title: "Commerce that runs itself.",
        items: [
          { title: "Custom audiobook preview", body: "A JavaScript player streams a controlled sample while keeping the full file protected." },
          { title: "Stripe integration", body: "Secure payment capture that reliably hands completed orders to fulfilment." },
          { title: "Protected assets", body: "Expiring download access instead of public file links." },
          { title: "Customer library", body: "Accounts let customers manage purchases and get their content back at any time." },
        ],
      },
    ],
    specs: [
      { label: "Platform", items: ["WordPress", "WooCommerce"] },
      { label: "Payments", items: ["Stripe"] },
      { label: "Custom code", items: ["JavaScript", "PHP", "CSS"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "adrf-group",
    name: "ADRF Group",
    kind: "Corporate web revamp",
    group: "client",
    status: "Client · Live",
        role: "Lead Developer, MC Tech",
    tagline: "A holding company, made legible.",
    summary:
      "A full revamp of ADRF Holding's corporate website: restructured information architecture, reusable page patterns, custom JavaScript interactions and responsive behaviour across every breakpoint.",
    tone: "light",
    accent: "#d70015",
    liveUrl: "https://adrf.com/",
    cover: {
      src: "/projects/adrf-group/home.jpg",
      alt: "ADRF Holding homepage with the headline “Let's rebuild Africa, Together!” over a mountain landscape",
      width: 1440,
      height: 900,
    },
    coverUrl: "adrf.com",
    metrics: [
      { value: "IA", label: "Navigation and content hierarchy rebuilt" },
      { value: "3", label: "Breakpoints designed and tuned" },
    ],
    blocks: [
      {
        kind: "features",
        id: "features",
        eyebrow: "What I did",
        title: "Clarity first, then craft.",
        items: [
          { title: "Information architecture", body: "Reorganised businesses, governance and resources so visitors find what they need in fewer clicks." },
          { title: "Reusable patterns", body: "Elementor Pro templates and custom CSS components that keep the content team consistent." },
          { title: "Custom interactions", body: "JavaScript enhancements and PHP theme hooks beyond what the page builder offers." },
          { title: "Responsive and fast", body: "Layouts tuned for desktop, tablet and mobile without sacrificing performance." },
        ],
      },
    ],
    specs: [
      { label: "Platform", items: ["WordPress", "Elementor Pro"] },
      { label: "Custom code", items: ["JavaScript", "PHP theme hooks", "Custom CSS"] },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tryspring",
    name: "TrySpring",
    kind: "Fintech marketing site",
    group: "client",
    status: "Client · Live",
        role: "Designer & Developer, MC Tech",
    tagline: "Powering the future of financial services.",
    summary:
      "A marketing website for a financial-services brand, with custom scroll animations, gold gradient typography, an FAQ section and copy written to make the value proposition land.",
    tone: "dark",
    accent: "#d4af37",
    liveUrl: "https://www.tryspring.io/",
    metrics: [
      { value: "Copy", label: "Messaging and content strategy written in-house" },
      { value: "Motion", label: "Custom CSS scroll animations" },
    ],
    blocks: [
      {
        kind: "features",
        id: "features",
        eyebrow: "What I did",
        title: "A premium feel, built by hand.",
        items: [
          { title: "Scroll choreography", body: "Custom CSS animations that reveal the story as visitors scroll." },
          { title: "Gold gradient type", body: "A luxury typographic treatment that stays crisp on every screen." },
          { title: "Copywriting", body: "Positioning, page copy and an FAQ written to answer objections before they're asked." },
          { title: "Responsive", body: "Mobile-first layouts that keep the polish on small screens." },
        ],
      },
    ],
    specs: [
      { label: "Platform", items: ["WordPress", "Elementor"] },
      { label: "Custom code", items: ["CSS animations", "JavaScript"] },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
