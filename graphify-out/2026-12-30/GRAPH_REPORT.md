# Graph Report - aura  (2026-12-30)

## Corpus Check
- 637 files · ~1,134,659 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2149 nodes · 5977 edges · 120 communities (109 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b07a49eb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- orders/actions.ts
- cn
- framer-motion
- notes/actions.ts
- ui/index.ts
- perfumes/actions.ts
- verifyToken
- checkout.tsx
- banners/actions.ts
- admin-perfumes-table.tsx
- admin/components/index.ts
- parsePaginationParams
- use-create-order.ts
- package.json
- react
- perfumes/route.ts
- home.tsx
- dependencies
- experience.tsx
- seasons/actions.ts
- notes/[id]/route.ts
- tags/actions.ts
- admin/types.ts
- admin-catalog-form-modals.test.tsx
- admin-perfume-form-modal.tsx
- home/actions.ts
- vitest
- designers/actions.ts
- sillages/actions.ts
- api/auth.ts
- note-perfumes.tsx
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- blog/actions.ts
- top-bar.tsx
- perfumes/schema.ts
- Aura
- image-upload.tsx
- categories-filter.tsx
- constants/index.ts
- cart/actions.ts
- Estrategia SEO de Aura
- auth-guard.tsx
- auth/actions.ts
- reviews/route.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- normalizeNoteName
- rating-summary.tsx
- designers.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- authenticateAdmin
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- perfume.tsx
- shared/components/index.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- generate-icons.mjs
- Graphify Knowledge Graph Rules
- Auth Module (JWT)
- actions.ts DB Layer
- Dont-Like Feeling Vote Icon
- Heavy Sillage Vote Icon
- Next.js Logo
- Community Votes (UserVote)
- notifications/actions.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- rating.tsx
- run.ts
- table-pagination.tsx
- zod
- formatDate
- server-only
- decants/actions.ts
- app/layout.tsx
- bottom-nav.tsx
- import-perfumes.ts
- admin-coupon-form-modal.tsx
- perfume-detail-sections.test.tsx
- useFavorites
- admin-orders-table.tsx
- database.ts
- checkout-summary.test.tsx
- perfume-box.tsx
- isPrismaError
- eslint.config.mjs
- api/perfumes.ts
- @prisma/client
- review-card.tsx
- constants/perfumes.ts
- longevities/actions.ts
- admin/layout.tsx
- perfumes/[id]/vote/route.ts
- accords.ts
- auth-cookie.ts
- lucide-react
- notes/page.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 124 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 79 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `isPrismaError()` - 63 edges
8. `cn()` - 62 edges
9. `authenticateAdmin()` - 55 edges
10. `useAuth` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Dark Mode Premium Design System` --semantically_similar_to--> `Dark Mode Premium Design System`  [INFERRED] [semantically similar]
  .opencode/agents/frontend.md → AGENTS.md
- `Server/Client Boundary Rules` --semantically_similar_to--> `No Root index.ts Rule`  [INFERRED] [semantically similar]
  .opencode/agents/reviewer.md → AGENTS.md
- `Graphify Knowledge Graph Rules` --semantically_similar_to--> `Graphify Knowledge Graph`  [INFERRED] [semantically similar]
  .agents/rules/graphify.md → AGENTS.md
- `Copilot Graphify Instructions` --semantically_similar_to--> `Graphify Knowledge Graph Rules`  [INFERRED] [semantically similar]
  .github/copilot-instructions.md → .agents/rules/graphify.md
- `Copilot Graphify Instructions` --semantically_similar_to--> `Graphify Knowledge Graph`  [INFERRED] [semantically similar]
  .github/copilot-instructions.md → AGENTS.md

## Import Cycles
- 2-file cycle: `src/modules/home/components/slider-home/index.ts -> src/modules/home/components/slider-home/slider-home.tsx -> src/modules/home/components/slider-home/index.ts`
- 4-file cycle: `src/modules/accords/components/index.ts -> src/modules/accords/components/similar-accords.tsx -> src/modules/perfumes/components/index.ts -> src/modules/perfumes/components/perfume.tsx -> src/modules/accords/components/index.ts`
- 5-file cycle: `src/modules/cart/components/cart-item.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart-item.tsx`
- 5-file cycle: `src/modules/cart/components/cart.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart.tsx`

## Hyperedges (group relationships)
- **Checkout and Order Creation Flow** — _opencode_agents_checkout_checkout, _opencode_agents_checkout_cart, _opencode_agents_checkout_orders, _opencode_agents_backend_atomic_transaction [EXTRACTED 0.90]
- **Decant Size Selection Assets** — public_images_5ml_decant_5ml, public_images_10ml_decant_10ml, public_images_decants_decant_size_option [EXTRACTED 1.00]
- **Promotional Banner Assets** — public_images_banner1_promo_banner, public_images_banner2_promo_banner, public_images_banners_promotional_banner [EXTRACTED 1.00]
- **PWA App Icon Set** — public_icons_icon_192_app_icon, public_icons_icon_512_app_icon, public_icons_icon_maskable_512_maskable_app_icon, public_icons_apple_touch_icon_apple_touch_icon, public_icons_pwa_app_branding [EXTRACTED 1.00]
- **Sillage Vote Scale Icons** — public_images_sillage_soft_sillage_vote, public_images_sillage_moderate_sillage_vote, public_images_sillage_heavy_sillage_vote, public_images_sillage_huge_sillage_vote [EXTRACTED 1.00]
- **Aura Brand Marketing Assets** — public_images_logo_svg_logo, public_images_men_png_men_segment, public_images_women_png_women_segment, public_images_night_png_night_mood, public_images_sexy_png_sexy_mood, public_images_presentation_png_presentation [INFERRED 0.85]
- **Aura Community Vote Icon Set (projection, season, time-of-day)** — public_images_projection_afable_projection_vote, public_images_projection_huge_projection_vote, public_images_projection_moderate_projection_vote, public_images_projection_strong_projection_vote, public_images_season_autumn_season_vote, public_images_season_spring_season_vote, public_images_season_summer_season_vote, public_images_season_winter_season_vote, public_images_time_of_day_day_time_of_day_vote, public_images_time_of_day_night_time_of_day_vote [INFERRED 0.85]
- **Community Voting System** — agents_community_votes, _opencode_agents_database_community_metrics, _opencode_agents_database_uservote [INFERRED 0.85]
- **Designer Brand Logo Catalog** — public_images_designers_dior_brand_logo, public_images_designers_gucci_brand_logo, public_images_designers_louis_vuitton_brand_logo, public_images_designers_tom_ford_brand_logo, public_images_designers_versace_brand_logo, public_images_designers_xerjoff_brand_logo [INFERRED 0.85]
- **Community Feeling Vote Scale** — public_images_felling_dont_like_icon, public_images_felling_hate_icon, public_images_felling_like_icon, public_images_felling_love_icon [INFERRED 0.85]
- **Projection Vote Scale (afable, huge, moderate, strong)** — public_images_projection_afable_projection_vote, public_images_projection_huge_projection_vote, public_images_projection_moderate_projection_vote, public_images_projection_strong_projection_vote [INFERRED 0.85]
- **Server vs Client State Management Split** — _opencode_agents_frontend_react_query, _opencode_agents_frontend_zustand, _opencode_agents_reviewer_state_split [INFERRED 0.85]
- **Longevity Vote Scale Icons** — public_images_longevity_weak_icon, public_images_longevity_moderate_icon, public_images_longevity_long_icon, public_images_longevity_very_long_icon [INFERRED 0.95]
- **Olfactive Notes Vocabulary Icons** — public_images_notes_esclarea_icon, public_images_notes_jasmine_icon, public_images_notes_mandarina_icon, public_images_notes_moscada_icon, public_images_notes_tabaco_icon, public_images_notes_vainilla_icon [INFERRED 0.95]
- **Season Vote Scale (autumn, spring, summer, winter)** — public_images_season_autumn_season_vote, public_images_season_spring_season_vote, public_images_season_summer_season_vote, public_images_season_winter_season_vote [INFERRED 0.95]
- **Framework and Platform Tech Badges** — public_next_svg_next_js_logo, public_vercel_svg_vercel_logo, public_next_svg_framework_concept, public_vercel_svg_deployment_platform [INFERRED 0.95]

## Communities (120 total, 8 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.15
Nodes (15): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth, User (+7 more)

### Community 1 - "orders/actions.ts"
Cohesion: 0.05
Nodes (55): zustand, AdminCouponsPage(), GET(), POST(), authenticate(), GET(), POST(), validateCouponCode() (+47 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (36): @boxicons/react, class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, EmptyState() (+28 more)

### Community 3 - "framer-motion"
Cohesion: 0.14
Nodes (17): framer-motion, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe, SliderHomeDots() (+9 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.21
Nodes (12): DELETE(), GET(), POST(), create(), getAll(), removeMany(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, CreateNoteInput (+4 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.12
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "perfumes/actions.ts"
Cohesion: 0.12
Nodes (19): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+11 more)

### Community 7 - "verifyToken"
Cohesion: 0.17
Nodes (20): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), DELETE() (+12 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.10
Nodes (34): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, SHIPPING_FEE, WHATSAPP_NUMBER, Checkout(), ContactForm(), ContactFormProps, DeliveryMethodSelector() (+26 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "admin-perfumes-table.tsx"
Cohesion: 0.20
Nodes (13): @tanstack/react-table, deletePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumesTable(), createColumns(), features, GenderFilter (+5 more)

### Community 11 - "admin/components/index.ts"
Cohesion: 0.16
Nodes (12): ASSETS, AdminAccordsManager(), AdminBrand(), AdminBrandProps, decant, perfume, {
  refreshMock,
  toastSuccessMock,
  createDesignerMock,
  updateDesignerMock,
  deleteDesignerMock,
  createAccordMock,
  updateAccordMock,
  deleteAccordMock,
  createNoteMock,
  updateNoteMock,
  deleteNoteMock,
  createDecantMock,
  updateDecantMock,
  deleteDecantMock,
}, AdminDecantsManager() (+4 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.11
Nodes (27): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+19 more)

### Community 13 - "use-create-order.ts"
Cohesion: 0.25
Nodes (5): createOrder(), getOrders(), useCreateOrder(), useOrders(), CreateOrderInput

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "react"
Cohesion: 0.09
Nodes (28): react, CartAuraPlusCard(), AnimState, CartButton(), CartButtonProps, transitions, variants, Cart() (+20 more)

### Community 16 - "perfumes/route.ts"
Cohesion: 0.13
Nodes (17): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+9 more)

### Community 17 - "home.tsx"
Cohesion: 0.19
Nodes (11): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), HomeProps, post (+3 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 22 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

### Community 23 - "admin/types.ts"
Cohesion: 0.12
Nodes (26): clsx, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminSidebar() (+18 more)

### Community 24 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.18
Nodes (17): createDecant(), updateDecant(), createNote(), deleteNote(), deleteNotes(), updateNote(), success, AdminDecantFormModal() (+9 more)

### Community 25 - "admin-perfume-form-modal.tsx"
Cohesion: 0.15
Nodes (18): createPerfume(), updatePerfume(), AdminFormSelect(), AdminFormSelectProps, options, AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors (+10 more)

### Community 26 - "home/actions.ts"
Cohesion: 0.14
Nodes (14): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, HomePage(), revalidate (+6 more)

### Community 27 - "vitest"
Cohesion: 0.06
Nodes (29): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, orders, { createPerfumeMock, updatePerfumeMock }, designers (+21 more)

### Community 28 - "designers/actions.ts"
Cohesion: 0.14
Nodes (19): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "api/auth.ts"
Cohesion: 0.14
Nodes (16): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+8 more)

### Community 31 - "note-perfumes.tsx"
Cohesion: 0.14
Nodes (11): NotePerfumes(), NotePerfumesProps, assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote (+3 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.14
Nodes (22): ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts() (+14 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "blog/actions.ts"
Cohesion: 0.14
Nodes (19): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), PageProps (+11 more)

### Community 39 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.15
Nodes (12): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumesSchema (+4 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "constants/index.ts"
Cohesion: 0.17
Nodes (16): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, SOCIAL_URLS, ROUTES, logout() (+8 more)

### Community 45 - "cart/actions.ts"
Cohesion: 0.24
Nodes (8): authenticate(), GET(), getCart(), cartInclude, CartWithItems, getUserCart(), AddCartItemInput, AddCartItemSchema

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "auth-guard.tsx"
Cohesion: 0.27
Nodes (4): metadata, metadata, AuthGuard(), { authState, push }

### Community 48 - "auth/actions.ts"
Cohesion: 0.17
Nodes (13): GET(), GET(), GET(), getGoogleAuthUrl(), getMe(), googleCallback(), sanitizeUser(), { fetchMock, signTokenMock, upsertMock } (+5 more)

### Community 49 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.14
Nodes (17): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE (+9 more)

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "normalizeNoteName"
Cohesion: 0.53
Nodes (3): main(), getNoteImagePath(), normalizeNoteName()

### Community 55 - "rating-summary.tsx"
Cohesion: 0.12
Nodes (26): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingSummary(), RatingSummaryProps (+18 more)

### Community 56 - "designers.ts"
Cohesion: 0.30
Nodes (8): updateResource(), createDesigner(), deleteDesigner(), deleteDesigners(), updateDesigner(), AdminDesignerFormModal(), columns, AdminResourceColumn

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "authenticateAdmin"
Cohesion: 0.09
Nodes (35): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+27 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.21
Nodes (12): ExplorerProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS, PerfumeGrid() (+4 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.15
Nodes (17): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+9 more)

### Community 65 - "shared/components/index.ts"
Cohesion: 0.16
Nodes (13): AdminFormModal(), AdminFormModalProps, columns, items, { refresh, toastSuccess }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps (+5 more)

### Community 66 - "Cart Module"
Cohesion: 0.33
Nodes (6): Cart Module (guest/auth), Checkout Flow, Cart Module, Orders Module, Shipping Rules, Cart Mock Frontend State

### Community 67 - "Orders Module"
Cohesion: 0.47
Nodes (6): Orders Module, Discount Coupons, discounts Module, Checkout Integration Point, Gift Cards, GiftCard Redemption Ledger

### Community 68 - "Dior Brand Logo"
Cohesion: 0.33
Nodes (6): Dior Brand Logo, Gucci Brand Logo, Louis Vuitton Brand Logo, Tom Ford Brand Logo, Versace Brand Logo, Xerjoff Brand Logo

### Community 69 - "Aura Logo (SVG)"
Cohesion: 0.47
Nodes (6): Aura Brand Identity, Aura Logo (SVG), Gender Segment Marketing Concept, Men Gender Segment Asset, Brand Presentation Asset, Women Gender Segment Asset

### Community 70 - "Longevity Community Vote Scale"
Cohesion: 0.70
Nodes (5): Longevity Level: Long Icon, Longevity Level: Moderate Icon, Longevity Community Vote Scale, Longevity Level: VeryLong Icon, Longevity Level: Weak Icon

### Community 71 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 72 - "Graphify Knowledge Graph Rules"
Cohesion: 0.67
Nodes (4): Graphify Knowledge Graph Rules, Graphify Workflow, Copilot Graphify Instructions, Graphify Knowledge Graph

### Community 73 - "Auth Module (JWT)"
Cohesion: 0.50
Nodes (4): Auth Module (JWT), Google OAuth, JWT Security Rules, Auth Module

### Community 74 - "actions.ts DB Layer"
Cohesion: 0.50
Nodes (4): actions.ts DB Layer, Atomic Transactions, ApiResult<T>, REST API

### Community 75 - "Dont-Like Feeling Vote Icon"
Cohesion: 1.00
Nodes (4): Dont-Like Feeling Vote Icon, Hate Feeling Vote Icon, Like Feeling Vote Icon, Love Feeling Vote Icon

### Community 76 - "Heavy Sillage Vote Icon"
Cohesion: 0.67
Nodes (4): Heavy Sillage Vote Icon, Huge Sillage Vote Icon, Moderate Sillage Vote Icon, Soft Sillage Vote Icon

### Community 77 - "Next.js Logo"
Cohesion: 0.50
Nodes (4): Web Framework Concept, Next.js Logo, Deployment Platform Concept, Vercel Logo

### Community 78 - "Community Votes (UserVote)"
Cohesion: 1.00
Nodes (3): Community Metrics Models, UserVote Model, Community Votes (UserVote)

### Community 79 - "notifications/actions.ts"
Cohesion: 0.21
Nodes (12): authenticate(), POST(), authenticate(), DELETE(), sendPushNotification(), EXPIRED_STATUS_CODES, NewOrderPayload, notifyAdminsOnNewOrder() (+4 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "table-pagination.tsx"
Cohesion: 0.29
Nodes (4): TablePagination(), TablePaginationProps, TableSummary(), TableSummaryProps

### Community 93 - "zod"
Cohesion: 0.14
Nodes (12): zod, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema, createSlug() (+4 more)

### Community 95 - "formatDate"
Cohesion: 0.16
Nodes (14): RELATIVE_DATE_THRESHOLD_DAYS, columns, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps (+6 more)

### Community 97 - "server-only"
Cohesion: 0.11
Nodes (19): server-only, web-push, DELETE(), GET(), PUT(), RouteParams, GET(), db (+11 more)

### Community 98 - "decants/actions.ts"
Cohesion: 0.11
Nodes (24): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+16 more)

### Community 99 - "app/layout.tsx"
Cohesion: 0.06
Nodes (45): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+37 more)

### Community 100 - "bottom-nav.tsx"
Cohesion: 0.12
Nodes (11): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname } (+3 more)

### Community 101 - "import-perfumes.ts"
Cohesion: 0.27
Nodes (10): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), CreatePerfumeSchema, ImportPerfumeSchema (+2 more)

### Community 102 - "admin-coupon-form-modal.tsx"
Cohesion: 0.21
Nodes (11): createCoupon(), deleteCoupon(), deleteCoupons(), updateCoupon(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminCouponsManager(), columns (+3 more)

### Community 103 - "perfume-detail-sections.test.tsx"
Cohesion: 0.18
Nodes (9): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges(), CollapsibleSection() (+1 more)

### Community 104 - "useFavorites"
Cohesion: 0.30
Nodes (8): addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites(), useFavorites()

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.22
Nodes (11): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding() (+3 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 110 - "checkout-summary.test.tsx"
Cohesion: 0.14
Nodes (13): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, OrderSuccessModal() (+5 more)

### Community 112 - "perfume-box.tsx"
Cohesion: 0.32
Nodes (7): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 113 - "isPrismaError"
Cohesion: 0.29
Nodes (13): isPrismaError(), create(), remove(), syncPerfumeRating(), syncReviewVoteCounts(), update(), userSelect, voteReview() (+5 more)

### Community 116 - "api/perfumes.ts"
Cohesion: 0.15
Nodes (16): API_ROUTES, getAuthHeaders(), deleteResource(), deleteResources(), requestDelete(), requestResource(), fetchMock, deleteDecant() (+8 more)

### Community 119 - "@prisma/client"
Cohesion: 0.13
Nodes (13): @prisma/client, getActiveBanners(), getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, getTags(), getActiveVibes() (+5 more)

### Community 120 - "review-card.tsx"
Cohesion: 0.11
Nodes (21): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+13 more)

### Community 122 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 123 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 125 - "admin/layout.tsx"
Cohesion: 0.33
Nodes (5): react-hot-toast, AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "accords.ts"
Cohesion: 0.24
Nodes (9): createAccord(), deleteAccord(), deleteAccords(), getAccords(), updateAccord(), createResource(), useAccords(), AdminAccordFormModal() (+1 more)

### Community 129 - "auth-cookie.ts"
Cohesion: 0.24
Nodes (10): POST(), { loginMock }, POST(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie(), setAuthSessionCookie() (+2 more)

### Community 130 - "lucide-react"
Cohesion: 0.10
Nodes (30): lucide-react, metadata, OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+22 more)

### Community 142 - "notes/page.tsx"
Cohesion: 0.67
Nodes (3): AdminNotesPage(), toAdminNoteRows(), getAdminList()

## Knowledge Gaps
- **541 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+536 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 599 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `orders/actions.ts`, `cn`, `framer-motion`, `lucide-react`, `ui/index.ts`, `perfumes/actions.ts`, `checkout.tsx`, `admin-perfumes-table.tsx`, `admin/components/index.ts`, `package.json`, `home.tsx`, `experience.tsx`, `admin/types.ts`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `home/actions.ts`, `vitest`, `api/auth.ts`, `note-perfumes.tsx`, `admin-dashboard.tsx`, `blog/[slug]/opengraph-image.tsx`, `blog/actions.ts`, `top-bar.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `constants/index.ts`, `auth-guard.tsx`, `rating-summary.tsx`, `designers.ts`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `rating.tsx`, `table-pagination.tsx`, `formatDate`, `app/layout.tsx`, `bottom-nav.tsx`, `admin-coupon-form-modal.tsx`, `perfume-detail-sections.test.tsx`, `useFavorites`, `admin-orders-table.tsx`, `checkout-summary.test.tsx`, `perfume-box.tsx`, `review-card.tsx`, `admin/layout.tsx`, `accords.ts`?**
  _High betweenness centrality (0.254) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `orders/actions.ts`, `lucide-react`, `framer-motion`, `notes/actions.ts`, `perfumes/actions.ts`, `banners/actions.ts`, `admin-perfumes-table.tsx`, `package.json`, `home.tsx`, `experience.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `home/actions.ts`, `designers/actions.ts`, `sillages/actions.ts`, `note-perfumes.tsx`, `perfumes/schema.ts`, `categories-filter.tsx`, `cart/actions.ts`, `auth/actions.ts`, `perfumes/page.tsx`, `seed.ts`, `rating-summary.tsx`, `designers.ts`, `authenticateAdmin`, `PerfumeCard`, `notifications/actions.ts`, `formatDate`, `server-only`, `decants/actions.ts`, `app/layout.tsx`, `import-perfumes.ts`, `admin-orders-table.tsx`, `database.ts`, `isPrismaError`, `api/perfumes.ts`, `constants/perfumes.ts`, `longevities/actions.ts`, `accords.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth-cookie.ts`, `orders/actions.ts`, `framer-motion`, `notes/actions.ts`, `lucide-react`, `perfumes/actions.ts`, `ui/index.ts`, `checkout.tsx`, `cn`, `admin/components/index.ts`, `parsePaginationParams`, `package.json`, `react`, `perfumes/route.ts`, `home.tsx`, `experience.tsx`, `admin/types.ts`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `home/actions.ts`, `designers/actions.ts`, `api/auth.ts`, `note-perfumes.tsx`, `admin-dashboard.tsx`, `blog/[slug]/opengraph-image.tsx`, `top-bar.tsx`, `perfumes/schema.ts`, `image-upload.tsx`, `categories-filter.tsx`, `constants/index.ts`, `auth-guard.tsx`, `auth/actions.ts`, `normalizeNoteName`, `rating-summary.tsx`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `rating.tsx`, `table-pagination.tsx`, `formatDate`, `decants/actions.ts`, `app/layout.tsx`, `bottom-nav.tsx`, `import-perfumes.ts`, `admin-coupon-form-modal.tsx`, `perfume-detail-sections.test.tsx`, `useFavorites`, `checkout-summary.test.tsx`, `perfume-box.tsx`, `api/perfumes.ts`, `review-card.tsx`, `admin/layout.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _541 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAuth` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Should `orders/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05427905427905428 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.062409288824383166 - nodes in this community are weakly interconnected._