# Graph Report - aura  (2026-12-25)

## Corpus Check
- 487 files · ~157,765 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1709 nodes · 4095 edges · 106 communities (93 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd9c7369`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- experience.tsx
- ui/index.ts
- react
- blog/[slug]/opengraph-image.tsx
- verifyToken
- blog/actions.ts
- api/auth.ts
- API_ROUTES
- admin-dashboard.tsx
- cart.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- lucide-react
- @prisma/client
- dependencies
- use-posts.ts
- seasons/actions.ts
- constants/index.ts
- push/actions.ts
- accords/actions.ts
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- longevities/actions.ts
- framer-motion
- sillages/actions.ts
- tags/actions.ts
- db.ts
- compilerOptions
- devDependencies
- admin/types.ts
- perfume.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- orders/actions.ts
- cart-button.tsx
- Aura
- uploads/actions.ts
- admin-navbar.tsx
- useAuth
- checkout.tsx
- Estrategia SEO de Aura
- decants/actions.ts
- home.tsx
- explorer.tsx
- api/perfumes.ts
- app/layout.tsx
- favorites/actions.ts
- scripts
- perfumes/[id]/vote/route.ts
- vitest
- accords.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- database.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- categories-filter.tsx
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
- use-tags.ts
- run.ts
- admin-orders-table.tsx
- designer-marquee.tsx
- find-your-vibe-item.tsx
- select.tsx
- PerfumeCard
- perfumes/actions.ts
- admin/page.tsx
- perfumes/[id]/route.ts
- Accords.tsx
- bottom-nav.tsx
- use-favorites.ts
- zod
- @testing-library/user-event
- notes/actions.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 163 edges
2. `@prisma/client` - 62 edges
3. `lucide-react` - 58 edges
4. `isPrismaError()` - 56 edges
5. `cn()` - 51 edges
6. `vitest` - 50 edges
7. `@testing-library/react` - 43 edges
8. `useAuth` - 38 edges
9. `parsePaginationParams()` - 30 edges
10. `verifyToken()` - 28 edges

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

## Communities (106 total, 10 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.17
Nodes (11): PageProps, columns, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+3 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.15
Nodes (16): GET(), GET(), POST(), GET(), POST(), getGoogleAuthUrl(), getMe(), googleCallback() (+8 more)

### Community 2 - "cn"
Cohesion: 0.11
Nodes (18): PaymentNotice(), PaymentNoticeProps, SizeOption(), SizeOptionProps, EmptyState(), EmptyStateProps, { push }, Avatar() (+10 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "ui/index.ts"
Cohesion: 0.17
Nodes (9): CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, OrderSummary(), OrderSummaryProps, Button, ButtonProps (+1 more)

### Community 5 - "react"
Cohesion: 0.11
Nodes (18): react, FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS, FilterPrice() (+10 more)

### Community 6 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.11
Nodes (22): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), create() (+14 more)

### Community 9 - "api/auth.ts"
Cohesion: 0.08
Nodes (28): metadata, AccountMenuItem, SOCIAL_LINKS, completeGoogleLogin(), initialize(), login(), loginWithGoogle(), logout() (+20 more)

### Community 10 - "API_ROUTES"
Cohesion: 0.32
Nodes (3): API_ROUTES, getDesigners(), useDesigners()

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.11
Nodes (24): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES, ADMIN_PAGE_SIZE_OPTIONS (+16 more)

### Community 12 - "cart.tsx"
Cohesion: 0.14
Nodes (14): Cart(), CartDrawer(), CartHeader(), CartItem(), CartItemProps, CartItemSkeleton(), CartItemSkeletonProps, CartProgress() (+6 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (16): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS, INITIAL_VIBES (+8 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.15
Nodes (14): @tanstack/react-table, AdminPerfumesTable(), AdminPerfumesTableProps, columns, features, GenderFilter, getCellPadding(), getHeaderPadding() (+6 more)

### Community 16 - "lucide-react"
Cohesion: 0.09
Nodes (31): lucide-react, metadata, getOrders(), AdminRecentOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps (+23 more)

### Community 17 - "@prisma/client"
Cohesion: 0.29
Nodes (5): @prisma/client, getActiveBanners(), getActiveVibes(), useBanners(), useVibes()

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 20 - "seasons/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.16
Nodes (10): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, SOCIAL_URLS, PERFUME_TYPE_LABELS, ROUTES, OrderSuccessModalProps (+2 more)

### Community 22 - "push/actions.ts"
Cohesion: 0.17
Nodes (13): web-push, authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), EXPIRED_STATUS_CODES (+5 more)

### Community 23 - "accords/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "framer-motion"
Cohesion: 0.24
Nodes (9): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+1 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "db.ts"
Cohesion: 0.36
Nodes (4): @prisma/adapter-pg, GET(), db, getActive()

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.13
Nodes (22): clsx, metadata, AdminBrand(), AdminBrandProps, AdminNavbar(), AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps (+14 more)

### Community 35 - "perfume.tsx"
Cohesion: 0.12
Nodes (18): BOTTLE_ML, toCartProduct(), AboutPerfume(), AboutPerfumeProps, Notes(), NotesProps, STAGE_TITLE, PerfumeImage() (+10 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 39 - "orders/actions.ts"
Cohesion: 0.15
Nodes (16): authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders(), PAYMENT_METHOD_MAP (+8 more)

### Community 40 - "cart-button.tsx"
Cohesion: 0.12
Nodes (14): AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, ShareStatus, { sharePage } (+6 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (10): @aws-sdk/client-s3, POST(), s3, generateKey(), upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES (+2 more)

### Community 43 - "admin-navbar.tsx"
Cohesion: 0.27
Nodes (6): AdminNotificationsButton(), AdminNotificationsButtonProps, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps

### Community 44 - "useAuth"
Cohesion: 0.06
Nodes (54): @tanstack/react-query, createOrder(), authHeaders(), subscribePush(), unsubscribePush(), createReview(), deleteReview(), getReviews() (+46 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.06
Nodes (54): zustand, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER, getCart(), CartWithItems (+46 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "decants/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 48 - "home.tsx"
Cohesion: 0.20
Nodes (9): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), NewPerfumes(), BADGES (+1 more)

### Community 49 - "explorer.tsx"
Cohesion: 0.38
Nodes (3): ExplorerPage(), PageProps, Explorer()

### Community 50 - "api/perfumes.ts"
Cohesion: 0.53
Nodes (3): getPerfumes(), GetPerfumesParams, usePerfumes()

### Community 51 - "app/layout.tsx"
Cohesion: 0.05
Nodes (47): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+39 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 55 - "vitest"
Cohesion: 0.11
Nodes (14): @testing-library/react, vitest, { layoutState }, Header(), MENU_ITEMS, LikeButton(), LikeButtonProps, Logo() (+6 more)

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

### Community 63 - "categories-filter.tsx"
Cohesion: 0.26
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 64 - "date-picker.tsx"
Cohesion: 0.21
Nodes (9): class-variance-authority, date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants, Textarea, TextareaProps (+1 more)

### Community 65 - "isPrismaError"
Cohesion: 0.16
Nodes (23): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+15 more)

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

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "admin-orders-table.tsx"
Cohesion: 0.12
Nodes (16): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding() (+8 more)

### Community 93 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 95 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 96 - "PerfumeCard"
Cohesion: 0.13
Nodes (18): ExplorerProps, HomePageData, HomeProps, NewPerfumesProps, BestSellers(), BestSellersProps, PerfumeBadge(), PerfumeBadgeProps (+10 more)

### Community 97 - "perfumes/actions.ts"
Cohesion: 0.16
Nodes (15): HomePage(), revalidate, getHomePageData(), CATEGORY_MODEL_MAP, getBestSellingCards(), getCards(), CreatePerfumeInput, CreatePerfumeSchema (+7 more)

### Community 98 - "admin/page.tsx"
Cohesion: 0.42
Nodes (7): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 99 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 101 - "Accords.tsx"
Cohesion: 0.18
Nodes (6): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, CollapsibleSection(), CollapsibleSectionProps

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "use-favorites.ts"
Cohesion: 0.21
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 104 - "zod"
Cohesion: 0.17
Nodes (11): zod, authenticate(), GET(), cartInclude, getUserCart(), AddCartItemInput, AddCartItemSchema, CreateVibeInput (+3 more)

### Community 105 - "@testing-library/user-event"
Cohesion: 0.16
Nodes (11): @boxicons/react, @testing-library/user-event, { pathname, push }, submenu, Input, InputProps, inputVariants, SearchInput() (+3 more)

### Community 107 - "notes/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

## Knowledge Gaps
- **446 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+441 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 497 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `experience.tsx`, `ui/index.ts`, `blog/[slug]/opengraph-image.tsx`, `api/auth.ts`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `lucide-react`, `constants/index.ts`, `framer-motion`, `admin/types.ts`, `perfume.tsx`, `cart-button.tsx`, `admin-navbar.tsx`, `useAuth`, `checkout.tsx`, `home.tsx`, `explorer.tsx`, `app/layout.tsx`, `vitest`, `categories-filter.tsx`, `date-picker.tsx`, `admin-orders-table.tsx`, `designer-marquee.tsx`, `find-your-vibe-item.tsx`, `select.tsx`, `PerfumeCard`, `Accords.tsx`, `bottom-nav.tsx`, `use-favorites.ts`, `@testing-library/user-event`?**
  _High betweenness centrality (0.271) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `blog/actions.ts`, `API_ROUTES`, `admin-dashboard.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `lucide-react`, `use-posts.ts`, `seasons/actions.ts`, `constants/index.ts`, `push/actions.ts`, `accords/actions.ts`, `designers/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `framer-motion`, `sillages/actions.ts`, `tags/actions.ts`, `db.ts`, `admin/types.ts`, `perfume.tsx`, `banners/actions.ts`, `orders/actions.ts`, `useAuth`, `decants/actions.ts`, `home.tsx`, `api/perfumes.ts`, `app/layout.tsx`, `accords.ts`, `database.ts`, `categories-filter.tsx`, `isPrismaError`, `use-tags.ts`, `admin-orders-table.tsx`, `designer-marquee.tsx`, `find-your-vibe-item.tsx`, `perfumes/actions.ts`, `Accords.tsx`, `zod`, `notes/actions.ts`?**
  _High betweenness centrality (0.205) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _446 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.1053763440860215 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10756302521008404 - nodes in this community are weakly interconnected._