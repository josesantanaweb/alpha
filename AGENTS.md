<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Commands

| Command                      | Purpose                                                  |
| ---------------------------- | -------------------------------------------------------- |
| `pnpm dev`                   | Dev server on :3000                                      |
| `pnpm build`                 | Prisma generate + production build + TypeScript          |
| `pnpm lint`                  | ESLint — next/core-web-vitals + typescript + prettier    |
| `pnpm test:run`              | Vitest unit and component tests                          |
| `pnpm test:e2e`              | Playwright E2E with Docker + Testcontainers              |
| `pnpm prisma:db:push`        | Sync Prisma schema → local PostgreSQL during development |
| `pnpm prisma:migrate`        | Create a development migration                           |
| `pnpm prisma:migrate:deploy` | Apply existing migrations                                |
| `pnpm prisma:seed`           | Seed the DB (requires `DATABASE_URL` in `.env`)          |

> E2E requires Docker and Chromium (`pnpm exec playwright install chromium`). No CI/CD workflows.

---

## Project: Aura

**Aura** is a premium perfume e-commerce store built on **Next.js 16 App Router**.  
Language: TypeScript 5 (strict). Package manager: **pnpm**.

---

## Architecture

### Module pattern — vertical slices (`src/modules/<name>/`)

Every feature domain lives in its own folder. The internal structure is:

```
src/modules/<name>/
  actions.ts        ← server-side DB logic, returns ApiResult<T>
  schema.ts         ← Zod validation schemas
  types.ts          ← domain-specific TypeScript types and const enums
  store.ts          ← Zustand store (only if the module needs client-local state)
  hooks/            ← React Query wrappers (one file per query/mutation)
  components/       ← domain-specific React components
  components/index.ts  ← barrel re-export for components (Avoid root index.ts to prevent mixing client/server)
```

### Existing modules

| Module               | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `auth`               | JWT login / register / Google OAuth                              |
| `perfumes`           | Perfume catalog CRUD, detail page, filtering                     |
| `designers`          | Brand / maison management                                        |
| `accords`            | Accord taxonomy and similarity results                           |
| `notes`              | Olfactive notes and note-based perfume discovery                 |
| `tags`               | Tag taxonomy                                                     |
| `decants`            | Decant sizes and pricing per perfume                             |
| `supplies`           | Supply inventory, purchases, consumption, adjustments, and costs |
| `procurement`        | Purchase wishlist, supplier orders, tracking, and inventory reception |
| `pricing-calculator` | Bottle/decant pricing simulator and protected catalog updates    |
| `banners`            | Home promotional banners                                         |
| `vibes`              | Mood/vibe categories                                             |
| `home`               | Home page data assembly                                          |
| `explorer`           | Search, filter, sort catalog                                     |
| `favorites`          | User ↔ Perfume many-to-many favorites                            |
| `cart`               | Guest + authenticated cart (Zustand + backend sync)              |
| `checkout`           | Order creation flow                                              |
| `coupons`            | Percentage/fixed coupons, admin CRUD, checkout redemption        |
| `orders`             | Order history, detail, and admin listing                         |
| `reviews`            | Star ratings and review comments                                 |
| `feelings`           | Community vote: love / like / dislike / hate                     |
| `longevities`        | Community vote: longevity (weak → veryLong)                      |
| `sillages`           | Community vote: sillage projection (soft → huge)                 |
| `seasons`            | Community vote: season (winter / spring / summer / autumn)       |
| `blog`               | Blog / editorial posts exposed under `/api/posts`                |
| `admin`              | Dashboard and admin catalog/order/inventory UI                   |
| `notifications`      | Web Push subscriptions and admin notification activation         |
| `uploads`            | Image upload utility                                             |
| `account`            | User profile and settings                                        |
| `shared`             | Generic infrastructure (see below)                               |

### Shared infrastructure (`src/modules/shared/`)

```
shared/
  components/
    ui/          ← primitives and reusable controls: Button, Input, SearchInput, Rating
    layout/      ← AppLayout, Header, BottomNav
    navigation/  ← Breadcrumbs, BackButton
    feedback/    ← EmptyState, CollapsibleSection
    table/       ← TablePagination, TableSummary
    providers/   ← QueryProvider
    seo/         ← JsonLd, OgImageCard
  hooks/        ← technical hooks: useDebounce, useIntersectionObserver
  stores/       ← global UI state: useUIStore (drawer, modal open/close)
  types/        ← global TypeScript types: ApiResult<T>, PaginationParams
  utils/        ← cn() utility (clsx + tailwind-merge)
```

### Data flow

