# Graph Report - aura  (2026-12-27)

## Corpus Check
- 561 files · ~175,336 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1955 nodes · 5104 edges · 126 communities (111 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 86 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `995b2a40`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- experience.tsx
- useAuth
- filter-sheet.tsx
- rating-summary.tsx
- verifyToken
- blog/actions.ts
- authenticateAdmin
- use-push-subscription.ts
- admin-dashboard.tsx
- cart.tsx
- @prisma/client
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- orders/actions.ts
- dependencies
- perfume/[slug]/page.tsx
- seasons/actions.ts
- constants/index.ts
- push/actions.ts
- accords/actions.ts
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- longevities/actions.ts
- react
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
- auth/store.ts
- admin-orders-table.tsx
- Aura
- image-upload.tsx
- shared/components/index.ts
- payment-preference-selector.tsx
- checkout.tsx
- Estrategia SEO de Aura
- admin-decant-form-modal.tsx
- discount-code-form.tsx
- table-pagination.tsx
- perfumes/page.tsx
- add-to-cart.tsx
- db.ts
- scripts
- blog-detail.tsx
- top-bar.tsx
- categories-filter.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- home/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- auth/components/index.ts
- lucide-react
- blog/[slug]/page.tsx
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
- perfumes/types.ts
- run.ts
- perfumes/actions.ts
- isPrismaError
- admin-perfume-notes-field.tsx
- app/layout.tsx
- blog/[slug]/opengraph-image.tsx
- header.tsx
- auth-guard.tsx
- admin-designer-form-modal.tsx
- next
- perfume-box.tsx
- bottom-nav.tsx
- vitest
- AdminPerfumeRow
- accords/[id]/route.ts
- perfumes/route.ts
- admin-note-form-modal.tsx
- api/perfumes.ts
- cart-button.tsx
- admin-coupon-form-modal.tsx
- admin-navbar.tsx
- zod
- size-badge.tsx
- favorite-button.tsx
- home.tsx
- admin/components/index.ts
- notes/[id]/route.ts
- reviews/route.ts
- json-ld.tsx
- admin-order-status-summary.tsx
- Checkout
- admin-perfume-form-modal.tsx
- slider.tsx
- admin-delete-perfume-modal.test.tsx
- discount-code-form.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 182 edges
2. `@prisma/client` - 71 edges
3. `lucide-react` - 69 edges
4. `vitest` - 68 edges
5. `isPrismaError()` - 60 edges
6. `cn()` - 60 edges
7. `@testing-library/react` - 55 edges
8. `authenticateAdmin()` - 53 edges
9. `useAuth` - 49 edges
10. `@testing-library/user-event` - 36 edges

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

## Communities (126 total, 12 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.17
Nodes (9): PageProps, BlogList(), BlogListProps, PostCard(), PostCardProps, BlogProps, DateValue, formatDate() (+1 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.12
Nodes (22): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, GET(), GET(), POST(), { loginMock }, POST() (+14 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (35): class-variance-authority, AdminRowActions(), AdminRowActionsProps, OrderItemSummary(), OrderItemSummaryProps, PaymentNotice(), PaymentNoticeProps, SizeOption() (+27 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "useAuth"
Cohesion: 0.18
Nodes (20): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), useAuth, ReviewForm(), ReviewFormProps (+12 more)

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.13
Nodes (18): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+10 more)

### Community 6 - "rating-summary.tsx"
Cohesion: 0.08
Nodes (25): getReviews(), HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps (+17 more)

### Community 7 - "verifyToken"
Cohesion: 0.13
Nodes (26): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), POST(), VALID_CATEGORIES (+18 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.13
Nodes (21): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), create() (+13 more)

### Community 9 - "authenticateAdmin"
Cohesion: 0.20
Nodes (18): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), POST() (+10 more)

### Community 10 - "use-push-subscription.ts"
Cohesion: 0.29
Nodes (7): authHeaders(), subscribePush(), unsubscribePush(), PushNotificationManager(), getVapidPublicKey(), usePushSubscription, urlBase64ToUint8Array()

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.13
Nodes (19): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES (+11 more)

