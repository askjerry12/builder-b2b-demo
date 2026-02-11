# Builder.io Publish Demo — FlowStack (B2B SaaS)

A production-quality B2B SaaS demo built with **Next.js 14** and **Builder.io Publish** (Gen 1 SDK). Showcases 12 custom components, design tokens, and the full Visual Editor integration — ready for customer demos and POCs.

Follows the same patterns as Builder's official [VCP sample app](https://github.com/BuilderIO/vcp-sample-app/).

---

## Getting Started

### Prerequisites
- **Node.js** 18+ ([download](https://nodejs.org/))
- **npm** (comes with Node)
- A **Builder.io** account ([free signup](https://builder.io/signup))

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/askjerry12/builder-b2b-demo.git
cd builder-b2b-demo

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local
```

Open `.env.local` and add your Builder.io Public API Key:
```
NEXT_PUBLIC_BUILDER_API_KEY=your-public-api-key-here
```

> **Where to find your API key:** Log into [builder.io](https://builder.io) → Settings (gear icon) → scroll to "Public API Key"

```bash
# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the FlowStack homepage.

> **No API key yet?** The app renders a polished fallback homepage using all the custom components, so it looks great even without connecting to Builder.

### Connect to the Builder Visual Editor

1. In Builder, go to **Content Models** → **Page** → set **Preview URL** to `http://localhost:3000`
2. Click **Save**
3. Go to **Content** → **+ New Entry** → **Page**
4. Name it "Homepage", set URL to `/`, and click **Create Page**
5. The Visual Editor opens with your app in the iframe — all 12 custom components are in the Insert panel

---

## What's Installed

| Package | Version | Purpose |
|---|---|---|
| `next` | 14.x | React framework (App Router) |
| `react` / `react-dom` | 18.x | UI library |
| `@builder.io/react` | latest | Builder Visual CMS SDK (Gen 1) |
| `@builder.io/sdk` | latest | Builder core SDK — content fetching |
| `@builder.io/widgets` | latest | Built-in Builder widgets (accordion, carousel, etc.) |
| `tailwindcss` | 3.x | Utility-first CSS framework |
| `typescript` | 5.x | Type safety |

---

## Project Overview

### Key Files

| File | What it does |
|---|---|
| `builder-registry.ts` | **The heart of the integration.** Registers all 12 custom components with `Builder.registerComponent()` and defines design tokens (colors, spacing, fonts). This is what makes components appear in the Visual Editor. |
| `components/builder.tsx` | `RenderBuilderContent` — a client component wrapper that renders Builder content with `BuilderComponent` and handles preview mode via `useIsPreviewing()`. |
| `app/page.tsx` | Homepage route — fetches Builder content for `/` using `builder.get("page").toPromise()`. Falls back to static content if no Builder entry exists. |
| `app/[...page]/page.tsx` | Catch-all route — handles every other URL path, fetching the matching Builder page dynamically. |
| `components/builder/*.tsx` | The 12 custom React components (see below). |
| `.env.local` | Your Builder Public API Key (not committed to git). |

### How it works

1. **Developer integrates once** — set up the catch-all route, register components, deploy
2. **Content team creates freely** — use the Visual Editor to build pages by dragging in custom components, no code changes needed
3. **Content is delivered via API** — Builder stores the content, the SDK fetches and renders it at runtime

---

## Custom Components (13)

All registered in `builder-registry.ts` with full input definitions, so editors can configure every prop from the Visual Editor sidebar:

| Component | Description | Key Inputs |
|---|---|---|
| **HeroBanner** | Hero section with headline, subtitle, dual CTAs | headline, subtitle, ctaText, ctaLink, backgroundImage, alignment |
| **MetricsBar** | Stats/numbers strip | stats (list: number, label, prefix, suffix), backgroundColor |
| **FeatureShowcase** | Feature block with image + bullet points | title, description, layout (imageLeft/imageRight), bulletPoints |
| **IntegrationGrid** | Grid of integration cards | title, subtitle, integrations (list: icon, name, description, category) |
| **TestimonialCarousel** | Customer quotes with avatars | title, testimonials (list: quote, author, role, company, avatar) |
| **LogoCloud** | Partner/client logo grid | title, logos (list: name, image), columns |
| **PricingTable** | Multi-tier pricing cards | title, tiers (list: name, price, features, highlighted) |
| **ComparisonTable** | Feature comparison across plans | title, plans, features with per-plan values |
| **FAQAccordion** | Expandable Q&A section | title, subtitle, items (list: question, answer) |
| **CTASection** | Call-to-action banner | heading, description, primaryCta, secondaryCta, backgroundColor |
| **AnnouncementBar** | Dismissible top banner | message, linkText, linkUrl, backgroundColor, dismissible |
| **ContactForm** | Configurable contact form (visual only) | title, subtitle, fields (list: label, type, placeholder), submitText |
| **DataBoundCard** | Card with bindable inputs for dynamic data | title, description, imageUrl, linkUrl, linkText, category |

---

## Design Tokens

Registered in `builder-registry.ts` via `Builder.register("editor.settings", ...)`. These show up in the Visual Editor's Style tab so editors stay on-brand:

- **Colors** — Primary, Secondary, Accent, Background, Surface, Text, Muted, Border, Success, Warning, Error
- **Spacing** — xs (4px) through 4xl (64px)
- **Font Family** — Sans (Inter) and Mono
- **Font Size** — xs (12px) through 5xl (48px)

All defined as CSS variables in `app/globals.css` for easy theming.

---

## Scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Deploying

### Vercel (recommended)
1. Push to GitHub (done ✅)
2. Go to [vercel.com/new](https://vercel.com/new) → Import this repo
3. Add environment variable: `NEXT_PUBLIC_BUILDER_API_KEY`
4. Deploy — update the Builder Preview URL to your Vercel URL

### Other platforms
Works anywhere Next.js runs: Netlify, AWS Amplify, Railway, Docker, etc.

---

## Dynamic Routes with Slugs

The `/blog` section demonstrates dynamic routing with Builder Section models:

- **`app/blog/page.tsx`** — Lists all `blog-article` entries using `builder.getAll()`, displaying title, excerpt, author, date, and image
- **`app/blog/[slug]/page.tsx`** — Fetches a single blog article by its `data.slug` field using `builder.get()` with a query filter

### Setup in Builder
1. Create a **Section** model called `blog-article`
2. Add custom fields: `slug` (text, required), `title` (text), `excerpt` (long text), `author` (text), `date` (date), `image` (file)
3. Create entries and design their visual layout in the Visual Editor

---

## Section Model Integration

The layout (`app/layout.tsx`) fetches an **announcement-bar** Section model server-side and renders it above the header using the `BuilderSection` client component.

- **`components/BuilderSection.tsx`** — A lightweight client component that wraps `BuilderComponent` for rendering Section model content
- Content is fetched server-side in the layout and passed as a prop — no client-side fetch needed

### Setup in Builder
1. Create a **Section** model called `announcement-bar`
2. Design your announcement bar content in the Visual Editor
3. It will automatically appear at the top of every page

---

## Data Model Integration

The `/resources` page demonstrates fetching structured data from Builder Data models:

- **`app/resources/page.tsx`** — Fetches entries from a `resource` Data model and renders them as cards

### Setup in Builder
1. Create a **Data** model called `resource`
2. Add custom fields: `title` (text), `description` (long text), `category` (text), `url` (url), `icon` (text/emoji)
3. Create entries — they appear automatically on the `/resources` page

---

## Data Binding with Custom Components

The `DataBoundCard` component demonstrates how to create components whose inputs can be bound to API data in the Visual Editor:

- **`components/builder/DataBoundCard.tsx`** — A card component with title, description, image, link, and category inputs
- All inputs can be **statically set** or **bound to dynamic data** (e.g., from a Data model or API) using Builder's data binding UI

### Using Data Binding in Builder
1. Drag a `DataBoundCard` onto a page
2. Click any input field → click the **binding icon** (chain link)
3. Write a binding expression like `state.apiData.title` to pull from fetched API data
4. Use Builder's **Data** tab to connect an API endpoint, then bind card fields to the response

---

## Learn More

- [Builder.io Publish Docs](https://www.builder.io/c/docs/get-started-publish)
- [Custom Components Guide](https://www.builder.io/c/docs/custom-components-setup)
- [Design Tokens](https://www.builder.io/c/docs/design-tokens)
- [VCP Sample App](https://github.com/BuilderIO/vcp-sample-app/)
- [Builder.io Devtools Quickstart](https://www.builder.io/c/docs/devtools)
