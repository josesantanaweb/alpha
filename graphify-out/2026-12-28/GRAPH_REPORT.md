# Graph Report - aura  (2026-12-28)

## Corpus Check
- 635 files · ~1,134,489 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2145 nodes · 5968 edges · 120 communities (108 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c80fa74`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- vitest
- @testing-library/user-event
- slider-home.test.tsx
- authenticateAdmin
- ui/index.ts
- similar-accords.tsx
- verifyToken
- payment-components.test.tsx
- banners/actions.ts
- designers/[id]/route.ts
- admin/components/index.ts
- parsePaginationParams
- formatPrice
- package.json
- cart.tsx
- [id]/page.tsx
- home.tsx
- dependencies
- experience.tsx
- seasons/actions.ts
- notes/[id]/route.ts
- tags/actions.ts
- admin/types.ts
- admin-decant-form-modal.tsx
- admin-perfumes-table.tsx
- acordes/[slug]/page.tsx
- star-rating.tsx
- designers/actions.ts
- sillages/actions.ts
- @testing-library/react
- perfumes/actions.ts
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- blog/actions.ts
- perfumes/schema.ts
- Aura
- image-upload.tsx
- categories-filter.tsx
- config.ts
- cart-checkout-panel.tsx
- Estrategia SEO de Aura
- rating-summary.tsx
- auth/actions.ts
- coupons/actions.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- @tanstack/react-query
- reviews/types.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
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
- server-only
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- checkout/page.tsx
- run.ts
- top-bar.tsx
- zod
- isPrismaError
- app/layout.tsx
- cart-button.tsx
- import-perfumes.ts
- admin-coupon-form-modal.tsx
- useFavorites
- admin-navbar-components.test.tsx
- reviews/[id]/route.ts
- admin-orders-table.tsx
- database.ts
- cart-item.tsx
- perfume-box.tsx
- reviews/actions.ts
- react
- eslint.config.mjs
- admin-note-form-modal.tsx
- blog/[slug]/opengraph-image.tsx
- @prisma/client
- review-card.tsx
- perfumes/[id]/route.ts
- db.ts
- checkout.tsx
- admin/layout.tsx
- perfumes/[id]/vote/route.ts
- auth-cookie.ts
- lucide-react
- orders/actions.ts
- notes/actions.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 123 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 79 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `cn()` - 64 edges
8. `isPrismaError()` - 63 edges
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

## Communities (120 total, 9 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.17
Nodes (13): createOrder(), authHeaders(), subscribePush(), unsubscribePush(), AuthState, useAuth, useCreateOrder(), NotificationManager() (+5 more)

### Community 1 - "vitest"
Cohesion: 0.05
Nodes (45): vitest, zustand, validateCouponCode(), {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore (+37 more)

### Community 2 - "@testing-library/user-event"
Cohesion: 0.06
Nodes (38): @boxicons/react, class-variance-authority, date-fns, react-day-picker, @testing-library/user-event, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS (+30 more)

### Community 3 - "slider-home.test.tsx"
Cohesion: 0.24
Nodes (10): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps, slideVariants (+2 more)

### Community 4 - "authenticateAdmin"
Cohesion: 0.13
Nodes (23): DELETE(), GET(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+15 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (22): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+14 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.23
Nodes (8): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, SimilarAccords(), SimilarAccordsProps, accord, perfume

### Community 7 - "verifyToken"
Cohesion: 0.17
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 11 - "admin/components/index.ts"
Cohesion: 0.16
Nodes (11): AdminAccordsManager(), columns, AdminBrand(), AdminBrandProps, decant, perfume, {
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
}, AdminDecantsManager() (+3 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.12
Nodes (26): GET(), POST(), GET(), POST(), authenticate(), GET(), POST(), SORT_VALUES (+18 more)

### Community 13 - "formatPrice"
Cohesion: 0.16
Nodes (15): RELATIVE_DATE_THRESHOLD_DAYS, AdminRecentOrders(), OrderCard(), OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps (+7 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.17
Nodes (13): Cart(), CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, CartProgress(), CartProgressProps, item (+5 more)

### Community 16 - "[id]/page.tsx"
Cohesion: 0.23
Nodes (10): ExplorerPage(), generateMetadata(), getNote, NotePerfumesPage(), PageProps, HomePage(), revalidate, getHomePageData() (+2 more)

### Community 17 - "home.tsx"
Cohesion: 0.17
Nodes (12): AuraPlus(), ITEMS, Blog(), BlogProps, CategoryButton(), CategoryButtonProps, Designers, Home() (+4 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 21 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 22 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

### Community 23 - "admin/types.ts"
Cohesion: 0.11
Nodes (27): clsx, logout(), { deletePerfumeMock }, perfume, { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume (+19 more)

### Community 24 - "admin-decant-form-modal.tsx"
Cohesion: 0.19
Nodes (13): createAccord(), getAccords(), updateAccord(), useAccords(), AdminAccordFormModal(), AdminDecantFormModalProps, AdminFormModal(), AdminFormModalProps (+5 more)

### Community 25 - "admin-perfumes-table.tsx"
Cohesion: 0.11
Nodes (29): @tanstack/react-table, createPerfume(), deletePerfume(), deletePerfumes(), updatePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumeFormModal() (+21 more)

### Community 26 - "acordes/[slug]/page.tsx"
Cohesion: 0.53
Nodes (5): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), getSimilarAccordCards()

### Community 28 - "designers/actions.ts"
Cohesion: 0.15
Nodes (16): AdminDesignersPage(), createDesigner(), deleteDesigner(), deleteDesigners(), updateDesigner(), AdminDesignerFormModal(), AdminDesignersManager(), columns (+8 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "@testing-library/react"
Cohesion: 0.05
Nodes (41): @testing-library/react, metadata, metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink (+33 more)

### Community 31 - "perfumes/actions.ts"
Cohesion: 0.24
Nodes (8): CATEGORY_MODEL_MAP, { deleteManyMock, revalidatePathMock }, AdminPerfume, GetPerfumesParams, PerfumeWithAccords, SimilarAccordCard, rankAccordMatches(), buildPerfumeWhere()

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.09
Nodes (29): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+21 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "blog/actions.ts"
Cohesion: 0.14
Nodes (19): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+11 more)

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.13
Nodes (16): perfume, CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput (+8 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.16
Nodes (13): cloudinary, uploadImage(), ACCEPTED_FILE_TYPES, ImageUpload(), ImageUploadProps, { uploadImageMock, createObjectURLMock, revokeObjectURLMock }, { endMock, uploadStreamMock }, upload() (+5 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.42
Nodes (4): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton()

### Community 44 - "config.ts"
Cohesion: 0.33
Nodes (5): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 45 - "cart-checkout-panel.tsx"
Cohesion: 0.29
Nodes (5): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "rating-summary.tsx"
Cohesion: 0.16
Nodes (11): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+3 more)

### Community 48 - "auth/actions.ts"
Cohesion: 0.17
Nodes (13): GET(), GET(), GET(), getGoogleAuthUrl(), getMe(), googleCallback(), sanitizeUser(), { fetchMock, signTokenMock, upsertMock } (+5 more)

### Community 49 - "coupons/actions.ts"
Cohesion: 0.18
Nodes (18): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+10 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.33
Nodes (7): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "@tanstack/react-query"
Cohesion: 0.23
Nodes (6): @tanstack/react-query, getPerfumes(), GetPerfumesParams, usePerfumes(), QueryProvider(), QueryProviderProps

### Community 55 - "reviews/types.ts"
Cohesion: 0.18
Nodes (17): createReview(), deleteReview(), updateReview(), voteReview(), ReviewForm(), reviewsKeys, useCreateReview(), useDeleteReview() (+9 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "accords/actions.ts"
Cohesion: 0.15
Nodes (19): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.11
Nodes (22): HomePageData, HomeProps, NotePerfumes(), NotePerfumesProps, assignment, note, BestSellers(), BestSellersProps (+14 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.10
Nodes (23): BOTTLE_ML, CartWithItems, DecantSource, PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), AboutPerfume() (+15 more)

### Community 65 - "shared/components/index.ts"
Cohesion: 0.15
Nodes (14): GET(), columns, items, { refresh, toastSuccess }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManager(), AdminResourceManagerProps (+6 more)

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

### Community 79 - "server-only"
Cohesion: 0.14
Nodes (17): server-only, web-push, authenticate(), POST(), authenticate(), DELETE(), configureWebPush(), ensureConfigured() (+9 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 95 - "top-bar.tsx"
Cohesion: 0.08
Nodes (22): BlogPage(), PageProps, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps (+14 more)

### Community 97 - "zod"
Cohesion: 0.15
Nodes (16): zod, DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update() (+8 more)

### Community 98 - "isPrismaError"
Cohesion: 0.11
Nodes (25): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+17 more)

### Community 99 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 100 - "cart-button.tsx"
Cohesion: 0.16
Nodes (11): getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, useCart() (+3 more)

### Community 101 - "import-perfumes.ts"
Cohesion: 0.35
Nodes (8): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), getNoteImagePath(), normalizeNoteName()

### Community 102 - "admin-coupon-form-modal.tsx"
Cohesion: 0.16
Nodes (14): createCoupon(), deleteCoupon(), deleteCoupons(), updateCoupon(), success, AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminCouponsManager() (+6 more)

### Community 104 - "useFavorites"
Cohesion: 0.13
Nodes (13): PageProps, metadata, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike } (+5 more)

### Community 106 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 107 - "reviews/[id]/route.ts"
Cohesion: 0.36
Nodes (9): authenticate(), DELETE(), PUT(), RouteParams, remove(), syncPerfumeRating(), syncReviewVoteCounts(), update() (+1 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.15
Nodes (16): AdminDashboardProps, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+8 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 110 - "cart-item.tsx"
Cohesion: 0.11
Nodes (20): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, CartItemData, CheckoutOrderSummary() (+12 more)

### Community 112 - "perfume-box.tsx"
Cohesion: 0.24
Nodes (8): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, Rating(), RatingProps

### Community 113 - "reviews/actions.ts"
Cohesion: 0.31
Nodes (8): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 114 - "react"
Cohesion: 0.09
Nodes (21): framer-motion, react, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe (+13 more)

### Community 116 - "admin-note-form-modal.tsx"
Cohesion: 0.14
Nodes (22): deleteAccord(), deleteAccords(), getAuthHeaders(), createResource(), deleteResource(), deleteResources(), requestDelete(), requestResource() (+14 more)

### Community 117 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 119 - "@prisma/client"
Cohesion: 0.10
Nodes (19): @prisma/client, NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, API_ROUTES, getActiveBanners(), getPostBySlug() (+11 more)

### Community 120 - "review-card.tsx"
Cohesion: 0.17
Nodes (14): HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, ReviewSortMenu() (+6 more)

### Community 121 - "perfumes/[id]/route.ts"
Cohesion: 0.24
Nodes (10): DELETE(), GET(), PUT(), RouteParams, create(), getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} (+2 more)

### Community 123 - "db.ts"
Cohesion: 0.19
Nodes (12): DELETE(), GET(), PUT(), RouteParams, db, getOne(), remove(), update() (+4 more)

### Community 124 - "checkout.tsx"
Cohesion: 0.21
Nodes (16): Checkout(), ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, SHIPPING_CARRIERS, ShippingAddressForm(), ShippingAddressFormProps (+8 more)

### Community 125 - "admin/layout.tsx"
Cohesion: 0.33
Nodes (5): react-hot-toast, AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 129 - "auth-cookie.ts"
Cohesion: 0.24
Nodes (10): POST(), { loginMock }, POST(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie(), setAuthSessionCookie() (+2 more)

### Community 130 - "lucide-react"
Cohesion: 0.11
Nodes (22): lucide-react, getOrders(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps (+14 more)

### Community 131 - "orders/actions.ts"
Cohesion: 0.20
Nodes (14): authenticate(), GET(), authenticate(), GET(), POST(), notifyAdminsOnNewOrder(), createOrder(), CURRENCY_MAP (+6 more)

### Community 142 - "notes/actions.ts"
Cohesion: 0.21
Nodes (10): AdminNotesPage(), toAdminNoteRows(), create(), getAdminList(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, CreateNoteInput, CreateNoteSchema, UpdateNoteInput (+2 more)

## Knowledge Gaps
- **540 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+535 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `vitest`, `@testing-library/user-event`, `slider-home.test.tsx`, `lucide-react`, `ui/index.ts`, `similar-accords.tsx`, `payment-components.test.tsx`, `admin/components/index.ts`, `formatPrice`, `package.json`, `cart.tsx`, `[id]/page.tsx`, `home.tsx`, `experience.tsx`, `admin/types.ts`, `admin-decant-form-modal.tsx`, `admin-perfumes-table.tsx`, `acordes/[slug]/page.tsx`, `star-rating.tsx`, `designers/actions.ts`, `@testing-library/react`, `admin-dashboard.tsx`, `perfume/[slug]/opengraph-image.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `cart-checkout-panel.tsx`, `rating-summary.tsx`, `@tanstack/react-query`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `checkout/page.tsx`, `top-bar.tsx`, `app/layout.tsx`, `cart-button.tsx`, `admin-coupon-form-modal.tsx`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `cart-item.tsx`, `perfume-box.tsx`, `reviews/actions.ts`, `admin-note-form-modal.tsx`, `review-card.tsx`, `checkout.tsx`, `admin/layout.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `vitest`, `lucide-react`, `slider-home.test.tsx`, `orders/actions.ts`, `similar-accords.tsx`, `verifyToken`, `banners/actions.ts`, `admin/components/index.ts`, `formatPrice`, `package.json`, `notes/actions.ts`, `home.tsx`, `experience.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `admin-decant-form-modal.tsx`, `admin-perfumes-table.tsx`, `designers/actions.ts`, `sillages/actions.ts`, `perfumes/actions.ts`, `admin-dashboard.tsx`, `blog/actions.ts`, `perfumes/schema.ts`, `categories-filter.tsx`, `auth/actions.ts`, `seed.ts`, `reviews/types.ts`, `accords/actions.ts`, `PerfumeCard`, `shared/components/index.ts`, `server-only`, `top-bar.tsx`, `zod`, `isPrismaError`, `app/layout.tsx`, `import-perfumes.ts`, `admin-orders-table.tsx`, `database.ts`, `reviews/actions.ts`, `react`, `admin-note-form-modal.tsx`, `db.ts`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth-cookie.ts`, `@testing-library/user-event`, `slider-home.test.tsx`, `authenticateAdmin`, `lucide-react`, `similar-accords.tsx`, `ui/index.ts`, `payment-components.test.tsx`, `admin/components/index.ts`, `parsePaginationParams`, `formatPrice`, `package.json`, `cart.tsx`, `notes/actions.ts`, `home.tsx`, `experience.tsx`, `admin/types.ts`, `star-rating.tsx`, `@testing-library/react`, `perfumes/actions.ts`, `admin-dashboard.tsx`, `perfume/[slug]/opengraph-image.tsx`, `perfumes/schema.ts`, `image-upload.tsx`, `categories-filter.tsx`, `cart-checkout-panel.tsx`, `rating-summary.tsx`, `auth/actions.ts`, `@tanstack/react-query`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `top-bar.tsx`, `isPrismaError`, `app/layout.tsx`, `cart-button.tsx`, `import-perfumes.ts`, `admin-coupon-form-modal.tsx`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `cart-item.tsx`, `perfume-box.tsx`, `react`, `admin-note-form-modal.tsx`, `review-card.tsx`, `perfumes/[id]/route.ts`, `checkout.tsx`, `admin/layout.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _540 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05311676909569798 - nodes in this community are weakly interconnected._
- **Should `@testing-library/user-event` be split into smaller, more focused modules?**
  _Cohesion score 0.057859703020993344 - nodes in this community are weakly interconnected._
- **Should `authenticateAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._