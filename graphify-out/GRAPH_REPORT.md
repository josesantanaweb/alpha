# Graph Report - aura  (2026-12-28)

## Corpus Check
- 631 files · ~1,133,914 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2135 nodes · 5942 edges · 115 communities (104 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9abd3c3a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- discount-code-form.tsx
- react
- slider-home.test.tsx
- admin-bulk-delete.ts
- ui/index.ts
- accords/actions.ts
- verifyToken
- checkout.tsx
- banners/actions.ts
- bottom-nav.tsx
- admin/components/index.ts
- parsePaginationParams
- import-perfumes.ts
- package.json
- cart.tsx
- home/actions.ts
- ROUTES
- dependencies
- experience.tsx
- seasons/actions.ts
- constants/index.ts
- tags/actions.ts
- admin/types.ts
- admin-decant-form-modal.tsx
- types/index.ts
- orders/actions.ts
- zod
- admin-coupon-form-modal.tsx
- isPrismaError
- auth/components/index.ts
- perfumes/types.ts
- compilerOptions
- devDependencies
- lucide-react
- blog/actions.ts
- caveman/SKILL.md
- caveman-commit
- authenticateAdmin
- formatDate
- perfumes/schema.ts
- Aura
- designers/actions.ts
- categories-filter.tsx
- config.ts
- admin-perfume-notes-field.tsx
- Estrategia SEO de Aura
- notes/[id]/route.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- rating-summary.tsx
- auth-guard.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- admin-auth.ts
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
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- app/layout.tsx
- run.ts
- @prisma/client
- constants/perfumes.ts
- admin-perfume-form-modal.test.tsx
- admin-perfumes-table.tsx
- feelings/actions.ts
- decants/[id]/route.ts
- notes/actions.ts
- api/auth.ts
- useFavorites
- notes/page.tsx
- admin-navbar-components.test.tsx
- reviews/actions.ts
- admin-orders-table.tsx
- database.ts
- note-perfumes.tsx
- find-your-vibe.test.tsx
- eslint.config.mjs
- accords.ts
- use-posts.ts
- table-pagination.tsx
- perfumes/actions.ts
- cart-item.tsx
- vitest
- auth/actions.ts
- orders.tsx
- notes.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 120 edges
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

## Communities (115 total, 7 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.14
Nodes (16): authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User, item (+8 more)

### Community 1 - "discount-code-form.tsx"
Cohesion: 0.07
Nodes (38): zustand, validateCouponCode(), createOrder(), DiscountCodeForm(), DiscountCodeFormProps, GuestCartStore, useCartStore, CartProduct (+30 more)

### Community 2 - "react"
Cohesion: 0.07
Nodes (37): @boxicons/react, class-variance-authority, date-fns, react, react-day-picker, tailwind-merge, CartAuraPlusCard(), SliderHomeSlideProps (+29 more)

### Community 3 - "slider-home.test.tsx"
Cohesion: 0.27
Nodes (9): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHome(), SliderHomeProps, slideVariants, banners (+1 more)

### Community 4 - "admin-bulk-delete.ts"
Cohesion: 0.18
Nodes (15): DELETE(), GET(), POST(), DELETE(), GET(), POST(), handleAdminBulkDelete(), RemoveMany (+7 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "accords/actions.ts"
Cohesion: 0.20
Nodes (15): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+7 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (21): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET(), authenticate() (+13 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.13
Nodes (29): ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps (+21 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "bottom-nav.tsx"
Cohesion: 0.10
Nodes (17): AppLayout(), { layoutState }, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS (+9 more)

### Community 11 - "admin/components/index.ts"
Cohesion: 0.14
Nodes (14): AdminDecantsPage(), deleteDesigners(), AdminAccordsManager(), decant, perfume, {
  refreshMock,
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
}, AdminDecantsManager(), AdminDesignersManager() (+6 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 13 - "import-perfumes.ts"
Cohesion: 0.27
Nodes (10): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), CreatePerfumeSchema, ImportPerfumeSchema (+2 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jose (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.12
Nodes (20): metadata, getCart(), AnimState, CartButton(), CartButtonProps, transitions, variants, Cart() (+12 more)

### Community 16 - "home/actions.ts"
Cohesion: 0.16
Nodes (11): ExplorerPage(), PageProps, HomePage(), revalidate, Explorer(), ExplorerProps, { push, toggleLike }, getHomePageData() (+3 more)

### Community 17 - "ROUTES"
Cohesion: 0.26
Nodes (9): ROUTES, AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post (+1 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+16 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.17
Nodes (15): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, logout(), user (+7 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "admin/types.ts"
Cohesion: 0.17
Nodes (20): clsx, AdminBrand(), AdminBrandProps, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem() (+12 more)

### Community 24 - "admin-decant-form-modal.tsx"
Cohesion: 0.15
Nodes (16): createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, columns, AdminFormSelect(), AdminFormSelectProps, options (+8 more)

### Community 25 - "types/index.ts"
Cohesion: 0.16
Nodes (15): API_ROUTES, getAuthHeaders(), requestDelete(), createPerfume(), getPerfumes(), GetPerfumesParams, updatePerfume(), UploadedImage (+7 more)

### Community 26 - "orders/actions.ts"
Cohesion: 0.18
Nodes (12): authenticate(), GET(), POST(), GET(), db, createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP (+4 more)

### Community 27 - "zod"
Cohesion: 0.15
Nodes (16): zod, DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update() (+8 more)

### Community 28 - "admin-coupon-form-modal.tsx"
Cohesion: 0.19
Nodes (19): createCoupon(), updateCoupon(), createResource(), requestResource(), updateResource(), createDesigner(), updateDesigner(), createNote() (+11 more)

### Community 29 - "isPrismaError"
Cohesion: 0.24
Nodes (12): DELETE(), GET(), PUT(), RouteParams, isPrismaError(), getOne(), remove(), update() (+4 more)

### Community 30 - "auth/components/index.ts"
Cohesion: 0.20
Nodes (7): initialize(), AdminGuard(), { authState, replace }, AuthInitializer(), GuestGuard(), { authState, push }, Login()

### Community 31 - "perfumes/types.ts"
Cohesion: 0.14
Nodes (16): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+8 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.14
Nodes (24): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+16 more)

### Community 35 - "blog/actions.ts"
Cohesion: 0.07
Nodes (35): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), GET(), RouteParams (+27 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "authenticateAdmin"
Cohesion: 0.18
Nodes (20): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+12 more)

### Community 39 - "formatDate"
Cohesion: 0.11
Nodes (17): post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+9 more)

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.15
Nodes (12): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumesSchema (+4 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "designers/actions.ts"
Cohesion: 0.08
Nodes (28): cloudinary, AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, POST(), getAdminList() (+20 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "config.ts"
Cohesion: 0.29
Nodes (6): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 45 - "admin-perfume-notes-field.tsx"
Cohesion: 0.38
Nodes (6): AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField(), AdminPerfumeNotesFieldProps, STAGES, AdminPerfumeNoteAssignment

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 49 - "notes/[id]/route.ts"
Cohesion: 0.38
Nodes (6): DELETE(), GET(), PUT(), RouteParams, getOne(), remove()

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.30
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), AdminPerfume

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 55 - "rating-summary.tsx"
Cohesion: 0.06
Nodes (48): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), HelpfulButton(), HelpfulButtonProps (+40 more)

### Community 56 - "auth-guard.tsx"
Cohesion: 0.38
Nodes (3): metadata, AuthGuard(), { authState, push }

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "admin-auth.ts"
Cohesion: 0.15
Nodes (15): server-only, web-push, authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification() (+7 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.11
Nodes (23): framer-motion, HomeProps, NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+15 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.09
Nodes (24): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, toCartProduct(), AboutPerfume(), AboutPerfumeProps, Experience() (+16 more)

### Community 65 - "shared/components/index.ts"
Cohesion: 0.14
Nodes (15): deleteCoupon(), deleteCoupons(), AdminCouponsManager(), columns, columns, items, { refresh }, AdminResourceDeleteModal() (+7 more)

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

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "@prisma/client"
Cohesion: 0.17
Nodes (8): @prisma/client, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), DecantWithPerfume, useTags(), useVibes()

### Community 92 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 93 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume

### Community 96 - "admin-perfumes-table.tsx"
Cohesion: 0.09
Nodes (31): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES (+23 more)

### Community 97 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 98 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 101 - "notes/actions.ts"
Cohesion: 0.29
Nodes (10): DELETE(), GET(), POST(), create(), getAll(), removeMany(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, update() (+2 more)

### Community 103 - "api/auth.ts"
Cohesion: 0.19
Nodes (13): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), Register() (+5 more)

### Community 104 - "useFavorites"
Cohesion: 0.23
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 105 - "notes/page.tsx"
Cohesion: 0.67
Nodes (3): AdminNotesPage(), toAdminNoteRows(), getAdminList()

### Community 106 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (11): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar() (+3 more)

### Community 107 - "reviews/actions.ts"
Cohesion: 0.13
Nodes (25): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, authenticate() (+17 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.18
Nodes (13): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+5 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 111 - "note-perfumes.tsx"
Cohesion: 0.12
Nodes (14): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps, assignment, note (+6 more)

### Community 114 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 116 - "accords.ts"
Cohesion: 0.16
Nodes (15): createAccord(), deleteAccord(), deleteAccords(), getAccords(), updateAccord(), deleteResource(), deleteDecant(), deleteDesigner() (+7 more)

### Community 119 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 120 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 121 - "perfumes/actions.ts"
Cohesion: 0.11
Nodes (26): DELETE(), GET(), PUT(), RouteParams, authenticate(), GET(), POST(), VALID_CATEGORIES (+18 more)

### Community 124 - "cart-item.tsx"
Cohesion: 0.11
Nodes (19): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, CartItemData, CheckoutOrderSummary() (+11 more)

### Community 125 - "vitest"
Cohesion: 0.08
Nodes (19): @testing-library/react, @testing-library/user-event, vitest, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, { deletePerfumeMock }, perfume, orders, { pathname, push } (+11 more)

### Community 129 - "auth/actions.ts"
Cohesion: 0.09
Nodes (27): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, GET(), GET(), POST(), { loginMock }, POST() (+19 more)

### Community 130 - "orders.tsx"
Cohesion: 0.08
Nodes (29): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+21 more)

### Community 142 - "notes.ts"
Cohesion: 0.15
Nodes (12): deleteResources(), fetchMock, deleteDecants(), deleteNote(), deleteNotes(), columns, AdminNoteRow, CreateNoteInput (+4 more)

## Knowledge Gaps
- **536 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+531 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 594 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `auth/actions.ts`, `discount-code-form.tsx`, `slider-home.test.tsx`, `orders.tsx`, `ui/index.ts`, `checkout.tsx`, `bottom-nav.tsx`, `admin/components/index.ts`, `package.json`, `cart.tsx`, `home/actions.ts`, `notes.ts`, `ROUTES`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `admin-decant-form-modal.tsx`, `types/index.ts`, `admin-coupon-form-modal.tsx`, `auth/components/index.ts`, `perfumes/types.ts`, `lucide-react`, `blog/actions.ts`, `formatDate`, `designers/actions.ts`, `categories-filter.tsx`, `admin-perfume-notes-field.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `app/layout.tsx`, `admin-perfumes-table.tsx`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `note-perfumes.tsx`, `use-debounce.ts`, `find-your-vibe.test.tsx`, `accords.ts`, `table-pagination.tsx`, `cart-item.tsx`, `vitest`?**
  _High betweenness centrality (0.246) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `auth/actions.ts`, `discount-code-form.tsx`, `slider-home.test.tsx`, `react`, `orders.tsx`, `accords/actions.ts`, `verifyToken`, `banners/actions.ts`, `admin/components/index.ts`, `import-perfumes.ts`, `package.json`, `notes.ts`, `home/actions.ts`, `ROUTES`, `experience.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `admin-decant-form-modal.tsx`, `types/index.ts`, `orders/actions.ts`, `zod`, `admin-coupon-form-modal.tsx`, `isPrismaError`, `perfumes/types.ts`, `blog/actions.ts`, `formatDate`, `perfumes/schema.ts`, `designers/actions.ts`, `categories-filter.tsx`, `admin-perfume-notes-field.tsx`, `seed.ts`, `rating-summary.tsx`, `admin-auth.ts`, `PerfumeCard`, `app/layout.tsx`, `constants/perfumes.ts`, `admin-perfumes-table.tsx`, `feelings/actions.ts`, `notes/actions.ts`, `reviews/actions.ts`, `admin-orders-table.tsx`, `database.ts`, `note-perfumes.tsx`, `find-your-vibe.test.tsx`, `accords.ts`, `use-posts.ts`, `perfumes/actions.ts`, `vitest`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth/actions.ts`, `discount-code-form.tsx`, `slider-home.test.tsx`, `react`, `ui/index.ts`, `checkout.tsx`, `bottom-nav.tsx`, `admin/components/index.ts`, `parsePaginationParams`, `import-perfumes.ts`, `notes.ts`, `package.json`, `cart.tsx`, `home/actions.ts`, `ROUTES`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `admin-decant-form-modal.tsx`, `admin-coupon-form-modal.tsx`, `auth/components/index.ts`, `perfumes/types.ts`, `lucide-react`, `blog/actions.ts`, `formatDate`, `perfumes/schema.ts`, `designers/actions.ts`, `categories-filter.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `app/layout.tsx`, `admin-perfume-form-modal.test.tsx`, `admin-perfumes-table.tsx`, `notes/actions.ts`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `note-perfumes.tsx`, `find-your-vibe.test.tsx`, `table-pagination.tsx`, `perfumes/actions.ts`, `cart-item.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _536 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAuth` be split into smaller, more focused modules?**
  _Cohesion score 0.13756613756613756 - nodes in this community are weakly interconnected._
- **Should `discount-code-form.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06734006734006734 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06848357791754019 - nodes in this community are weakly interconnected._