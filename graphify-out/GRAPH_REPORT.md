# Graph Report - aura  (2026-12-27)

## Corpus Check
- 547 files · ~172,887 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1927 nodes · 4928 edges · 116 communities (103 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 86 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `251c2a50`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- VoteCategory
- rating-summary.tsx
- ui/index.ts
- perfumes/[id]/route.ts
- verifyToken
- posts/[id]/route.ts
- coupons/actions.ts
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
- constants/index.ts
- push/actions.ts
- accords/actions.ts
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- isPrismaError
- Button
- sillages/actions.ts
- tags/actions.ts
- formatPrice
- compilerOptions
- devDependencies
- admin/types.ts
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- orders/actions.ts
- admin/components/index.ts
- Aura
- image-upload.tsx
- react
- blog/actions.ts
- checkout.tsx
- Estrategia SEO de Aura
- decants/actions.ts
- types/index.ts
- admin-orders-table.tsx
- perfumes/page.tsx
- use-cart.ts
- db.ts
- scripts
- admin.ts
- cart-button.tsx
- accords.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- database.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- blog/[slug]/opengraph-image.tsx
- shared/components/index.ts
- reviews/actions.ts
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
- perfumes/actions.ts
- experience.tsx
- breadcrumbs.tsx
- app/layout.tsx
- home.tsx
- zod
- blog-list.tsx
- admin-coupon-form-modal.tsx
- categories-filter.tsx
- perfumes/components/index.ts
- bottom-nav.tsx
- lucide-react
- blog/schema.ts
- perfumes/[id]/vote/route.ts
- empty-state.tsx
- admin-note-form-modal.tsx
- api/perfumes.ts
- explorer/page.tsx
- discount-code-form.tsx
- vibes/actions.ts
- PaginationParams
- size-badge.tsx
- dropdown.tsx
- admin-perfume-form-modal.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 181 edges
2. `@prisma/client` - 71 edges
3. `lucide-react` - 69 edges
4. `vitest` - 60 edges
5. `isPrismaError()` - 60 edges
6. `cn()` - 60 edges
7. `@testing-library/react` - 52 edges
8. `useAuth` - 43 edges
9. `@testing-library/user-event` - 35 edges
10. `ApiResult` - 35 edges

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
- 5-file cycle: `src/modules/cart/components/cart.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart.tsx`
- 5-file cycle: `src/modules/cart/components/cart-item.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart-item.tsx`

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

## Communities (116 total, 10 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.43
Nodes (5): BlogDetail(), BlogDetailProps, DateValue, formatDate(), formatRelativeDate()

### Community 1 - "auth/actions.ts"
Cohesion: 0.15
Nodes (16): GET(), GET(), POST(), GET(), POST(), getGoogleAuthUrl(), getMe(), googleCallback() (+8 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (26): class-variance-authority, OrderItemSummary(), OrderItemSummaryProps, PaymentNotice(), PaymentNoticeProps, SizeOption(), SizeOptionProps, Avatar() (+18 more)

### Community 3 - "VoteCategory"
Cohesion: 0.15
Nodes (14): StatBar(), StatBarProps, VoteOption, VoteSection(), VoteSectionProps, useExperienceVote(), VoteParams, VoteCategory (+6 more)

### Community 4 - "rating-summary.tsx"
Cohesion: 0.08
Nodes (40): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingAverage(), RatingAverageProps (+32 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 7 - "verifyToken"
Cohesion: 0.15
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+14 more)

### Community 8 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 9 - "coupons/actions.ts"
Cohesion: 0.12
Nodes (25): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), POST() (+17 more)

### Community 10 - "useAuth"
Cohesion: 0.15
Nodes (14): authHeaders(), subscribePush(), unsubscribePush(), AccountHeader(), AdminCouponsManager(), columns, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, AdminResourceColumn (+6 more)

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.13
Nodes (20): ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts(), AdminInventoryAlertsProps, AdminRecentOrders() (+12 more)

### Community 12 - "cart.tsx"
Cohesion: 0.16
Nodes (11): Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, AppLayout() (+3 more)

### Community 13 - "seed.ts"
Cohesion: 0.10
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (29): name, private, version, @boxicons/react, date-fns, dotenv, eslint, eslint-config-next (+21 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.14
Nodes (15): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding() (+7 more)

### Community 16 - "orders.tsx"
Cohesion: 0.09
Nodes (28): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+20 more)

### Community 17 - "@prisma/client"
Cohesion: 0.20
Nodes (7): @prisma/client, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), useTags(), useVibes()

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
Cohesion: 0.05
Nodes (43): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD (+35 more)