### Community 12 - "cart.tsx"
Cohesion: 0.15
Nodes (15): Cart(), CartDrawer(), CartHeader(), CartItem(), CartItemProps, CartItemSkeleton(), CartItemSkeletonProps, CartProgress() (+7 more)

### Community 13 - "@prisma/client"
Cohesion: 0.05
Nodes (39): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+31 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (29): name, private, version, @boxicons/react, date-fns, dotenv, eslint, eslint-config-next (+21 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.15
Nodes (14): AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding(), helper, designers (+6 more)

### Community 16 - "orders.tsx"
Cohesion: 0.11
Nodes (20): metadata, getOrders(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps (+12 more)

### Community 17 - "orders/actions.ts"
Cohesion: 0.12
Nodes (21): authenticate(), GET(), authenticate(), GET(), POST(), CouponCodeSchema, createOrder(), CURRENCY_MAP (+13 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "perfume/[slug]/page.tsx"
Cohesion: 0.32
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.12
Nodes (20): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE (+12 more)

### Community 22 - "push/actions.ts"
Cohesion: 0.17
Nodes (13): web-push, authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), EXPIRED_STATUS_CODES (+5 more)

### Community 23 - "accords/actions.ts"
Cohesion: 0.19
Nodes (12): AdminAccordsPage(), createAccord(), getAccords(), updateAccord(), getAdminList(), useAccords(), CreateAccordInput, CreateAccordSchema (+4 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.20
Nodes (14): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+6 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 28 - "react"
Cohesion: 0.10
Nodes (17): framer-motion, react, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome() (+9 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "formatPrice"
Cohesion: 0.27
Nodes (9): AdminSalesChart(), AdminSalesChartProps, AdminMonthlySale, OrderCard(), OrderItem, OrderItemCard(), OrderItemCardProps, paymentLabel() (+1 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.16
Nodes (19): clsx, AdminBrand(), AdminBrandProps, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps (+11 more)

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
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 39 - "auth/store.ts"
Cohesion: 0.14
Nodes (17): ROUTES, completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent() (+9 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.15
Nodes (14): @tanstack/react-table, AdminOrdersTable(), AdminOrdersTableProps, columns, features, getCellPadding(), getHeaderPadding(), helper (+6 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (12): @aws-sdk/client-s3, POST(), s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey(), upload(), UploadResult (+4 more)

### Community 43 - "shared/components/index.ts"
Cohesion: 0.11
Nodes (17): BOTTLE_ML, AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, AboutPerfume(), AboutPerfumeProps, Notes() (+9 more)

### Community 44 - "payment-preference-selector.tsx"
Cohesion: 0.23
Nodes (12): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps, VesPaymentOptions(), VesPaymentOptionsProps (+4 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.15
Nodes (22): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderSuccessModal() (+14 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-decant-form-modal.tsx"
Cohesion: 0.16
Nodes (15): createDecant(), deleteDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, columns, AdminFormSelect(), AdminFormSelectProps (+7 more)

### Community 48 - "discount-code-form.tsx"
Cohesion: 0.14
Nodes (13): DEFAULT_LOCALE, CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, calculateCouponDiscount(), roundCurrency(), toAppliedCoupon() (+5 more)

### Community 49 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.30
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_NOTE_OPTIONS_LIMIT, toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 51 - "add-to-cart.tsx"
Cohesion: 0.20
Nodes (12): createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder(), AppliedCoupon (+4 more)

### Community 52 - "db.ts"
Cohesion: 0.23
Nodes (11): @prisma/adapter-pg, authenticate(), DELETE(), GET(), POST(), POST(), db, create() (+3 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "blog-detail.tsx"
Cohesion: 0.21
Nodes (7): BlogDetail(), BlogDetailProps, BackButton(), { back }, BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 55 - "top-bar.tsx"
Cohesion: 0.29
Nodes (6): ShareStatus, { sharePage }, TopBar(), TopBarProps, sharePage(), SharePageResult

### Community 56 - "categories-filter.tsx"
Cohesion: 0.26
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "home/actions.ts"
Cohesion: 0.29
Nodes (7): GET(), HomePage(), revalidate, getHomePageData(), HomePageData, getBestSellingCards(), getActive()

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "auth/components/index.ts"
Cohesion: 0.19
Nodes (8): initialize(), AdminGuard(), { authState, replace }, AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 64 - "lucide-react"
Cohesion: 0.18
Nodes (11): lucide-react, columns, columns, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceColumn, AdminResourceManager(), AdminResourceManagerProps (+3 more)

### Community 65 - "blog/[slug]/page.tsx"
Cohesion: 0.45
Nodes (8): BlogPostPage(), generateMetadata(), getPost, PageProps, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription(), getAbsoluteUrl()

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

### Community 88 - "perfumes/types.ts"
Cohesion: 0.13
Nodes (20): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, useFavorites(), HomeProps, NewPerfumesProps (+12 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.13
Nodes (17): DELETE(), GET(), PUT(), RouteParams, ExplorerPage(), PageProps, revalidate, sitemap() (+9 more)

### Community 92 - "isPrismaError"
Cohesion: 0.29
Nodes (13): isPrismaError(), create(), remove(), syncPerfumeRating(), syncReviewVoteCounts(), update(), userSelect, voteReview() (+5 more)

### Community 93 - "admin-perfume-notes-field.tsx"
Cohesion: 0.25
Nodes (9): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField(), AdminPerfumeNotesFieldProps, STAGES, AdminNoteOption (+1 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.11
Nodes (15): lato, metadata, RootLayout(), viewport, alt, contentType, size, DEFAULT_CURRENCY (+7 more)

### Community 96 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 97 - "header.tsx"
Cohesion: 0.28
Nodes (3): Header(), MENU_ITEMS, Logo()

### Community 98 - "auth-guard.tsx"
Cohesion: 0.23
Nodes (5): metadata, metadata, AuthGuard(), { authState, push }, Favorites()

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.18
Nodes (13): createDesigner(), updateDesigner(), AdminDesignerFormModal(), AdminFormModal(), AdminFormModalProps, AdminFormErrors, toFirstErrorMap(), CreateDesignerInput (+5 more)

### Community 100 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next, metadata

### Community 101 - "perfume-box.tsx"
Cohesion: 0.21
Nodes (7): PerfumeBadge(), PerfumeBadgeProps, PerfumeBoxProps, PerfumePrice(), PerfumePriceProps, Rating(), RatingProps

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "vitest"
Cohesion: 0.17
Nodes (8): @testing-library/react, @testing-library/user-event, vitest, { setCartDrawerOpen }, { push }, OPTIONS, { uploadImageMock, createObjectURLMock, revokeObjectURLMock }, OPTIONS

### Community 104 - "AdminPerfumeRow"
Cohesion: 0.31
Nodes (8): deletePerfume(), AdminDashboardProps, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumeFormModalProps, AdminPerfumesTableProps, AdminPerfumeDesignerOption, AdminPerfumeRow

### Community 105 - "accords/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "perfumes/route.ts"
Cohesion: 0.48
Nodes (5): GET(), POST(), { authenticateAdminMock, createMock }, create(), getAll()

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.12
Nodes (23): API_ROUTES, deleteAccord(), getAuthHeaders(), createResource(), deleteResource(), requestResource(), updateResource(), deleteDesigner() (+15 more)

### Community 108 - "api/perfumes.ts"
Cohesion: 0.20
Nodes (10): getPerfumes(), GetPerfumesParams, usePerfumes(), CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, UpdatePerfumeInput, UpdatePerfumePayload (+2 more)

### Community 109 - "cart-button.tsx"
Cohesion: 0.17
Nodes (12): getCart(), AnimState, CartButton(), CartButtonProps, transitions, variants, useCart(), DecantSource (+4 more)

### Community 110 - "admin-coupon-form-modal.tsx"
Cohesion: 0.12
Nodes (22): createCoupon(), deleteCoupon(), updateCoupon(), validateCouponCode(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminCouponsManager(), columns (+14 more)

### Community 111 - "admin-navbar.tsx"
Cohesion: 0.17
Nodes (11): zustand, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps (+3 more)

### Community 112 - "zod"
Cohesion: 0.15
Nodes (12): zod, authenticate(), GET(), cartInclude, CartWithItems, getUserCart(), AddCartItemInput, AddCartItemSchema (+4 more)

### Community 114 - "favorite-button.tsx"
Cohesion: 0.50
Nodes (3): FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }

### Community 115 - "home.tsx"
Cohesion: 0.14
Nodes (13): AuraPlus(), ITEMS, Blog(), Designers, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps (+5 more)

### Community 116 - "admin/components/index.ts"
Cohesion: 0.12
Nodes (21): AdminDecantsPage(), AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, decant, perfume (+13 more)

### Community 117 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 118 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 119 - "json-ld.tsx"
Cohesion: 0.50
Nodes (3): JsonLd(), JsonLdProps, JsonLdValue

### Community 120 - "admin-order-status-summary.tsx"
Cohesion: 0.47
Nodes (5): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrderStatusSummary, orderStatusLabel()

### Community 122 - "admin-perfume-form-modal.tsx"
Cohesion: 0.24
Nodes (9): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume (+1 more)

## Knowledge Gaps
- **479 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 538 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `auth/actions.ts`, `cn`, `experience.tsx`, `useAuth`, `filter-sheet.tsx`, `rating-summary.tsx`, `use-push-subscription.ts`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `perfume/[slug]/page.tsx`, `constants/index.ts`, `accords/actions.ts`, `formatPrice`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `auth/store.ts`, `admin-orders-table.tsx`, `image-upload.tsx`, `shared/components/index.ts`, `payment-preference-selector.tsx`, `checkout.tsx`, `admin-decant-form-modal.tsx`, `discount-code-form.tsx`, `table-pagination.tsx`, `add-to-cart.tsx`, `blog-detail.tsx`, `top-bar.tsx`, `categories-filter.tsx`, `auth/components/index.ts`, `lucide-react`, `blog/[slug]/page.tsx`, `perfumes/types.ts`, `perfumes/actions.ts`, `admin-perfume-notes-field.tsx`, `app/layout.tsx`, `header.tsx`, `auth-guard.tsx`, `admin-designer-form-modal.tsx`, `perfume-box.tsx`, `bottom-nav.tsx`, `vitest`, `AdminPerfumeRow`, `admin-note-form-modal.tsx`, `cart-button.tsx`, `admin-coupon-form-modal.tsx`, `admin-navbar.tsx`, `size-badge.tsx`, `favorite-button.tsx`, `home.tsx`, `json-ld.tsx`, `admin-order-status-summary.tsx`, `Checkout`, `admin-perfume-form-modal.tsx`, `slider.tsx`?**
  _High betweenness centrality (0.264) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `useAuth`, `blog/actions.ts`, `admin-dashboard.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `orders/actions.ts`, `seasons/actions.ts`, `push/actions.ts`, `accords/actions.ts`, `designers/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `react`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `banners/actions.ts`, `admin-orders-table.tsx`, `shared/components/index.ts`, `admin-decant-form-modal.tsx`, `discount-code-form.tsx`, `db.ts`, `blog-detail.tsx`, `categories-filter.tsx`, `home/actions.ts`, `lucide-react`, `blog/[slug]/page.tsx`, `perfumes/types.ts`, `perfumes/actions.ts`, `isPrismaError`, `admin-perfume-notes-field.tsx`, `admin-designer-form-modal.tsx`, `admin-note-form-modal.tsx`, `api/perfumes.ts`, `admin-coupon-form-modal.tsx`, `zod`, `home.tsx`, `admin/components/index.ts`, `admin-order-status-summary.tsx`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Why does `zod` connect `zod` to `admin-designer-form-modal.tsx`, `banners/actions.ts`, `auth/store.ts`, `blog/actions.ts`, `admin-note-form-modal.tsx`, `api/perfumes.ts`, `package.json`, `admin-coupon-form-modal.tsx`, `admin-decant-form-modal.tsx`, `orders/actions.ts`, `seasons/actions.ts`, `push/actions.ts`, `accords/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `isPrismaError`, `sillages/actions.ts`, `tags/actions.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `auth/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07197763801537387 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._