```
[Page / Server Component]
    └─ calls module actions.ts  ←→  Prisma (@/lib/db)

[Client Component]
    └─ React Query hook (modules/<name>/hooks/)
          └─ fetch wrapper (src/lib/api/)
                └─ Next.js API route (src/app/api/<name>/route.ts)
                      └─ module actions.ts  ←→  Prisma
```

- **`@/lib/db.ts`** — exports a **Prisma singleton** using `@prisma/adapter-pg`. Import only from `actions.ts`.
- **Never** call `db` directly from React components or hooks.
- Server Actions must begin with `import 'server-only';`.

### Key directories

```
src/
  app/
    api/<name>/route.ts   ← REST endpoints (ApiResult shape)
    (routes)/page.tsx     ← thin page shells delegating to modules
  modules/                ← all feature slices
  lib/
    db.ts                 ← Prisma singleton
    api/                  ← client-side fetch helpers
```

### Path alias

```
@/* → ./src/*
```

---

## Tech Stack

| Layer          | Technology                                                                |
| -------------- | ------------------------------------------------------------------------- |
| Framework      | Next.js 16 (App Router), React 19                                         |
| Language       | TypeScript 5 — strict mode                                                |
| Database       | PostgreSQL via Prisma 7 (`@prisma/adapter-pg`)                            |
| Styling        | Tailwind CSS v4 (PostCSS plugin)                                          |
| State — server | @tanstack/react-query v5                                                  |
| State — client | Zustand                                                                   |
| Validation     | Zod                                                                       |
| Animation      | Framer Motion                                                             |
| Icons          | Lucide React                                                              |
| Linting        | ESLint (next/core-web-vitals + typescript + prettier)                     |
| Formatting     | Prettier — semicolons, double quotes, trailing commas, tailwindcss plugin |

---

## Design System

Dark-mode premium theme:

| Token           | Value                         |
| --------------- | ----------------------------- |
| Background      | `#0B0B0E`                     |
| Surface / Cards | `#1E1E24` with subtle borders |
| Accent          | `#D4AF37` (gold / amber)      |
| Text primary    | White / near-white            |
| Text secondary  | `#A0A0A8`                     |

Use `cn()` (from `@/modules/shared/utils`) for conditional class merging.

---

## Conventions

### General

- **User-facing text and error strings → Spanish.**
- All Prisma calls go through `actions.ts` — never from components or hooks.
- `ApiResult<T>` shape for every API response and server action:
  ```ts
  { success: boolean; status: number; data?: T; message?: string; errors?: Record<string, string[]> }
  ```
- New features follow: `modules/<name>/` → `app/api/<name>/route.ts` → hooks → components.
- **NEVER use a root `index.ts` in modules.** This prevents accidentally mixing server actions (`actions.ts`) with client components, which breaks Next.js App Router builds. Use barrel exports only in subdirectories (e.g., `components/index.ts`, `hooks/index.ts`, `utils/index.ts`) and import from them explicitly.
- **Constants live in the `constants` folder.** Do not define magic numbers or literals inline where they are used; move them to `src/constants/` (re-exported from `@/constants`) and import them.
- **Utils live in their own util file.** Utility functions (formatting, helpers, etc.) must NOT be declared in the same file where they are used. Put them in a `utils/` subdirectory (e.g., `modules/shared/utils/` or `modules/<name>/utils/`) and import them from there.

### Component file naming — kebab-case

**Component files use kebab-case** (e.g., `account-header.tsx`, `account-menu-item.tsx`, `social-links.tsx`) instead of PascalCase.

- File names are lowercase, hyphen-separated kebab-case. No PascalCase file names for components.
- The **exported component name stays PascalCase** (e.g., `export const AccountHeader = ...`).
- Component-specific render files that only render one component still follow this pattern (`account-page.tsx`).
- Barrel imports/exports reference the kebab-case file path verbatim.
- This is a **progressive migration**: existing PascalCase component files (e.g., `AccountHeader.tsx`) will be renamed to kebab-case over time. New components must use kebab-case from the start.

### Enum Convention — UPPERCASE everywhere

**All enum values MUST be UPPERCASE** across Prisma, Zod, actions, and frontend.

#### Frontend (types.ts) — const object + type union

```ts
export const DeliveryMethod = {
  DELIVERY: "DELIVERY",
  PICKUP: "PICKUP",
} as const;

export type DeliveryMethod = (typeof DeliveryMethod)[keyof typeof DeliveryMethod];
```

Import as a value (not `import type`):

```ts
import { DeliveryMethod } from "../types";
isActive={value === DeliveryMethod.DELIVERY}
```

#### Backend — Zod enum

```ts
export const DeliveryMethodEnum = z.enum(["DELIVERY", "PICKUP"]);
```

#### Prisma schema