### Community 22 - "push/actions.ts"
Cohesion: 0.17
Nodes (13): web-push, authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), EXPIRED_STATUS_CODES (+5 more)

### Community 23 - "accords/actions.ts"
Cohesion: 0.30
Nodes (9): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, getAdminList(), getOne(), remove() (+1 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.22
Nodes (13): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+5 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 27 - "isPrismaError"
Cohesion: 0.19
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+8 more)

### Community 28 - "Button"
Cohesion: 0.15
Nodes (12): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+4 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "formatPrice"
Cohesion: 0.17
Nodes (11): CartItem(), CartItemProps, CartProgress(), CartProgressProps, QuantityStepper(), QuantityStepperProps, OrderSummary(), OrderSummaryProps (+3 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.15
Nodes (20): clsx, zustand, AdminBrand(), AdminBrandProps, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+12 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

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
Cohesion: 0.20
Nodes (14): authenticate(), GET(), authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP (+6 more)

### Community 40 - "admin/components/index.ts"
Cohesion: 0.18
Nodes (8): metadata, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), AdminRowActions(), AdminRowActionsProps

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.15
Nodes (14): @aws-sdk/client-s3, POST(), UploadedImage, uploadImage(), s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey() (+6 more)

### Community 43 - "react"
Cohesion: 0.09
Nodes (22): react, BOTTLE_ML, AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, AboutPerfume(), AboutPerfumeProps (+14 more)

### Community 44 - "blog/actions.ts"
Cohesion: 0.31
Nodes (7): GET(), POST(), BlogPage(), PageProps, create(), getAll(), BlogList()

