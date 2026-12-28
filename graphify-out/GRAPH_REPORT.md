# Graph Report - aura  (2026-12-27)

## Corpus Check
- 615 files · ~187,617 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2074 nodes · 5748 edges · 126 communities (114 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5e0b32a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- experience.tsx
- reviews/types.ts
- react
- review-card.tsx
- verifyToken
- payment-components.test.tsx
- @prisma/client
- bottom-nav.tsx
- lucide-react
- cart-button.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- home.tsx
- dependencies
- coupons.ts
- seasons/actions.ts
- coupons/actions.ts
- tags/actions.ts
- use-create-order.ts
- parsePaginationParams
- designers/actions.ts
- isPrismaError
- longevities/actions.ts
- collapsible-section.tsx
- sillages/actions.ts
- blog/actions.ts
- similar-accords.tsx
- compilerOptions
- devDependencies
- admin/types.ts
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- note-perfumes.tsx
- api/auth.ts
- admin-orders-table.tsx
- Aura
- image-upload.tsx
- categories-filter.tsx
- add-to-cart.tsx
- checkout.tsx
- Estrategia SEO de Aura
- accords.ts
- cart.tsx
- database.ts
- perfumes/page.tsx
- format-price.ts
- favorites/route.ts
- scripts
- top-bar.tsx
- review-form.tsx
- admin.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- ApiResult
- Decant Size Option
- Olfactive Notes Vocabulary
- perfume-box.tsx
- perfume.tsx
- admin-perfume-form-modal.tsx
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
- admin-resource-manager.tsx
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- PerfumeCard
- run.ts
- perfumes/actions.ts
- reviews/[id]/route.ts
- api/perfumes.ts
- app/layout.tsx
- use-posts.ts
- auth-cookie.ts
- useAuth
- admin-designer-form-modal.tsx
- shared/components/index.ts
- perfumes/[id]/vote/route.ts
- reviews/route.ts
- vitest
- useFavorites
- authenticateAdmin
- config.ts
- admin-note-form-modal.tsx
- notifications/actions.ts
- admin/layout.tsx
- admin-coupons-manager.tsx
- admin-navbar-components.test.tsx
- banners/actions.ts
- table-pagination.tsx
- @tanstack/react-query
- calculateCouponDiscount
- admin/components/index.ts
- notes/actions.ts
- breadcrumbs.tsx
- rating-summary.tsx
- rating.tsx
- cart-item.tsx
- orders/actions.ts
- constants/index.ts
- admin-perfume-form-modal.test.tsx
- like-button.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 113 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 78 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `cn()` - 62 edges
8. `isPrismaError()` - 60 edges
9. `useAuth` - 54 edges
10. `authenticateAdmin()` - 53 edges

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

## Communities (126 total, 9 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.18
Nodes (13): columns, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+5 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.13
Nodes (19): GET(), GET(), POST(), { loginMock }, GET(), POST(), setAuthSessionCookie(), getGoogleAuthUrl() (+11 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (35): @boxicons/react, class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, EmptyState() (+27 more)

### Community 3 - "experience.tsx"
Cohesion: 0.06
Nodes (43): framer-motion, metadata, FavoriteButton(), FavoriteButtonProps, Favorites(), FindYourVibe(), FindYourVibeProps, FindYourVibeItem() (+35 more)

### Community 4 - "reviews/types.ts"
Cohesion: 0.26
Nodes (11): deleteReview(), voteReview(), reviewsKeys, useDeleteReview(), useReviews(), useVoteReview(), VoteVariables, GetReviewsData (+3 more)

### Community 5 - "react"
Cohesion: 0.10
Nodes (22): react, getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps (+14 more)

### Community 6 - "review-card.tsx"
Cohesion: 0.14
Nodes (14): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+11 more)

### Community 8 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 9 - "@prisma/client"
Cohesion: 0.17
Nodes (16): @prisma/client, AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST() (+8 more)

### Community 10 - "bottom-nav.tsx"
Cohesion: 0.14
Nodes (12): AppLayout(), { layoutState }, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS (+4 more)

### Community 11 - "lucide-react"
Cohesion: 0.15
Nodes (24): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, ROUTES, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard() (+16 more)

### Community 12 - "cart-button.tsx"
Cohesion: 0.18
Nodes (12): getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, transitions, variants, useCart() (+4 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (28): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+20 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.13
Nodes (18): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumesTable(), createColumns(), features (+10 more)

### Community 16 - "orders.tsx"
Cohesion: 0.12
Nodes (25): OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge() (+17 more)

### Community 17 - "home.tsx"
Cohesion: 0.24
Nodes (9): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post, NewPerfumes() (+1 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+16 more)

### Community 19 - "coupons.ts"
Cohesion: 0.22
Nodes (9): validateCouponCode(), useValidateCoupon(), ApplyCouponInput, ApplyCouponSchema, couponFields, CreateCouponInput, DiscountTypeEnum, UpdateCouponInput (+1 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "coupons/actions.ts"
Cohesion: 0.29
Nodes (11): AdminCouponsPage(), GET(), POST(), POST(), create(), getAdminList(), getAll(), getOne() (+3 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

### Community 23 - "use-create-order.ts"
Cohesion: 0.19
Nodes (7): createOrder(), getOrders(), useCreateOrder(), OrdersPage(), { ordersState }, useOrders(), CreateOrderInput

### Community 24 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.27
Nodes (11): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+3 more)

### Community 26 - "isPrismaError"
Cohesion: 0.19
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+8 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.15
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GetPostsParams, getOne(), remove(), update() (+8 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "blog/actions.ts"
Cohesion: 0.10
Nodes (24): zod, DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage() (+16 more)

### Community 31 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.20
Nodes (18): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+10 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "note-perfumes.tsx"
Cohesion: 0.21
Nodes (8): NotePerfumes(), NotePerfumesProps, assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote

### Community 39 - "api/auth.ts"
Cohesion: 0.06
Nodes (36): metadata, metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS (+28 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.20
Nodes (12): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding() (+4 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "add-to-cart.tsx"
Cohesion: 0.26
Nodes (9): zustand, GuestCartStore, CartProduct, GuestCartItem, AppliedCoupon, AddToCart(), AddToCartProps, { addItem } (+1 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.11
Nodes (29): metadata, CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, item (+21 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "accords.ts"
Cohesion: 0.14
Nodes (17): deleteAccord(), getAccords(), createResource(), deleteResource(), requestResource(), updateResource(), deleteDecant(), useAccords() (+9 more)

### Community 48 - "cart.tsx"
Cohesion: 0.15
Nodes (16): CartAuraPlusCard(), Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps (+8 more)

### Community 49 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.33
Nodes (7): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 51 - "format-price.ts"
Cohesion: 0.24
Nodes (7): DEFAULT_LOCALE, CreateCouponSchema, baseCoupon, getCouponValidationError(), FormatPriceOptions, formatUsd(), PriceValue

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 55 - "review-form.tsx"
Cohesion: 0.31
Nodes (7): createReview(), updateReview(), ReviewForm(), ReviewFormProps, useCreateReview(), useUpdateReview(), ReviewWithUser

### Community 56 - "admin.ts"
Cohesion: 0.20
Nodes (9): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES (+1 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "ApiResult"
Cohesion: 0.13
Nodes (16): server-only, POST(), GET(), db, cartInclude, AddCartItemInput, AddCartItemSchema, getByIds() (+8 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "perfume-box.tsx"
Cohesion: 0.32
Nodes (7): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 64 - "perfume.tsx"
Cohesion: 0.16
Nodes (13): BOTTLE_ML, AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, SizeOption(), SizeOptionProps (+5 more)

### Community 65 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (16): AdminFormSelect(), AdminFormSelectProps, options, AdminPerfumeFormModalProps, FormErrors, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField() (+8 more)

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

### Community 79 - "admin-resource-manager.tsx"
Cohesion: 0.24
Nodes (9): columns, items, { refresh }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManager(), AdminResourceManagerProps, AdminRowActions() (+1 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "PerfumeCard"
Cohesion: 0.15
Nodes (16): HomePageData, HomeProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS (+8 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.12
Nodes (19): GET(), POST(), { authenticateAdminMock, createMock }, ExplorerPage(), PageProps, HomePage(), revalidate, getHomePageData() (+11 more)

### Community 92 - "reviews/[id]/route.ts"
Cohesion: 0.35
Nodes (10): authenticate(), DELETE(), PUT(), RouteParams, create(), remove(), syncPerfumeRating(), syncReviewVoteCounts() (+2 more)

### Community 93 - "api/perfumes.ts"
Cohesion: 0.12
Nodes (18): getAuthHeaders(), createPerfume(), deletePerfume(), getPerfumes(), GetPerfumesParams, updatePerfume(), UploadedImage, uploadImage() (+10 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.06
Nodes (41): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+33 more)

### Community 96 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 97 - "auth-cookie.ts"
Cohesion: 0.50
Nodes (4): POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie()

### Community 98 - "useAuth"
Cohesion: 0.16
Nodes (14): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth, NotificationManager() (+6 more)

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.19
Nodes (12): createDesigner(), deleteDesigner(), updateDesigner(), AdminDesignerFormModal(), columns, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase (+4 more)

### Community 100 - "shared/components/index.ts"
Cohesion: 0.18
Nodes (20): createAccord(), updateAccord(), createCoupon(), updateCoupon(), createDecant(), updateDecant(), AdminAccordFormModal(), success (+12 more)

### Community 101 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 102 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 103 - "vitest"
Cohesion: 0.09
Nodes (19): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, orders, { pathname, push }, submenu (+11 more)

### Community 104 - "useFavorites"
Cohesion: 0.40
Nodes (6): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, useFavorites()

### Community 105 - "authenticateAdmin"
Cohesion: 0.14
Nodes (24): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), DELETE(), GET() (+16 more)

### Community 106 - "config.ts"
Cohesion: 0.29
Nodes (6): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.23
Nodes (11): createNote(), deleteNote(), updateNote(), AdminNoteFormModal(), columns, AdminNoteRow, CreateNoteInput, CreateNoteSchema (+3 more)

### Community 108 - "notifications/actions.ts"
Cohesion: 0.15
Nodes (16): web-push, authenticate(), POST(), authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto (+8 more)

### Community 109 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 110 - "admin-coupons-manager.tsx"
Cohesion: 0.21
Nodes (10): deleteCoupon(), AdminCouponsManager(), columns, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useCartStore (+2 more)

### Community 111 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 112 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 113 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 114 - "@tanstack/react-query"
Cohesion: 0.47
Nodes (3): @tanstack/react-query, QueryProvider(), QueryProviderProps

### Community 115 - "calculateCouponDiscount"
Cohesion: 0.60
Nodes (3): calculateCouponDiscount(), roundCurrency(), toAppliedCoupon()

### Community 116 - "admin/components/index.ts"
Cohesion: 0.14
Nodes (15): AdminAccordsPage(), AdminDesignersPage(), getAdminList(), AdminAccordsManager(), columns, decant, perfume, {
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
} (+7 more)

### Community 117 - "notes/actions.ts"
Cohesion: 0.18
Nodes (14): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, generateMetadata(), getNote, NotePerfumesPage() (+6 more)

### Community 118 - "breadcrumbs.tsx"
Cohesion: 0.50
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 119 - "rating-summary.tsx"
Cohesion: 0.19
Nodes (12): getReviews(), RatingSummary(), RatingSummaryProps, response, { remove, vote, create, update }, ReviewList(), ReviewSortMenu(), ReviewSortMenuProps (+4 more)

### Community 121 - "cart-item.tsx"
Cohesion: 0.21
Nodes (8): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, SizeBadge(), SizeBadgeProps

### Community 123 - "orders/actions.ts"
Cohesion: 0.15
Nodes (16): authenticate(), GET(), POST(), CouponCodeSchema, createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders() (+8 more)

### Community 124 - "constants/index.ts"
Cohesion: 0.14
Nodes (9): API_ROUTES, getActiveBanners(), getTags(), getActiveVibes(), AdminBrand(), AdminBrandProps, useBanners(), useTags() (+1 more)

### Community 127 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume

## Knowledge Gaps
- **523 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+518 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 582 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `like-button.tsx`, `cn`, `experience.tsx`, `review-card.tsx`, `payment-components.test.tsx`, `bottom-nav.tsx`, `lucide-react`, `cart-button.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `home.tsx`, `collapsible-section.tsx`, `blog/actions.ts`, `similar-accords.tsx`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `note-perfumes.tsx`, `api/auth.ts`, `admin-orders-table.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `add-to-cart.tsx`, `checkout.tsx`, `cart.tsx`, `top-bar.tsx`, `review-form.tsx`, `perfume-box.tsx`, `perfume.tsx`, `admin-perfume-form-modal.tsx`, `admin-resource-manager.tsx`, `PerfumeCard`, `perfumes/actions.ts`, `app/layout.tsx`, `useAuth`, `admin-designer-form-modal.tsx`, `shared/components/index.ts`, `vitest`, `useFavorites`, `admin-note-form-modal.tsx`, `admin/layout.tsx`, `admin-coupons-manager.tsx`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `@tanstack/react-query`, `admin/components/index.ts`, `notes/actions.ts`, `breadcrumbs.tsx`, `rating-summary.tsx`, `rating.tsx`, `cart-item.tsx`, `constants/index.ts`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `reviews/types.ts`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `home.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `designers/actions.ts`, `isPrismaError`, `longevities/actions.ts`, `sillages/actions.ts`, `similar-accords.tsx`, `admin/types.ts`, `note-perfumes.tsx`, `admin-orders-table.tsx`, `categories-filter.tsx`, `accords.ts`, `database.ts`, `admin.ts`, `ApiResult`, `admin-perfume-form-modal.tsx`, `PerfumeCard`, `perfumes/actions.ts`, `api/perfumes.ts`, `app/layout.tsx`, `use-posts.ts`, `admin-designer-form-modal.tsx`, `shared/components/index.ts`, `authenticateAdmin`, `admin-note-form-modal.tsx`, `notifications/actions.ts`, `admin-coupons-manager.tsx`, `banners/actions.ts`, `calculateCouponDiscount`, `admin/components/index.ts`, `notes/actions.ts`, `orders/actions.ts`, `constants/index.ts`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `formatDate`, `auth/actions.ts`, `cn`, `experience.tsx`, `like-button.tsx`, `react`, `review-card.tsx`, `payment-components.test.tsx`, `bottom-nav.tsx`, `lucide-react`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `home.tsx`, `use-create-order.ts`, `parsePaginationParams`, `collapsible-section.tsx`, `similar-accords.tsx`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `note-perfumes.tsx`, `api/auth.ts`, `image-upload.tsx`, `categories-filter.tsx`, `add-to-cart.tsx`, `checkout.tsx`, `cart.tsx`, `format-price.ts`, `top-bar.tsx`, `perfume-box.tsx`, `perfume.tsx`, `admin-perfume-form-modal.tsx`, `admin-resource-manager.tsx`, `PerfumeCard`, `perfumes/actions.ts`, `api/perfumes.ts`, `app/layout.tsx`, `auth-cookie.ts`, `useAuth`, `shared/components/index.ts`, `admin/layout.tsx`, `admin-coupons-manager.tsx`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `@tanstack/react-query`, `admin/components/index.ts`, `breadcrumbs.tsx`, `rating-summary.tsx`, `rating.tsx`, `cart-item.tsx`, `admin-perfume-form-modal.test.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _523 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07372549019607844 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._