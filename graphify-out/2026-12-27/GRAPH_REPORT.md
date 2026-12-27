# Graph Report - aura  (2026-12-27)

## Corpus Check
- 555 files · ~174,554 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1942 nodes · 5050 edges · 125 communities (114 shown, 8 thin omitted)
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
- rating-summary.tsx
- ui/index.ts
- review-card.tsx
- verifyToken
- blog/actions.ts
- authenticateAdmin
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
- designers/[id]/route.ts
- db.ts
- longevities/actions.ts
- framer-motion
- sillages/actions.ts
- tags/actions.ts
- format-price.ts
- compilerOptions
- devDependencies
- admin/types.ts
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- isPrismaError
- login.tsx
- admin/components/index.ts
- Aura
- uploads/actions.ts
- perfume.tsx
- payment-preference-selector.tsx
- checkout.tsx
- Estrategia SEO de Aura
- admin-decant-form-modal.tsx
- react
- table-pagination.tsx
- perfumes/page.tsx
- discount-code-form.tsx
- favorites/actions.ts
- scripts
- admin-notifications-button.tsx
- top-bar.tsx
- admin-catalog-managers.test.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- Button
- Decant Size Option
- Olfactive Notes Vocabulary
- auth/components/index.ts
- types/index.ts
- reviews/[id]/route.ts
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
- reviews/actions.ts
- date-picker.tsx
- app/layout.tsx
- home.tsx
- designers.ts
- auth-guard.tsx
- admin-designer-form-modal.tsx
- account-page.tsx
- perfume-box.tsx
- bottom-nav.tsx
- vitest
- AdminPerfumeRow
- perfumes/[id]/vote/route.ts
- shared/components/index.ts
- admin-note-form-modal.tsx
- zod
- cart-button.tsx
- orders/actions.ts
- lucide-react
- cart/actions.ts
- size-badge.tsx
- Input
- find-your-vibe-item.tsx
- decants/[id]/route.ts
- notes/[id]/route.ts
- reviews/route.ts
- filter-designer.tsx
- admin-order-status-summary.tsx
- review-sort-menu.tsx
- admin-perfume-form-modal.tsx
- designers/route.ts
- rating.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 182 edges
2. `@prisma/client` - 71 edges
3. `lucide-react` - 69 edges
4. `vitest` - 65 edges
5. `isPrismaError()` - 60 edges
6. `cn()` - 60 edges
7. `@testing-library/react` - 54 edges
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

## Communities (125 total, 8 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.07
Nodes (26): BlogPage(), PageProps, columns, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+18 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.16
Nodes (16): bcryptjs, jose, GET(), GET(), POST(), GET(), POST(), getSecret() (+8 more)

### Community 2 - "cn"
Cohesion: 0.11
Nodes (17): SizeOption(), SizeOptionProps, EmptyState(), EmptyStateProps, { push }, Avatar(), AvatarProps, Checkbox (+9 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "rating-summary.tsx"
Cohesion: 0.20
Nodes (16): @tanstack/react-query, createReview(), deleteReview(), getReviews(), voteReview(), RatingSummary(), RatingSummaryProps, reviewsKeys (+8 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.15
Nodes (15): FilterButton(), FilterGender(), FilterGenderProps, GENDERS, FilterPrice(), FilterPriceProps, FilterSheet(), FilterSheetProps (+7 more)

### Community 6 - "review-card.tsx"
Cohesion: 0.11
Nodes (16): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+8 more)

### Community 7 - "verifyToken"
Cohesion: 0.24
Nodes (13): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST(), getTokenFromHeaders() (+5 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.17
Nodes (17): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+9 more)

### Community 9 - "authenticateAdmin"
Cohesion: 0.14
Nodes (25): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), DELETE(), GET() (+17 more)

### Community 10 - "useAuth"
Cohesion: 0.15
Nodes (14): createOrder(), authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth (+6 more)

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.12
Nodes (23): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+15 more)

