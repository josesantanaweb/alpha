# Graph Report - aura  (2026-12-27)

## Corpus Check
- 613 files · ~187,152 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2070 nodes · 5717 edges · 129 communities (115 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4472ff57`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth/actions.ts
- cn
- experience.tsx
- reviews/types.ts
- ui/index.ts
- rating-summary.tsx
- verifyToken
- posts/[id]/route.ts
- coupons/actions.ts
- lucide-react
- admin-dashboard.tsx
- admin-catalog-form-modals.test.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- order-card.tsx
- discount-code-form.tsx
- dependencies
- coupons/schema.ts
- seasons/[id]/route.ts
- constants/index.ts
- cart-button.tsx
- accords.ts
- parsePaginationParams
- designers/[id]/route.ts
- feelings/[id]/route.ts
- longevities/[id]/route.ts
- framer-motion
- sillages/[id]/route.ts
- authenticateAdmin
- similar-accords.tsx
- compilerOptions
- devDependencies
- admin/types.ts
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- banners/[id]/route.ts
- api/auth.ts
- admin-orders-table.tsx
- Aura
- image-upload.tsx
- perfume.tsx
- add-to-cart.tsx
- checkout.tsx
- Estrategia SEO de Aura
- admin-decant-form-modal.tsx
- cart.tsx
- database.ts
- perfumes/page.tsx
- api/perfumes.ts
- favorites/actions.ts
- scripts
- top-bar.tsx
- account-components.test.tsx
- notes.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- @prisma/client
- Decant Size Option
- Olfactive Notes Vocabulary
- perfume-box.tsx
- perfume-detail-sections.test.tsx
- admin-coupon-form-modal.tsx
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
- shared/components/index.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- home.tsx
- run.ts
- perfumes/actions.ts
- reviews/actions.ts
- admin-perfume-form-modal.tsx
- app/layout.tsx
- use-posts.ts
- app-layout.tsx
- useAuth
- shared/utils/index.ts
- AdminPerfumeRow
- note-perfumes.tsx
- formatPrice
- vitest
- react
- accords/[id]/route.ts
- review-form.tsx
- admin-note-form-modal.tsx
- notifications/actions.ts
- admin/layout.tsx
- orders/actions.ts
- admin-navbar-components.test.tsx
- zod
- table-pagination.tsx
- useFavorites
- (main)/page.tsx
- admin/components/index.ts
- isPrismaError
- perfumes/route.ts
- auth-cookie.ts
- rating.tsx
- cart-item.tsx
- posts/route.ts
- use-orders.ts
- use-banners.ts
- accords/route.ts
- use-vibes.ts
- admin-perfume-form-modal.test.tsx
- size-badge.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 111 edges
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

## Communities (129 total, 11 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.08
Nodes (25): PageProps, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+17 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.14
Nodes (18): GET(), GET(), POST(), { loginMock }, GET(), POST(), setAuthSessionCookie(), getGoogleAuthUrl() (+10 more)

### Community 2 - "cn"
Cohesion: 0.06
Nodes (36): class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminFormSelect(), AdminFormSelectProps, AdminNotificationsButton(), NOTIFICATION_ICONS (+28 more)

### Community 3 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "reviews/types.ts"
Cohesion: 0.13
Nodes (25): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), HelpfulButton(), HelpfulButtonProps, ReviewCard() (+17 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "rating-summary.tsx"
Cohesion: 0.10
Nodes (19): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+11 more)

### Community 7 - "verifyToken"
Cohesion: 0.13
Nodes (26): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+18 more)

### Community 8 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 9 - "coupons/actions.ts"
Cohesion: 0.25
Nodes (12): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, POST(), getAdminList(), getOne() (+4 more)

### Community 10 - "lucide-react"
Cohesion: 0.17
Nodes (14): lucide-react, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), TRACKING_STEPS, OrdersPage(), StatusKey (+6 more)

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.11
Nodes (25): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+17 more)

### Community 12 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.36
Nodes (6): createDesigner(), deleteDesigner(), updateDesigner(), success, AdminDesignerFormModal(), columns

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (28): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+20 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.14
Nodes (14): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding() (+6 more)

### Community 16 - "order-card.tsx"
Cohesion: 0.18
Nodes (14): OrderCard(), OrderCardProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps, STATUS_CLASSES (+6 more)

### Community 17 - "discount-code-form.tsx"
Cohesion: 0.18
Nodes (10): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useCartStore, useValidateCoupon(), ApplyCouponInput, FormatPriceOptions (+2 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "coupons/schema.ts"
Cohesion: 0.12
Nodes (14): ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, CreateCouponSchema, DiscountTypeEnum, UpdateCouponInput, UpdateCouponSchema (+6 more)

### Community 20 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 21 - "constants/index.ts"
Cohesion: 0.12
Nodes (15): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS (+7 more)

### Community 22 - "cart-button.tsx"
Cohesion: 0.18
Nodes (12): getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, transitions, variants, useCart() (+4 more)

### Community 23 - "accords.ts"
Cohesion: 0.23
Nodes (10): createAccord(), getAccords(), updateAccord(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema (+2 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.10
Nodes (31): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+23 more)

### Community 25 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 26 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 27 - "longevities/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 28 - "framer-motion"
Cohesion: 0.09
Nodes (25): framer-motion, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe, SliderHomeDots() (+17 more)

### Community 29 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "authenticateAdmin"
Cohesion: 0.10
Nodes (31): GET(), POST(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET() (+23 more)

### Community 31 - "similar-accords.tsx"
Cohesion: 0.23
Nodes (9): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, SimilarAccords(), SimilarAccordsProps, accord, perfume (+1 more)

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

### Community 38 - "banners/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 39 - "api/auth.ts"
Cohesion: 0.14
Nodes (17): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+9 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.18
Nodes (13): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+5 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.20
Nodes (11): @aws-sdk/client-s3, s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey(), upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.15
Nodes (13): BOTTLE_ML, Perfume(), SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector(), BreadcrumbItem, Breadcrumbs() (+5 more)

### Community 44 - "add-to-cart.tsx"
Cohesion: 0.24
Nodes (10): zustand, GuestCartStore, CartData, CartProduct, GuestCartItem, AppliedCoupon, AddToCart(), AddToCartProps (+2 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.09
Nodes (39): CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, ContactForm(), ContactFormProps (+31 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-decant-form-modal.tsx"
Cohesion: 0.21
Nodes (13): createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminResourceFormProps, AdminPerfumeOption, AdminFormErrors, toFirstErrorMap() (+5 more)

### Community 48 - "cart.tsx"
Cohesion: 0.18
Nodes (14): CartAuraPlusCard(), Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps (+6 more)

### Community 49 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.16
Nodes (14): AdminDecantsPage(), AdminNotesPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminDecantRows(), toAdminNoteRows(), toAdminOrderRows() (+6 more)

### Community 51 - "api/perfumes.ts"
Cohesion: 0.20
Nodes (10): getPerfumes(), GetPerfumesParams, usePerfumes(), CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, UpdatePerfumeInput, UpdatePerfumePayload (+2 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "top-bar.tsx"
Cohesion: 0.22
Nodes (7): ShareStatus, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 55 - "account-components.test.tsx"
Cohesion: 0.32
Nodes (9): AccountMenuItem, logout(), user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps (+1 more)

### Community 56 - "notes.tsx"
Cohesion: 0.20
Nodes (8): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, CollapsibleSection(), CollapsibleSectionProps

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "@prisma/client"
Cohesion: 0.19
Nodes (15): @prisma/client, GET(), GET(), db, AdminResourceDeleteModalProps, AdminResourceManagerProps, getActive(), GetPostsParams (+7 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "perfume-box.tsx"
Cohesion: 0.36
Nodes (6): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 64 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

### Community 65 - "admin-coupon-form-modal.tsx"
Cohesion: 0.21
Nodes (13): API_ROUTES, getAuthHeaders(), createCoupon(), updateCoupon(), createResource(), requestResource(), updateResource(), UploadedImage (+5 more)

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

### Community 79 - "shared/components/index.ts"
Cohesion: 0.23
Nodes (9): AdminFormModal(), AdminFormModalProps, columns, items, { refresh }, AdminResourceDeleteModal(), AdminResourceManager(), AdminRowActions() (+1 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "home.tsx"
Cohesion: 0.15
Nodes (17): HomePageData, HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps (+9 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.20
Nodes (11): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), CATEGORY_MODEL_MAP, getSimilarAccordCards(), AdminPerfume, GetPerfumesParams (+3 more)

### Community 92 - "reviews/actions.ts"
Cohesion: 0.18
Nodes (20): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, authenticate() (+12 more)

### Community 93 - "admin-perfume-form-modal.tsx"
Cohesion: 0.20
Nodes (15): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField() (+7 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.05
Nodes (47): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, metadata (+39 more)

### Community 96 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 97 - "app-layout.tsx"
Cohesion: 0.29
Nodes (4): AppLayout(), { layoutState }, Header(), MENU_ITEMS

### Community 98 - "useAuth"
Cohesion: 0.14
Nodes (15): createOrder(), authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth (+7 more)

### Community 99 - "shared/utils/index.ts"
Cohesion: 0.24
Nodes (7): CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema, createSlug()

### Community 100 - "AdminPerfumeRow"
Cohesion: 0.33
Nodes (7): deletePerfume(), AdminDashboardProps, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume, AdminPerfumeRow

### Community 101 - "note-perfumes.tsx"
Cohesion: 0.18
Nodes (9): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps (+1 more)

### Community 102 - "formatPrice"
Cohesion: 0.33
Nodes (6): AdminSalesChart(), AdminSalesChartProps, AdminMonthlySale, OrderSummary(), OrderSummaryProps, formatPrice()

### Community 103 - "vitest"
Cohesion: 0.08
Nodes (20): @testing-library/react, @testing-library/user-event, vitest, options, orders, { pathname, push }, submenu, { push, replace, loginMock, completeGoogleLoginMock, query } (+12 more)

### Community 104 - "react"
Cohesion: 0.13
Nodes (10): @boxicons/react, react, metadata, FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites(), InputProps (+2 more)

### Community 105 - "accords/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "review-form.tsx"
Cohesion: 0.31
Nodes (7): ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.17
Nodes (15): deleteAccord(), deleteResource(), deleteDecant(), createNote(), deleteNote(), updateNote(), AdminNoteFormModal(), AdminNotesManager() (+7 more)

### Community 108 - "notifications/actions.ts"
Cohesion: 0.14
Nodes (17): web-push, authenticate(), POST(), authenticate(), DELETE(), configureWebPush(), ensureConfigured(), PushSubscriptionDto (+9 more)

### Community 109 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 110 - "orders/actions.ts"
Cohesion: 0.15
Nodes (17): deleteCoupon(), AdminCouponsManager(), columns, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, CouponData, DiscountType, calculateCouponDiscount(), roundCurrency() (+9 more)

### Community 111 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 112 - "zod"
Cohesion: 0.04
Nodes (37): zod, CreateBannerInput, CreateBannerSchema, UpdateBannerInput, UpdateBannerSchema, CreatePostInput, CreatePostSchema, CreatePostSchemaBase (+29 more)

### Community 113 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 114 - "useFavorites"
Cohesion: 0.26
Nodes (9): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike }, useFavorites(), SizeSelectorProps (+1 more)

### Community 115 - "(main)/page.tsx"
Cohesion: 0.40
Nodes (5): HomePage(), revalidate, getHomePageData(), Home(), getBestSellingCards()

### Community 116 - "admin/components/index.ts"
Cohesion: 0.12
Nodes (16): AdminAccordsPage(), AdminDesignersPage(), getAdminList(), AdminAccordsManager(), columns, AdminBrand(), AdminBrandProps, decant (+8 more)

### Community 117 - "isPrismaError"
Cohesion: 0.28
Nodes (12): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+4 more)

### Community 118 - "perfumes/route.ts"
Cohesion: 0.48
Nodes (5): GET(), POST(), { authenticateAdminMock, createMock }, create(), getAll()

### Community 119 - "auth-cookie.ts"
Cohesion: 0.50
Nodes (4): POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie()

### Community 121 - "cart-item.tsx"
Cohesion: 0.39
Nodes (5): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps

### Community 122 - "posts/route.ts"
Cohesion: 0.53
Nodes (5): GET(), POST(), BlogPage(), create(), getAll()

### Community 125 - "accords/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 127 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume

## Knowledge Gaps
- **520 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+515 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 579 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `size-badge.tsx`, `cn`, `experience.tsx`, `reviews/types.ts`, `ui/index.ts`, `rating-summary.tsx`, `lucide-react`, `admin-dashboard.tsx`, `admin-catalog-form-modals.test.tsx`, `package.json`, `admin-perfumes-table.tsx`, `order-card.tsx`, `discount-code-form.tsx`, `constants/index.ts`, `cart-button.tsx`, `accords.ts`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `api/auth.ts`, `admin-orders-table.tsx`, `image-upload.tsx`, `perfume.tsx`, `add-to-cart.tsx`, `checkout.tsx`, `admin-decant-form-modal.tsx`, `cart.tsx`, `top-bar.tsx`, `account-components.test.tsx`, `notes.tsx`, `perfume-box.tsx`, `perfume-detail-sections.test.tsx`, `admin-coupon-form-modal.tsx`, `shared/components/index.ts`, `home.tsx`, `perfumes/actions.ts`, `admin-perfume-form-modal.tsx`, `app/layout.tsx`, `app-layout.tsx`, `useAuth`, `AdminPerfumeRow`, `note-perfumes.tsx`, `formatPrice`, `vitest`, `review-form.tsx`, `admin-note-form-modal.tsx`, `admin/layout.tsx`, `orders/actions.ts`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `useFavorites`, `admin/components/index.ts`, `rating.tsx`, `cart-item.tsx`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `auth/actions.ts`, `experience.tsx`, `reviews/types.ts`, `lucide-react`, `admin-dashboard.tsx`, `admin-catalog-form-modals.test.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `order-card.tsx`, `constants/index.ts`, `accords.ts`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `admin-orders-table.tsx`, `admin-decant-form-modal.tsx`, `database.ts`, `perfumes/page.tsx`, `api/perfumes.ts`, `home.tsx`, `perfumes/actions.ts`, `reviews/actions.ts`, `admin-perfume-form-modal.tsx`, `app/layout.tsx`, `use-posts.ts`, `note-perfumes.tsx`, `admin-note-form-modal.tsx`, `notifications/actions.ts`, `orders/actions.ts`, `admin/components/index.ts`, `isPrismaError`, `use-banners.ts`, `use-vibes.ts`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `formatDate`, `auth/actions.ts`, `cn`, `experience.tsx`, `reviews/types.ts`, `ui/index.ts`, `rating-summary.tsx`, `size-badge.tsx`, `lucide-react`, `admin-dashboard.tsx`, `admin-catalog-form-modals.test.tsx`, `package.json`, `admin-perfumes-table.tsx`, `order-card.tsx`, `discount-code-form.tsx`, `constants/index.ts`, `parsePaginationParams`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `api/auth.ts`, `perfume.tsx`, `add-to-cart.tsx`, `checkout.tsx`, `cart.tsx`, `top-bar.tsx`, `account-components.test.tsx`, `notes.tsx`, `perfume-box.tsx`, `perfume-detail-sections.test.tsx`, `shared/components/index.ts`, `home.tsx`, `perfumes/actions.ts`, `app/layout.tsx`, `app-layout.tsx`, `useAuth`, `AdminPerfumeRow`, `formatPrice`, `react`, `admin/layout.tsx`, `orders/actions.ts`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `useFavorites`, `admin/components/index.ts`, `perfumes/route.ts`, `auth-cookie.ts`, `rating.tsx`, `cart-item.tsx`, `admin-perfume-form-modal.test.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _520 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.08115942028985507 - nodes in this community are weakly interconnected._
- **Should `auth/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14461538461538462 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.059932659932659935 - nodes in this community are weakly interconnected._