```prisma
enum DeliveryMethod { DELIVERY  PICKUP }
enum Currency       { VES       USD }
enum PaymentMethod  { MOBILE_PAYMENT  BINANCE  ZINLI  CASH }
enum OrderStatus    { PENDING  CONFIRMED  SHIPPED  DELIVERED  CANCELLED }
enum PerfumeType    { ARABIC  DESIGNER  NICHE }
enum Gender         { MALE  FEMALE  UNISEX }
enum NoteStage      { TOP  HEART  BASE }
```

#### ❌ NEVER lowercase

`"delivery"`, `"pickup"`, `"ves"`, `"usd"`, `"mobile_payment"`, `"pago_movil"`, `"efectivo"`

#### ✅ Always UPPERCASE

`"DELIVERY"`, `"PICKUP"`, `"VES"`, `"USD"`, `"MOBILE_PAYMENT"`, `"BINANCE"`, `"ZINLI"`, `"CASH"`

---

## Designers

- The home visibility field and the admin table toggle use the shared `Switch` component; table changes call `updateDesigner` and restore the previous state on failure.
- Designer logos accept a custom Cloudinary image; otherwise use `getDesignerImagePath(name)` → `/images/designers/<slug>.svg`.
- Create and update actions persist the local fallback, and logo views also derive it for legacy records without an image.

## Perfumes

- `Perfume.isPublished` defaults to `true`; the admin table uses the shared `Switch` to publish or unpublish through `updatePerfume` and restores the previous state on failure.
- Public catalog, detail, recommendation, favorite, best-selling, and sitemap queries only include published perfumes. Admin listings retain both states.
- The admin inventory column reuses `QuantityStepper` to update `stock` directly through `updatePerfume`, including rapid consecutive changes. Admin row actions open a read-only detail modal with scalar fields, accords, notes, decants, rating, and timestamps.
- Import JSON accepts an optional `sourceUrl`. When `image` is omitted, `pnpm import:perfumes` downloads the transparent `dark` WebP bottle from Fragrantica, saves it under `public/images/perfumes/<slug>.webp`, and persists the local path before the database transaction.

## Favorites Module

- Stored in DB via `User ↔ Perfume` many-to-many `@relation("FavoritePerfumes")`.
- `src/modules/favorites/actions.ts` — `create()`, `remove()`, `getUserFavorites()`, `getByIds()`.
- `src/app/api/favorites/route.ts` — GET / POST / DELETE, all require Bearer token.
- `src/modules/favorites/hooks/use-favorites.ts` — optimistic updates via `useMutation`.
- Returns: `{ ids, perfumes, ready, add, remove, toggle, isFavorite }`.
- Unauthenticated `toggle/add/remove` → redirect to `/login`.

---

## Community Votes (UserVote)

Votes are deduplicated per `(userId, perfumeId, category)`. Categories:

| category     | fields                                 |
| ------------ | -------------------------------------- |
| `season`     | `winter`, `spring`, `summer`, `autumn` |
| `timeOfDay`  | `day`, `night`                         |
| `longevity`  | `weak`, `moderate`, `long`, `veryLong` |
| `sillage`    | `soft`, `moderate`, `heavy`, `huge`    |
| `projection` | `soft`, `moderate`, `heavy`, `huge`    |
| `feeling`    | `love`, `like`, `dislike`, `hate`      |

---

## Cart

- Guest cart: Zustand persisted under `aura_guest_cart`.
- Login, register, and Google OAuth merge guest items through `POST /api/cart/add`.
- Authenticated cart reads `GET /api/cart`; if the server cart is empty, the UI retains local items.
- Quantity and removal mutations after login still update the local store; continuous backend sync is pending.
- `CartItem` supports both full-bottle (`perfumeId` only) and decant (`perfumeId + decantId`).

---

## Orders

Enum chain: `PENDING → CONFIRMED → SHIPPED → DELIVERED` (or `CANCELLED`).  
Fields: `deliveryMethod`, `currency`, `paymentMethod`, `contactName/Email/Phone`, `city`, `address`, `subtotal`, `discount`, `shipping`, `total`.  
Order creation validates current prices and stock, then uses a Prisma transaction to consume the coupon, create order + items, decrement stock, and clear the server cart. Admin status updates are pending; there is no `PUT /api/orders/[id]/status` route.

---

## Coupons

- `Coupon` supports `PERCENTAGE` and `FIXED` discounts, minimum purchase, expiration, usage limits, and active state.
- Admin CRUD lives at `/admin/coupons`; API mutations require an authenticated `ADMIN` user.
- `POST /api/coupons/validate` validates a code against the products total after perfume discounts.
- Checkout submits only the coupon code. Order creation revalidates eligibility, calculates the discount, and increments `usedCount` atomically.
- Orders store `couponId`, `couponCode`, and `couponDiscount` for historical totals.