### Community 12 - "cart.tsx"
Cohesion: 0.20
Nodes (11): Cart(), CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, CartProgress(), CartProgressProps, AppLayout() (+3 more)

### Community 13 - "seed.ts"
Cohesion: 0.08
Nodes (26): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+18 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.12
Nodes (20): AdminPerfumesTable(), AdminPerfumesTableProps, createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding(), helper (+12 more)

### Community 16 - "orders.tsx"
Cohesion: 0.10
Nodes (26): getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+18 more)

### Community 17 - "@prisma/client"
Cohesion: 0.16
Nodes (9): @prisma/client, API_ROUTES, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), DecantWithPerfume, useTags() (+1 more)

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
Nodes (12): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS (+4 more)

### Community 22 - "push/actions.ts"
Cohesion: 0.18
Nodes (13): web-push, authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), EXPIRED_STATUS_CODES (+5 more)

### Community 23 - "accords/actions.ts"
Cohesion: 0.21
Nodes (9): AdminAccordsPage(), getAccords(), getAdminList(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema (+1 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.14
Nodes (20): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+12 more)

### Community 25 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 26 - "db.ts"
Cohesion: 0.16
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), db, create() (+8 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "framer-motion"
Cohesion: 0.27
Nodes (8): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHome(), SliderHomeProps, slideVariants

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "format-price.ts"
Cohesion: 0.22
Nodes (6): CartItem(), CartItemProps, QuantityStepper(), QuantityStepperProps, FormatPriceOptions, PriceValue

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.18
Nodes (18): clsx, zustand, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps, AdminSidebarSubmenu() (+10 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "isPrismaError"
Cohesion: 0.20
Nodes (14): GET(), DELETE(), GET(), PUT(), RouteParams, isPrismaError(), getActive(), getOne() (+6 more)

### Community 39 - "login.tsx"
Cohesion: 0.17
Nodes (15): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), { push, replace, loginMock, completeGoogleLoginMock, query } (+7 more)

### Community 40 - "admin/components/index.ts"
Cohesion: 0.15
Nodes (13): @tanstack/react-table, metadata, AdminBrand(), AdminBrandProps, AdminNavbar(), AdminOrdersTable(), features, getCellPadding() (+5 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (10): @aws-sdk/client-s3, POST(), s3, generateKey(), upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES (+2 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.18
Nodes (14): BOTTLE_ML, Notes(), NotesProps, STAGE_TITLE, PerfumeImage(), PerfumeImageProps, PerfumeProps, Similar() (+6 more)

### Community 44 - "payment-preference-selector.tsx"
Cohesion: 0.19
Nodes (13): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+5 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.13
Nodes (24): CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps (+16 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-decant-form-modal.tsx"
Cohesion: 0.15
Nodes (18): AdminDecantsPage(), createDecant(), deleteDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminDecantsManager(), columns (+10 more)

### Community 48 - "react"
Cohesion: 0.15
Nodes (6): react, metadata, CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps

### Community 49 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.33
Nodes (7): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 51 - "discount-code-form.tsx"
Cohesion: 0.15
Nodes (17): getCart(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useCart(), GuestCartStore, useCartStore, CartData (+9 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "admin-notifications-button.tsx"
Cohesion: 0.50
Nodes (3): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS

### Community 55 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 56 - "admin-catalog-managers.test.tsx"
Cohesion: 0.18
Nodes (9): deleteAccord(), columns, decant, perfume, {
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
}, AdminDesignersManager(), columns, AdminResourceColumn (+1 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "Button"
Cohesion: 0.18
Nodes (10): UploadedImage, uploadImage(), SliderHomeSlideProps, Button, ButtonProps, buttonVariants, ACCEPTED_FILE_TYPES, ImageUpload() (+2 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 64 - "types/index.ts"
Cohesion: 0.21
Nodes (10): AdminDesignersPage(), AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps, GetPostsParams, getAdminList(), ApiError, ApiResult (+2 more)

### Community 65 - "reviews/[id]/route.ts"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, create() (+5 more)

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
Cohesion: 0.20
Nodes (10): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState } (+2 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.11
Nodes (21): DELETE(), GET(), PUT(), RouteParams, GET(), ExplorerPage(), PageProps, HomePage() (+13 more)

### Community 92 - "reviews/actions.ts"
Cohesion: 0.23
Nodes (11): updateReview(), userSelect, ReviewForm(), ReviewFormProps, useUpdateReview(), CreateReviewInput, CreateReviewSchema, UpdateReviewInput (+3 more)

### Community 93 - "date-picker.tsx"
Cohesion: 0.21
Nodes (9): class-variance-authority, date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants, Textarea, TextareaProps (+1 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 96 - "home.tsx"
Cohesion: 0.17
Nodes (13): HomeProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS, PerfumeGrid() (+5 more)

### Community 97 - "designers.ts"
Cohesion: 0.18
Nodes (13): getAuthHeaders(), createResource(), deleteResource(), requestResource(), updateResource(), deleteDesigner(), CreateDesignerInput, CreateDesignerSchema (+5 more)

### Community 98 - "auth-guard.tsx"
Cohesion: 0.21
Nodes (5): metadata, metadata, metadata, AuthGuard(), { authState, push }

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.29
Nodes (10): createAccord(), updateAccord(), createDesigner(), updateDesigner(), AdminAccordFormModal(), AdminDesignerFormModal(), AdminFormModal(), AdminFormModalProps (+2 more)

### Community 100 - "account-page.tsx"
Cohesion: 0.31
Nodes (8): AccountMenuItem, logout(), AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps, Account()

### Community 101 - "perfume-box.tsx"
Cohesion: 0.20
Nodes (9): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice() (+1 more)

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.17
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "vitest"
Cohesion: 0.11
Nodes (16): @testing-library/react, @testing-library/user-event, vitest, AdminFormSelect(), AdminFormSelectProps, options, { pathname, push }, submenu (+8 more)

### Community 104 - "AdminPerfumeRow"
Cohesion: 0.24
Nodes (9): deletePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume, AdminInventoryAlerts(), AdminInventoryAlertsProps, AdminPerfumeFormModalProps (+1 more)

### Community 105 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 106 - "shared/components/index.ts"
Cohesion: 0.15
Nodes (8): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, AboutPerfume(), AboutPerfumeProps, CollapsibleSection(), CollapsibleSectionProps

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.16
Nodes (15): AdminNotesPage(), createNote(), deleteNote(), updateNote(), AdminNoteFormModal(), AdminNotesManager(), columns, AdminNoteRow (+7 more)

### Community 108 - "zod"
Cohesion: 0.13
Nodes (15): zod, getPerfumes(), GetPerfumesParams, usePerfumes(), CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, UpdatePerfumeInput (+7 more)

### Community 109 - "cart-button.tsx"
Cohesion: 0.21
Nodes (8): AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Header(), MENU_ITEMS

### Community 110 - "orders/actions.ts"
Cohesion: 0.06
Nodes (48): AdminCouponsPage(), POST(), authenticate(), GET(), POST(), createCoupon(), deleteCoupon(), updateCoupon() (+40 more)

### Community 111 - "lucide-react"
Cohesion: 0.24
Nodes (7): lucide-react, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps

### Community 112 - "cart/actions.ts"
Cohesion: 0.27
Nodes (7): authenticate(), GET(), cartInclude, CartWithItems, getUserCart(), AddCartItemInput, AddCartItemSchema

### Community 113 - "size-badge.tsx"
Cohesion: 0.29
Nodes (4): SizeBadge(), SizeBadgeProps, Slider(), SliderProps

### Community 114 - "Input"
Cohesion: 0.31
Nodes (6): @boxicons/react, Input, InputProps, inputVariants, SearchInput(), SearchInputProps

### Community 115 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 116 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 117 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 118 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 119 - "filter-designer.tsx"
Cohesion: 0.43
Nodes (4): getDesigners(), useDesigners(), FilterDesigner(), FilterDesignerProps

### Community 120 - "admin-order-status-summary.tsx"
Cohesion: 0.47
Nodes (5): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrderStatusSummary, orderStatusLabel()

### Community 121 - "review-sort-menu.tsx"
Cohesion: 0.47
Nodes (5): ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, ReviewSort

### Community 122 - "admin-perfume-form-modal.tsx"
Cohesion: 0.13
Nodes (18): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, createPerfume(), updatePerfume(), AdminPerfumeFormModal(), FormErrors, { createPerfumeMock, updatePerfumeMock }, designers (+10 more)

### Community 123 - "designers/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

## Knowledge Gaps
- **477 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+472 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `experience.tsx`, `rating-summary.tsx`, `ui/index.ts`, `review-card.tsx`, `useAuth`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `constants/index.ts`, `framer-motion`, `format-price.ts`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `login.tsx`, `admin/components/index.ts`, `perfume.tsx`, `payment-preference-selector.tsx`, `checkout.tsx`, `admin-decant-form-modal.tsx`, `table-pagination.tsx`, `discount-code-form.tsx`, `admin-notifications-button.tsx`, `top-bar.tsx`, `admin-catalog-managers.test.tsx`, `Button`, `auth/components/index.ts`, `types/index.ts`, `use-favorites.ts`, `perfumes/actions.ts`, `reviews/actions.ts`, `date-picker.tsx`, `app/layout.tsx`, `home.tsx`, `auth-guard.tsx`, `admin-designer-form-modal.tsx`, `account-page.tsx`, `perfume-box.tsx`, `bottom-nav.tsx`, `vitest`, `AdminPerfumeRow`, `shared/components/index.ts`, `admin-note-form-modal.tsx`, `cart-button.tsx`, `orders/actions.ts`, `lucide-react`, `size-badge.tsx`, `Input`, `find-your-vibe-item.tsx`, `filter-designer.tsx`, `admin-order-status-summary.tsx`, `review-sort-menu.tsx`, `admin-perfume-form-modal.tsx`, `rating.tsx`?**
  _High betweenness centrality (0.268) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `rating-summary.tsx`, `admin-dashboard.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `use-posts.ts`, `seasons/actions.ts`, `push/actions.ts`, `accords/actions.ts`, `db.ts`, `longevities/actions.ts`, `framer-motion`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `isPrismaError`, `admin/components/index.ts`, `perfume.tsx`, `admin-decant-form-modal.tsx`, `admin-catalog-managers.test.tsx`, `Button`, `types/index.ts`, `perfumes/actions.ts`, `reviews/actions.ts`, `app/layout.tsx`, `home.tsx`, `designers.ts`, `admin-designer-form-modal.tsx`, `shared/components/index.ts`, `admin-note-form-modal.tsx`, `zod`, `orders/actions.ts`, `cart/actions.ts`, `find-your-vibe-item.tsx`, `admin-order-status-summary.tsx`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `formatDate`, `cn`, `ui/index.ts`, `review-card.tsx`, `useAuth`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `constants/index.ts`, `format-price.ts`, `admin/types.ts`, `login.tsx`, `admin/components/index.ts`, `perfume.tsx`, `checkout.tsx`, `table-pagination.tsx`, `discount-code-form.tsx`, `admin-notifications-button.tsx`, `top-bar.tsx`, `admin-catalog-managers.test.tsx`, `Button`, `types/index.ts`, `use-favorites.ts`, `date-picker.tsx`, `home.tsx`, `admin-designer-form-modal.tsx`, `account-page.tsx`, `bottom-nav.tsx`, `vitest`, `AdminPerfumeRow`, `shared/components/index.ts`, `admin-note-form-modal.tsx`, `cart-button.tsx`, `review-sort-menu.tsx`, `admin-perfume-form-modal.tsx`, `rating.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _477 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.06560283687943262 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.10804597701149425 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._