# Graph Report - aura  (2026-12-26)

## Corpus Check
- 523 files · ~168,087 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1844 nodes · 4616 edges · 124 communities (112 shown, 9 thin omitted)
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
- ROUTES
- useAuth
- admin-dashboard.tsx
- cart.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- @prisma/client
- dependencies
- use-posts.ts
- seasons/actions.ts
- config.ts
- push/actions.ts
- accords/actions.ts
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- longevities/actions.ts
- framer-motion
- sillages/actions.ts
- tags/actions.ts
- lucide-react
- compilerOptions
- devDependencies
- admin/types.ts
- Accords.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- orders/actions.ts
- @testing-library/react
- Aura
- image-upload.tsx
- perfume.tsx
- auth/store.ts
- checkout/types.ts
- Estrategia SEO de Aura
- decants/actions.ts
- admin/components/index.ts
- table-pagination.tsx
- admin-orders-table.tsx
- add-to-cart.tsx
- favorites/actions.ts
- scripts
- reviews/route.ts
- vitest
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
- use-favorites.ts
- run.ts
- next
- checkout.tsx
- find-your-vibe-item.tsx
- perfume/[slug]/page.tsx
- home.tsx
- db.ts
- app/layout.tsx
- admin-note-form-modal.tsx
- admin-decant-form-modal.tsx
- perfumes/types.ts
- bottom-nav.tsx
- @testing-library/user-event
- zod
- Input
- Button
- notes/actions.ts
- react
- use-cart.ts
- ui/index.ts
- admin-navbar.tsx
- blog/[slug]/page.tsx
- order-item-summary.tsx
- auth/components/index.ts
- @tanstack/react-query
- rating.tsx
- Checkout
- app/opengraph-image.tsx
- dropdown.tsx
- select.tsx
- decants/route.ts
- admin-form-select.tsx
- json-ld.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 178 edges
2. `@prisma/client` - 70 edges
3. `lucide-react` - 67 edges
4. `cn()` - 58 edges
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

## Communities (124 total, 9 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.06
Nodes (26): PageProps, columns, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+18 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.15
Nodes (17): GET(), GET(), POST(), GET(), POST(), signToken(), getGoogleAuthUrl(), getMe() (+9 more)

### Community 2 - "cn"
Cohesion: 0.16
Nodes (11): SizeOption(), SizeOptionProps, Avatar(), AvatarProps, Badge(), BadgeProps, Checkbox, CheckboxProps (+3 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "rating-summary.tsx"
Cohesion: 0.11
Nodes (18): RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummaryProps, ReviewCard() (+10 more)

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.13
Nodes (17): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+9 more)

### Community 6 - "perfumes/actions.ts"
Cohesion: 0.07
Nodes (35): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), DELETE(), GET(), PUT(), RouteParams, ExplorerPage() (+27 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+14 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.07
Nodes (36): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), GET(), RouteParams (+28 more)

### Community 9 - "ROUTES"
Cohesion: 0.13
Nodes (16): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, ROUTES (+8 more)

### Community 10 - "useAuth"
Cohesion: 0.30
Nodes (8): authHeaders(), subscribePush(), unsubscribePush(), useAuth, PushNotificationManager(), getVapidPublicKey(), usePushSubscription, urlBase64ToUint8Array()

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.12
Nodes (23): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES, ADMIN_PAGE_SIZE_OPTIONS (+15 more)