### Community 45 - "checkout.tsx"
Cohesion: 0.11
Nodes (31): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderSuccessModal() (+23 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "decants/actions.ts"
Cohesion: 0.13
Nodes (18): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, AdminDecantsManager(), AdminDecantRow, toAdminDecantRows() (+10 more)

### Community 48 - "types/index.ts"
Cohesion: 0.25
Nodes (12): API_ROUTES, deleteCoupon(), createResource(), deleteResource(), requestResource(), updateResource(), createDecant(), deleteDecant() (+4 more)

### Community 49 - "admin-orders-table.tsx"
Cohesion: 0.11
Nodes (18): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+10 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.36
Nodes (7): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 51 - "use-cart.ts"
Cohesion: 0.08
Nodes (29): metadata, getCart(), createOrder(), CartWithItems, useCart(), GuestCartStore, useCartStore, CartData (+21 more)

### Community 52 - "db.ts"
Cohesion: 0.25
Nodes (10): authenticate(), DELETE(), GET(), POST(), POST(), db, create(), getByIds() (+2 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "admin.ts"
Cohesion: 0.18
Nodes (10): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_NOTIFICATIONS (+2 more)

### Community 55 - "cart-button.tsx"
Cohesion: 0.19
Nodes (10): AnimState, CartButton(), CartButtonProps, transitions, variants, ShareStatus, TopBar(), TopBarProps (+2 more)

### Community 56 - "accords.ts"
Cohesion: 0.11
Nodes (18): createAccord(), deleteAccord(), getAccords(), updateAccord(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput (+10 more)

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

### Community 63 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 64 - "shared/components/index.ts"
Cohesion: 0.31
Nodes (6): AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps, ApiError, ApiResult, ApiSuccess

### Community 65 - "reviews/actions.ts"
Cohesion: 0.16
Nodes (22): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+14 more)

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

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.27
Nodes (9): HomePage(), revalidate, getHomePageData(), CATEGORY_MODEL_MAP, getBestSellingCards(), getCards(), AdminPerfume, GetPerfumesParams (+1 more)

### Community 92 - "experience.tsx"
Cohesion: 0.33
Nodes (8): Experience(), ExperienceProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS, SILLAGE_OPTIONS, TIME_OF_DAY_OPTIONS

### Community 93 - "breadcrumbs.tsx"
Cohesion: 0.24
Nodes (5): BackButton(), { back }, BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 95 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 96 - "home.tsx"
Cohesion: 0.13
Nodes (14): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), HomeProps, BestSellers() (+6 more)

### Community 97 - "zod"
Cohesion: 0.14
Nodes (12): zod, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema, createSlug() (+4 more)

### Community 98 - "blog-list.tsx"
Cohesion: 0.32
Nodes (3): BlogListProps, PostCard(), PostCardProps

### Community 99 - "admin-coupon-form-modal.tsx"
Cohesion: 0.19
Nodes (16): createCoupon(), updateCoupon(), createDesigner(), updateDesigner(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminDecantFormModalProps, AdminDesignerFormModal() (+8 more)

### Community 100 - "categories-filter.tsx"
Cohesion: 0.39
Nodes (4): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton()

### Community 101 - "perfumes/components/index.ts"
Cohesion: 0.12
Nodes (18): ExplorerProps, HomePageData, NewPerfumes(), NewPerfumesProps, BestSellersProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox() (+10 more)

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "lucide-react"
Cohesion: 0.07
Nodes (29): lucide-react, @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, AdminFormSelect(), AdminFormSelectProps (+21 more)

### Community 104 - "blog/schema.ts"
Cohesion: 0.33
Nodes (6): CreatePostInput, CreatePostSchema, CreatePostSchemaBase, createSlug(), UpdatePostInput, UpdatePostSchema

### Community 105 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 106 - "empty-state.tsx"
Cohesion: 0.40
Nodes (3): EmptyState(), EmptyStateProps, { push }

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.12
Nodes (22): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, createNote(), deleteNote(), updateNote() (+14 more)

### Community 108 - "api/perfumes.ts"
Cohesion: 0.16
Nodes (13): deletePerfume(), getPerfumes(), GetPerfumesParams, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, usePerfumes(), CreatePerfumeInput, CreatePerfumeSchema (+5 more)

### Community 109 - "explorer/page.tsx"
Cohesion: 0.40
Nodes (3): ExplorerPage(), PageProps, Explorer()

### Community 110 - "discount-code-form.tsx"
Cohesion: 0.17
Nodes (14): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useValidateCoupon(), ApplyCouponInput, CouponData, DiscountType (+6 more)

### Community 119 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 122 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (19): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes (+11 more)

## Knowledge Gaps
- **474 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+469 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 533 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `VoteCategory`, `rating-summary.tsx`, `ui/index.ts`, `useAuth`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `constants/index.ts`, `Button`, `formatPrice`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `admin/components/index.ts`, `image-upload.tsx`, `blog/actions.ts`, `checkout.tsx`, `types/index.ts`, `admin-orders-table.tsx`, `use-cart.ts`, `cart-button.tsx`, `accords.ts`, `shared/components/index.ts`, `use-favorites.ts`, `experience.tsx`, `breadcrumbs.tsx`, `app/layout.tsx`, `home.tsx`, `blog-list.tsx`, `admin-coupon-form-modal.tsx`, `categories-filter.tsx`, `perfumes/components/index.ts`, `bottom-nav.tsx`, `lucide-react`, `empty-state.tsx`, `admin-note-form-modal.tsx`, `api/perfumes.ts`, `explorer/page.tsx`, `discount-code-form.tsx`, `size-badge.tsx`, `dropdown.tsx`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `rating-summary.tsx`, `verifyToken`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `use-posts.ts`, `seasons/actions.ts`, `constants/index.ts`, `push/actions.ts`, `accords/actions.ts`, `designers/actions.ts`, `feelings/actions.ts`, `isPrismaError`, `Button`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `banners/actions.ts`, `orders/actions.ts`, `react`, `decants/actions.ts`, `types/index.ts`, `admin-orders-table.tsx`, `db.ts`, `admin.ts`, `accords.ts`, `database.ts`, `reviews/actions.ts`, `perfumes/actions.ts`, `experience.tsx`, `app/layout.tsx`, `home.tsx`, `blog-list.tsx`, `admin-coupon-form-modal.tsx`, `categories-filter.tsx`, `admin-note-form-modal.tsx`, `api/perfumes.ts`, `discount-code-form.tsx`, `vibes/actions.ts`, `PaginationParams`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _474 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0824524312896406 - nodes in this community are weakly interconnected._
- **Should `rating-summary.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07853107344632769 - nodes in this community are weakly interconnected._
- **Should `ui/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09957325746799431 - nodes in this community are weakly interconnected._