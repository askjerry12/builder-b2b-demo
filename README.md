# Builder.io B2B Demo — FlowStack

A production-quality B2B SaaS demo app built with **Next.js 14 (App Router)** and **Builder.io Visual CMS** using the **Gen 1 SDK** (`@builder.io/react`). Follows the same patterns as Builder.io's official [VCP sample app](https://github.com/BuilderIO/vcp-sample-app/).

## Quick Start

```bash
npm install
cp .env.example .env.local
# Add your Builder.io public API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connecting to Builder.io

1. Create a free account at [builder.io](https://www.builder.io)
2. Go to **Settings → Space** and copy your **Public API Key**
3. Paste it into `.env.local` as `NEXT_PUBLIC_BUILDER_API_KEY`
4. In Builder, create a **Page** model entry with URL `/`
5. The Visual Editor will load with all 12 custom components available

## Architecture

This app follows the Builder.io Gen 1 SDK patterns:

| File | Purpose |
|---|---|
| `builder-registry.ts` | Client-side component registration with `Builder.registerComponent()` and design tokens |
| `components/builder.tsx` | `RenderBuilderContent` wrapper using `BuilderComponent` + `useIsPreviewing` |
| `app/page.tsx` | Homepage — fetches content with `builder.get("page").toPromise()` |
| `app/[...page]/page.tsx` | Catch-all route for all other pages |
| `components/builder/*.tsx` | 12 custom component TSX files |

## Custom Components (12)

All registered via `Builder.registerComponent()` and available in the Visual Editor sidebar:

| Component | Description |
|---|---|
| **HeroBanner** | Hero section with headline, CTAs, background image |
| **PricingTable** | Multi-tier pricing cards with features |
| **FeatureShowcase** | Feature highlight with image left/right layout |
| **TestimonialCarousel** | Customer quotes with navigation dots |
| **LogoCloud** | Partner/client logo grid |
| **MetricsBar** | Key stats/numbers bar |
| **CTASection** | Call-to-action with dual buttons |
| **FAQAccordion** | Expandable Q&A section |
| **IntegrationGrid** | Integration cards grid |
| **AnnouncementBar** | Top banner with dismiss |
| **ComparisonTable** | Feature comparison across plans |
| **ContactForm** | Configurable contact form (visual only) |

## Design Tokens

The `builder-registry.ts` includes design tokens for:
- **Colors** — Primary, secondary, accent, surface, text, border, semantic (success/warning/error)
- **Spacing** — xs through 4xl
- **Font Family** — Sans and Mono
- **Font Size** — xs through 5xl

## Tech Stack

- Next.js 14+ (App Router)
- `@builder.io/react` (Gen 1 SDK)
- `@builder.io/sdk`
- `@builder.io/widgets`
- Tailwind CSS
- TypeScript

## Without an API Key

The app renders a polished fallback homepage using all the custom components, so it looks great even without connecting to Builder.