### Community 12 - "cart.tsx"
Cohesion: 0.18
Nodes (13): AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Cart(), CartDrawer() (+5 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (16): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS, INITIAL_VIBES (+8 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.09
Nodes (30): PERFUME_TYPE_LABELS, createPerfume(), deletePerfume(), updatePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume (+22 more)

### Community 16 - "orders.tsx"
Cohesion: 0.09
Nodes (28): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+20 more)

### Community 17 - "@prisma/client"
Cohesion: 0.16
Nodes (10): @prisma/client, NOTE_STAGE_LABELS, API_ROUTES, getActiveBanners(), getTags(), UploadedImage, getActiveVibes(), useBanners() (+2 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "config.ts"
Cohesion: 0.29
Nodes (6): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 22 - "push/actions.ts"
Cohesion: 0.14
Nodes (17): web-push, authenticate(), POST(), authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto (+9 more)

### Community 23 - "accords/actions.ts"
Cohesion: 0.16
Nodes (17): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.15
Nodes (16): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, getAdminList(), getOne(), remove() (+8 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "framer-motion"
Cohesion: 0.18
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "lucide-react"
Cohesion: 0.13
Nodes (16): lucide-react, DEFAULT_CURRENCY, AdminSalesChart(), AdminSalesChartProps, AdminMonthlySale, CartItem(), CartItemProps, CartProgress() (+8 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.15
Nodes (20): clsx, zustand, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps, AdminSidebarSubmenu() (+12 more)

### Community 35 - "Accords.tsx"
Cohesion: 0.18
Nodes (6): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, CollapsibleSection(), CollapsibleSectionProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 39 - "orders/actions.ts"
Cohesion: 0.22
Nodes (12): authenticate(), GET(), authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP (+4 more)

### Community 40 - "@testing-library/react"
Cohesion: 0.18
Nodes (7): @testing-library/react, HelpfulButton(), HelpfulButtonProps, LikeButton(), LikeButtonProps, Slider(), SliderProps

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.17
Nodes (13): @aws-sdk/client-s3, POST(), uploadImage(), s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey(), upload() (+5 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.16
Nodes (14): BOTTLE_ML, AboutPerfume(), AboutPerfumeProps, Notes(), NotesProps, STAGE_TITLE, PerfumeImage(), PerfumeImageProps (+6 more)

### Community 44 - "auth/store.ts"
Cohesion: 0.15
Nodes (21): createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), AuthState, User, RatingSummary() (+13 more)

### Community 45 - "checkout/types.ts"
Cohesion: 0.23
Nodes (12): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps, VesPaymentOptions() (+4 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "decants/actions.ts"
Cohesion: 0.15
Nodes (16): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, AdminDecantsManager(), AdminNoteRow, toAdminDecantRows() (+8 more)

### Community 48 - "admin/components/index.ts"
Cohesion: 0.13
Nodes (15): AdminNotesPage(), AdminAccordsManager(), AdminBrand(), AdminBrandProps, decant, perfume, {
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
}, AdminDesignersManager() (+7 more)

### Community 49 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 50 - "admin-orders-table.tsx"
Cohesion: 0.22
Nodes (11): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding() (+3 more)

### Community 51 - "add-to-cart.tsx"
Cohesion: 0.19
Nodes (11): createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder(), AddToCart() (+3 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 55 - "vitest"
Cohesion: 0.21
Nodes (9): vitest, ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage() (+1 more)

### Community 56 - "accords.ts"
Cohesion: 0.42
Nodes (5): createAccord(), deleteAccord(), updateAccord(), AdminAccordFormModal(), columns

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
Nodes (10): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+2 more)

### Community 64 - "date-picker.tsx"
Cohesion: 0.21
Nodes (9): class-variance-authority, date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants, Textarea, TextareaProps (+1 more)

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

### Community 88 - "use-favorites.ts"
Cohesion: 0.21
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 92 - "checkout.tsx"
Cohesion: 0.13
Nodes (20): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, PaymentPreferenceSelector() (+12 more)

### Community 93 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 95 - "perfume/[slug]/page.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), getPerfume, PageProps, PerfumePage(), META_DESCRIPTION_MAX_LENGTH, getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription() (+3 more)

### Community 96 - "home.tsx"
Cohesion: 0.20
Nodes (7): HomeProps, NewPerfumes(), BestSellers(), GenderCards(), GENDERS, BADGES, TrustBadges()

### Community 97 - "db.ts"
Cohesion: 0.36
Nodes (4): @prisma/adapter-pg, GET(), db, getActive()

### Community 98 - "app/layout.tsx"
Cohesion: 0.21
Nodes (9): lato, metadata, RootLayout(), viewport, DEFAULT_LOCALE, SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME (+1 more)

### Community 99 - "admin-note-form-modal.tsx"
Cohesion: 0.19
Nodes (18): createResource(), deleteResource(), requestResource(), updateResource(), deleteDecant(), createDesigner(), deleteDesigner(), updateDesigner() (+10 more)

### Community 100 - "admin-decant-form-modal.tsx"
Cohesion: 0.22
Nodes (12): createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, columns, AdminNoteFormModalProps, AdminResourceFormProps, AdminDecantRow (+4 more)

### Community 101 - "perfumes/types.ts"
Cohesion: 0.18
Nodes (14): ExplorerProps, NewPerfumesProps, BestSellersProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton() (+6 more)

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.12
Nodes (13): AppLayout(), { layoutState }, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS (+5 more)

### Community 103 - "@testing-library/user-event"
Cohesion: 0.20
Nodes (7): @testing-library/user-event, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, { uploadImageMock, createObjectURLMock, revokeObjectURLMock }, StarRating(), StarRatingProps

### Community 104 - "zod"
Cohesion: 0.12
Nodes (13): zod, AddCartItemInput, AddCartItemSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum (+5 more)

### Community 105 - "Input"
Cohesion: 0.31
Nodes (6): @boxicons/react, Input, InputProps, inputVariants, SearchInput(), SearchInputProps

### Community 106 - "Button"
Cohesion: 0.27
Nodes (6): EmptyState(), EmptyStateProps, { push }, Button, ButtonProps, buttonVariants

### Community 107 - "notes/actions.ts"
Cohesion: 0.22
Nodes (12): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateNoteInput (+4 more)

### Community 108 - "react"
Cohesion: 0.16
Nodes (10): react, getPerfumes(), GetPerfumesParams, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps, AdminRowActions(), AdminRowActionsProps (+2 more)

### Community 109 - "use-cart.ts"
Cohesion: 0.26
Nodes (8): getCart(), CartWithItems, useCart(), DecantSource, normalizeCartItems(), PerfumeSource, toCartProduct(), Perfume()

### Community 110 - "ui/index.ts"
Cohesion: 0.20
Nodes (6): CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, OrderSuccessModal(), OrderSuccessModalProps

### Community 111 - "admin-navbar.tsx"
Cohesion: 0.22
Nodes (6): metadata, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar()

### Community 112 - "blog/[slug]/page.tsx"
Cohesion: 0.45
Nodes (8): BlogPostPage(), generateMetadata(), getPost, PageProps, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription(), getAbsoluteUrl()

### Community 113 - "order-item-summary.tsx"
Cohesion: 0.33
Nodes (4): OrderItemSummary(), OrderItemSummaryProps, SizeBadge(), SizeBadgeProps

### Community 114 - "auth/components/index.ts"
Cohesion: 0.23
Nodes (6): AuthGuard(), { authState, push }, GuestGuard(), { authState, push }, Login(), Register()

### Community 115 - "@tanstack/react-query"
Cohesion: 0.27
Nodes (5): @tanstack/react-query, getAccords(), useAccords(), QueryProvider(), QueryProviderProps

### Community 118 - "app/opengraph-image.tsx"
Cohesion: 0.53
Nodes (3): alt, contentType, size

### Community 119 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 120 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 121 - "decants/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 122 - "admin-form-select.tsx"
Cohesion: 0.50
Nodes (3): AdminFormSelect(), AdminFormSelectProps, options

### Community 123 - "json-ld.tsx"
Cohesion: 0.50
Nodes (3): JsonLd(), JsonLdProps, JsonLdValue

## Knowledge Gaps
- **464 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+459 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 520 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `experience.tsx`, `rating-summary.tsx`, `filter-sheet.tsx`, `perfumes/actions.ts`, `blog/actions.ts`, `ROUTES`, `useAuth`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `framer-motion`, `lucide-react`, `admin/types.ts`, `Accords.tsx`, `@testing-library/react`, `image-upload.tsx`, `perfume.tsx`, `checkout/types.ts`, `admin/components/index.ts`, `table-pagination.tsx`, `admin-orders-table.tsx`, `add-to-cart.tsx`, `vitest`, `accords.ts`, `api/auth.ts`, `date-picker.tsx`, `isPrismaError`, `use-favorites.ts`, `checkout.tsx`, `find-your-vibe-item.tsx`, `perfume/[slug]/page.tsx`, `home.tsx`, `app/layout.tsx`, `admin-note-form-modal.tsx`, `admin-decant-form-modal.tsx`, `perfumes/types.ts`, `bottom-nav.tsx`, `@testing-library/user-event`, `Input`, `Button`, `use-cart.ts`, `ui/index.ts`, `admin-navbar.tsx`, `blog/[slug]/page.tsx`, `order-item-summary.tsx`, `auth/components/index.ts`, `@tanstack/react-query`, `rating.tsx`, `Checkout`, `dropdown.tsx`, `select.tsx`, `admin-form-select.tsx`, `json-ld.tsx`?**
  _High betweenness centrality (0.277) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `perfumes/actions.ts`, `verifyToken`, `blog/actions.ts`, `admin-dashboard.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `use-posts.ts`, `seasons/actions.ts`, `push/actions.ts`, `accords/actions.ts`, `designers/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `framer-motion`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `Accords.tsx`, `banners/actions.ts`, `orders/actions.ts`, `perfume.tsx`, `auth/store.ts`, `decants/actions.ts`, `admin/components/index.ts`, `admin-orders-table.tsx`, `accords.ts`, `database.ts`, `isPrismaError`, `find-your-vibe-item.tsx`, `home.tsx`, `db.ts`, `admin-note-form-modal.tsx`, `admin-decant-form-modal.tsx`, `perfumes/types.ts`, `notes/actions.ts`, `react`, `blog/[slug]/page.tsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `formatDate`, `cn`, `rating-summary.tsx`, `filter-sheet.tsx`, `ROUTES`, `useAuth`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `admin/types.ts`, `Accords.tsx`, `@testing-library/react`, `image-upload.tsx`, `perfume.tsx`, `admin/components/index.ts`, `table-pagination.tsx`, `admin-orders-table.tsx`, `add-to-cart.tsx`, `vitest`, `api/auth.ts`, `date-picker.tsx`, `use-favorites.ts`, `checkout.tsx`, `home.tsx`, `admin-note-form-modal.tsx`, `bottom-nav.tsx`, `@testing-library/user-event`, `react`, `ui/index.ts`, `admin-navbar.tsx`, `rating.tsx`, `dropdown.tsx`, `select.tsx`, `admin-form-select.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _464 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.06377551020408163 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._
- **Should `rating-summary.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._