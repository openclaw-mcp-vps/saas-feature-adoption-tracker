# Build Task: saas-feature-adoption-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: saas-feature-adoption-tracker
HEADLINE: Track which features drive customer retention
WHAT: Connects to analytics tools to identify which product features correlate with subscription renewals
WHY: Only 20% of SaaS features are regularly used, but companies don't know which ones matter for retention
WHO PAYS: Product managers, SaaS founders
NICHE: saas-analytics
PRICE: $$17/mo

ARCHITECTURE SPEC:
A Next.js SaaS dashboard that connects to analytics APIs (Mixpanel, Amplitude, Google Analytics) to correlate feature usage with subscription renewal data. Uses webhook integrations to track customer lifecycle events and displays retention insights through interactive charts and reports.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/dashboard/integrations/page.tsx
- app/dashboard/reports/page.tsx
- app/api/auth/[...nextauth]/route.ts
- app/api/webhooks/analytics/route.ts
- app/api/webhooks/stripe/route.ts
- app/api/integrations/mixpanel/route.ts
- app/api/integrations/amplitude/route.ts
- app/api/reports/retention/route.ts
- components/ui/feature-usage-chart.tsx
- components/ui/retention-metrics.tsx
- components/ui/integration-setup.tsx
- lib/analytics-connectors.ts
- lib/retention-calculator.ts
- lib/database.ts
- prisma/schema.prisma

DEPENDENCIES: next, react, typescript, tailwindcss, @next-auth/prisma-adapter, next-auth, prisma, @prisma/client, recharts, @lemonsqueezy/lemonsqueezy.js, stripe, mixpanel-browser, @amplitude/analytics-browser, date-fns, lucide-react, @radix-ui/react-select, @radix-ui/react-dialog, zod

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/saas-feature-adoption-tracker
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e2744-a67c-78b3-b37b-2a76e0c896d1
--------
user
# Build Task: saas-feature-adoption-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: saas-feature-adoption-tracker
H
Please fix the above errors and regenerate.