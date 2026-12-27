# Graph Report - aura  (2026-12-26)

## Corpus Check
- 525 files · ~168,737 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1854 nodes · 4639 edges · 118 communities (102 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `18bbaf16`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- experience.tsx
- rating-summary.tsx
- filter-sheet.tsx
- perfumes/actions.ts
- verifyToken
- blog/actions.ts
- account-page.tsx
- use-push-subscription.ts
- admin/types.ts
- cart.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- use-banners.ts
- dependencies
- use-posts.ts
- seasons/actions.ts
- constants/index.ts
- web-push.ts
- accords/actions.ts
- parsePaginationParams
- types/index.ts
- feelings/actions.ts
- longevities/actions.ts
- slider-home.tsx
- sillages/actions.ts
- tags/actions.ts
- formatPrice
- compilerOptions
- devDependencies
- admin-sidebar.tsx
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- orders/actions.ts
- slider.tsx
- Aura
- image-upload.tsx
- perfume.tsx
- reviews/types.ts
- checkout/types.ts
- Estrategia SEO de Aura
- @prisma/client
- admin/components/index.ts
- lucide-react
- perfumes/page.tsx
- checkout.tsx
- favorites/actions.ts
- scripts
- reviews/route.ts
- top-bar.tsx
- accords.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- database.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- api/auth.ts
- date-picker.tsx
- isPrismaError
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
- eslint.config.mjs
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- framer-motion
- run.ts
- perfumes/types.ts
- whatsapp.ts
- find-your-vibe-item.tsx
- app/layout.tsx
- home.tsx
- shared/utils/index.ts
- perfumes/components/index.ts
- admin-decant-form-modal.tsx
- categories-filter.tsx
- perfume-box.tsx
- bottom-nav.tsx
- vitest
- vibes/schema.ts
- perfumes/[id]/vote/route.ts
- react
- notes/actions.ts
- api/perfumes.ts
- use-tags.ts
- ui/index.ts
- use-vibes.ts
- logo.tsx
- size-badge.tsx
- auth/components/index.ts
- useAuth
- shipping-address-form.tsx
- admin-perfume-form-modal.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 179 edges
2. `@prisma/client` - 69 edges
3. `lucide-react` - 68 edges
4. `cn()` - 60 edges
5. `vitest` - 57 edges
6. `isPrismaError()` - 56 edges
7. `@testing-library/react` - 50 edges
8. `useAuth` - 38 edges
9. `@testing-library/user-event` - 33 edges
10. `ApiResult` - 33 edges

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

## Communities (118 total, 13 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.11
Nodes (16): PageProps, columns, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+8 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.15
Nodes (16): GET(), GET(), POST(), GET(), POST(), getGoogleAuthUrl(), getMe(), googleCallback() (+8 more)

### Community 2 - "cn"
Cohesion: 0.10
Nodes (23): @boxicons/react, class-variance-authority, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, SizeOption(), SizeOptionProps, Avatar() (+15 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (21): ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS, SILLAGE_OPTIONS (+13 more)

### Community 4 - "rating-summary.tsx"
Cohesion: 0.08
Nodes (28): deleteReview(), getReviews(), HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown() (+20 more)

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.13
Nodes (17): getDesigners(), useDesigners(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS, FilterPrice() (+9 more)

### Community 6 - "perfumes/actions.ts"
Cohesion: 0.16
Nodes (14): DELETE(), GET(), PUT(), RouteParams, ExplorerPage(), PageProps, Explorer(), CATEGORY_MODEL_MAP (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+14 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.16
Nodes (18): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), create() (+10 more)

### Community 9 - "account-page.tsx"
Cohesion: 0.23
Nodes (9): metadata, AccountMenuItem, logout(), AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps (+1 more)

### Community 10 - "use-push-subscription.ts"
Cohesion: 0.21
Nodes (10): authHeaders(), subscribePush(), unsubscribePush(), PushNotificationManager(), getVapidPublicKey(), usePushSubscription, PushSubscriptionInput, PushSubscriptionSchema (+2 more)

### Community 11 - "admin/types.ts"
Cohesion: 0.09
Nodes (34): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES (+26 more)

### Community 12 - "cart.tsx"
Cohesion: 0.12
Nodes (17): AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Cart(), CartDrawer() (+9 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS, INITIAL_VIBES (+9 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.14
Nodes (16): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, deletePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume, AdminPerfumesTable() (+8 more)

### Community 16 - "orders.tsx"
Cohesion: 0.09
Nodes (28): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+20 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.17
Nodes (11): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SOCIAL_LINKS, SocialLink, ASSETS, BOTTLE_ML, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS (+3 more)

### Community 22 - "web-push.ts"
Cohesion: 0.32
Nodes (6): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), notifyAdminsOnNewOrder()

### Community 23 - "accords/actions.ts"
Cohesion: 0.27
Nodes (11): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+3 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 25 - "types/index.ts"
Cohesion: 0.15
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), AdminResourceDeleteModalProps, AdminResourceManagerProps, GetPostsParams (+8 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "slider-home.tsx"
Cohesion: 0.24
Nodes (8): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps, slideVariants

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "formatPrice"
Cohesion: 0.16
Nodes (12): DEFAULT_LOCALE, CartItem(), CartItemProps, CartProgress(), CartProgressProps, QuantityStepper(), QuantityStepperProps, OrderSummary() (+4 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-sidebar.tsx"
Cohesion: 0.09
Nodes (25): clsx, metadata, AdminBrand(), AdminBrandProps, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminNavbar() (+17 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "banners/actions.ts"
Cohesion: 0.15
Nodes (18): zod, GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST() (+10 more)

### Community 39 - "orders/actions.ts"
Cohesion: 0.13
Nodes (18): authenticate(), GET(), authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP (+10 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.15
Nodes (14): @aws-sdk/client-s3, POST(), UploadedImage, uploadImage(), s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey() (+6 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.11
Nodes (15): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, AboutPerfume(), AboutPerfumeProps, Experience(), Notes() (+7 more)

### Community 44 - "reviews/types.ts"
Cohesion: 0.35
Nodes (8): voteReview(), reviewsKeys, VoteVariables, GetReviewsData, GetReviewsParams, GetReviewsResponse, VoteReviewResult, PaginatedResult

### Community 45 - "checkout/types.ts"
Cohesion: 0.14
Nodes (19): ContactForm(), ContactFormProps, PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps (+11 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "@prisma/client"
Cohesion: 0.13
Nodes (19): @prisma/client, DELETE(), GET(), PUT(), RouteParams, GET(), POST(), db (+11 more)

### Community 48 - "admin/components/index.ts"
Cohesion: 0.12
Nodes (18): AdminAccordsPage(), AdminDesignersPage(), getAdminList(), AdminAccordsManager(), columns, decant, perfume, {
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
} (+10 more)

### Community 49 - "lucide-react"
Cohesion: 0.12
Nodes (17): lucide-react, @tanstack/react-table, AdminUserInfoProps, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding() (+9 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.24
Nodes (11): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_NOTE_OPTIONS_LIMIT, toAdminDecantRows(), toAdminOrderRows(), toAdminPerfumeRows() (+3 more)

### Community 51 - "checkout.tsx"
Cohesion: 0.11
Nodes (22): FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, getCart(), createOrder(), CartWithItems, useCart(), GuestCartStore, useCartStore (+14 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 55 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 56 - "accords.ts"
Cohesion: 0.10
Nodes (27): createAccord(), deleteAccord(), getAccords(), updateAccord(), createResource(), deleteResource(), requestResource(), updateResource() (+19 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "database.ts"
Cohesion: 0.30
Nodes (9): @playwright/test, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase(), getPerfumeStock() (+1 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "api/auth.ts"
Cohesion: 0.30
Nodes (10): API_ROUTES, completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent() (+2 more)

### Community 64 - "date-picker.tsx"
Cohesion: 0.40
Nodes (5): date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants

### Community 65 - "isPrismaError"
Cohesion: 0.19
Nodes (19): authenticate(), DELETE(), PUT(), RouteParams, isPrismaError(), create(), remove(), syncPerfumeRating() (+11 more)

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

### Community 88 - "framer-motion"
Cohesion: 0.15
Nodes (9): framer-motion, metadata, OrderSuccessModal(), OrderSuccessModalProps, FavoriteButton(), FavoriteButtonProps, Favorites(), LikeButton() (+1 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/types.ts"
Cohesion: 0.25
Nodes (10): addFavorite(), getFavorites(), removeFavorite(), useFavorites(), PerfumeProps, PerfumeSize, SizeSelector(), SizeSelectorProps (+2 more)

### Community 92 - "whatsapp.ts"
Cohesion: 0.17
Nodes (14): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderItemSummary(), OrderItemSummaryProps, CheckoutFormData (+6 more)

### Community 93 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 95 - "app/layout.tsx"
Cohesion: 0.06
Nodes (41): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+33 more)

### Community 96 - "home.tsx"
Cohesion: 0.11
Nodes (16): HomePage(), revalidate, getHomePageData(), AuraPlus(), ITEMS, Designers, Home(), HomeProps (+8 more)

### Community 97 - "shared/utils/index.ts"
Cohesion: 0.21
Nodes (8): CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema, GENDER_LABELS, createSlug()

### Community 98 - "perfumes/components/index.ts"
Cohesion: 0.35
Nodes (7): ExplorerProps, HomePageData, BestSellersProps, PerfumeGrid(), PerfumeGridProps, SimilarProps, PerfumeCard

### Community 99 - "admin-decant-form-modal.tsx"
Cohesion: 0.20
Nodes (18): createDecant(), updateDecant(), createDesigner(), updateDesigner(), createNote(), updateNote(), AdminDecantFormModal(), AdminDecantFormModalProps (+10 more)

### Community 100 - "categories-filter.tsx"
Cohesion: 0.27
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 101 - "perfume-box.tsx"
Cohesion: 0.15
Nodes (11): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice() (+3 more)

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "vitest"
Cohesion: 0.12
Nodes (14): @testing-library/react, @testing-library/user-event, vitest, { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume, designers (+6 more)

### Community 104 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 105 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 106 - "react"
Cohesion: 0.14
Nodes (7): react, metadata, FilterButton(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }

### Community 107 - "notes/actions.ts"
Cohesion: 0.27
Nodes (10): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, toAdminNoteRows(), getAdminList(), getOne() (+2 more)

### Community 108 - "api/perfumes.ts"
Cohesion: 0.20
Nodes (10): getPerfumes(), GetPerfumesParams, usePerfumes(), CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, UpdatePerfumeInput, UpdatePerfumePayload (+2 more)

### Community 110 - "ui/index.ts"
Cohesion: 0.23
Nodes (7): CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, Button, ButtonProps, buttonVariants

### Community 114 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 115 - "useAuth"
Cohesion: 0.15
Nodes (14): @tanstack/react-query, zustand, ROUTES, createReview(), updateReview(), AuthGuard(), { authState, push }, AuthState (+6 more)

### Community 119 - "shipping-address-form.tsx"
Cohesion: 0.25
Nodes (6): SHIPPING_CARRIERS, ShippingAddressForm(), ShippingAddressFormProps, Dropdown(), DropdownOption, DropdownProps

### Community 122 - "admin-perfume-form-modal.tsx"
Cohesion: 0.15
Nodes (18): createPerfume(), updatePerfume(), AdminFormSelect(), AdminFormSelectProps, options, AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors (+10 more)

## Knowledge Gaps
- **465 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+460 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 521 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `experience.tsx`, `rating-summary.tsx`, `filter-sheet.tsx`, `perfumes/actions.ts`, `account-page.tsx`, `use-push-subscription.ts`, `admin/types.ts`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `constants/index.ts`, `slider-home.tsx`, `formatPrice`, `admin-sidebar.tsx`, `blog/[slug]/opengraph-image.tsx`, `slider.tsx`, `image-upload.tsx`, `perfume.tsx`, `checkout/types.ts`, `admin/components/index.ts`, `lucide-react`, `checkout.tsx`, `top-bar.tsx`, `accords.ts`, `api/auth.ts`, `date-picker.tsx`, `isPrismaError`, `framer-motion`, `perfumes/types.ts`, `whatsapp.ts`, `find-your-vibe-item.tsx`, `app/layout.tsx`, `home.tsx`, `perfumes/components/index.ts`, `admin-decant-form-modal.tsx`, `categories-filter.tsx`, `perfume-box.tsx`, `bottom-nav.tsx`, `vitest`, `ui/index.ts`, `size-badge.tsx`, `auth/components/index.ts`, `useAuth`, `shipping-address-form.tsx`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.280) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `perfumes/actions.ts`, `admin/types.ts`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `use-banners.ts`, `use-posts.ts`, `seasons/actions.ts`, `accords/actions.ts`, `types/index.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `slider-home.tsx`, `sillages/actions.ts`, `tags/actions.ts`, `banners/actions.ts`, `orders/actions.ts`, `perfume.tsx`, `reviews/types.ts`, `admin/components/index.ts`, `lucide-react`, `accords.ts`, `database.ts`, `isPrismaError`, `perfumes/types.ts`, `find-your-vibe-item.tsx`, `app/layout.tsx`, `home.tsx`, `shared/utils/index.ts`, `admin-decant-form-modal.tsx`, `categories-filter.tsx`, `notes/actions.ts`, `api/perfumes.ts`, `use-tags.ts`, `use-vibes.ts`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _465 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.11083743842364532 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0962566844919786 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12307692307692308 - nodes in this community are weakly interconnected._