---

## Reviews

- One review per `(userId, perfumeId)` — enforced by `@@unique`.
- Creating/editing/deleting a review must recalculate `perfume.rating` and `perfume.reviewCount`.
- Review has: `title?`, `comment` (Text), `rating` (Int 1–5).
- `POST /api/reviews/[id]/vote` toggles helpful/not-helpful votes and synchronizes review counters.
- Only the author can update or delete a review; creating one requires authentication.

---

## Supplies

- Admin UI lives at `/admin/supplies`; all supply API routes require `ADMIN`.
- Movements support `PURCHASE`, `CONSUMPTION`, `ADJUSTMENT`, and `RETURN` with transactional stock updates.
- Purchases accept package quantity + exact `totalCost`; derive `unitCost = totalCost / quantity` before weighted-average costing. Legacy `unitCost` input remains supported. Consumption validates available stock.
- Supply create/edit forms do not edit unit cost manually: new supplies start at 0, edits preserve the current average, and purchases update it. Default `minStock` is 1.
- Supply categories include `STICKERS` (Pegatinas) alongside bottles, gloves, syringes, boxes, bags, and other supplies.
- The supply table exposes IDs with shared admin typography, category/status/stock filters, filtered multi-select, and confirmed single/bulk deletion. Active supplies with history must be deactivated first; deleting inactive supplies permanently removes their movements in the same transaction.
- Supplies have an optional custom Cloudinary image; otherwise use `getSupplyImagePath(name)` → `/images/supplies/<slug>.png` and show the shared fallback when the file is missing.

---

## Procurement

- Admin UI lives at `/admin/procurement`; all purchase API routes require `ADMIN`.
- `PurchaseOrder` groups `PurchaseOrderItem` lines through `WISHLIST`, `PLANNED`, `ORDERED`, `IN_TRANSIT`, `PARTIALLY_RECEIVED`, `RECEIVED`, or `CANCELLED`.
- Only ideas, planned purchases, and cancelled purchases without receipts can be deleted. Lines with received quantities cannot be edited or cancelled.
- Procurement only tracks perfumes pending catalog entry; supply purchasing stays in `supplies`.
- Each new purchase contains exactly one perfume and one unit. Legacy purchases may retain multiple lines and quantities for compatible reception.
- Purchase images match the admin perfume table: 44px, `object-contain`, the same surface/border, and `Boxes` fallback.
- Reception accepts exact line totals, including allocated shipping, and does not require a `perfumeId`. Cataloged lines increment perfume stock in the same serializable transaction.
- Received lines without `perfumeId` show «Añadir al catálogo». `POST /api/procurement/[id]/catalog` reuses perfume validation and `createPerfumeRecord` to create, link, and set the received stock atomically.
- The shared perfume form prefills the purchase name, image, and received stock, and allows creating a missing designer before cataloging.
- Purchase items accept a custom Cloudinary image; otherwise use the linked catalog image or `getPerfumeImagePath(name)` → `/images/perfumes/<slug>.webp` and show the shared fallback when the file is missing.

## Pricing calculator

- Pure calculations live in `src/modules/pricing-calculator/utils/calculate-pricing.ts`; margin means `(price - cost) / price`.
- Decant allocations must total 100% of usable ml after wastage; each decant has an independent suggested or overridden price.
- `POST /api/pricing-calculator/apply` requires `ADMIN`, Zod validation, and decants owned by the selected perfume.
- Catalog updates are explicit and transactional. Calculation history has a typed contract but no Prisma table yet.

---

## Uploads and notifications

- `POST /api/uploads` requires `ADMIN`, accepts multipart `images` plus optional `prefix`, and stores images in Cloudinary.
- Push subscribe/unsubscribe routes require Bearer auth; new orders notify subscribed admins.

---

## Auth

- JWT-based (access token in Authorization header), signed with `AUTH_SECRET`; default expiration is 1 hour via `AUTH_TOKEN_EXPIRATION`.
- Google OAuth via `googleId` field on User.
- Password field is null for Google users.
- `AdminGuard` protects `/admin`: guests go to `/login?redirect=admin`, `USER` goes home, and `ADMIN` renders the dashboard.
- Login supports allowlisted `admin` and `checkout` destinations; admins default to `/admin`, while checkout takes priority.
- Admin mutations use `authenticateAdmin`; shared admin API helpers attach the stored bearer token.
- Login, register, and Google OAuth set the `aura_session` HttpOnly cookie; logout clears it.
- The async admin layout reads that cookie, verifies the JWT, and checks the database role before rendering admin data.
- Pending: refresh tokens, password reset flow, and email verification.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:

- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
