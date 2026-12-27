# Graph Report - aura  (2026-12-27)

## Corpus Check
- 566 files · ~176,670 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1974 nodes · 5171 edges · 129 communities (116 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 87 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b11e1e5c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth-cookie.ts
- cn
- experience.tsx
- rating-summary.tsx
- ui/index.ts
- review-card.tsx
- verifyToken
- blog/actions.ts
- isPrismaError
- useAuth
- lucide-react
- react
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- orders/route.ts
- dependencies
- zod
- seasons/[id]/route.ts
- constants/index.ts
- web-push.ts
- accords.ts
- authenticateAdmin
- designers/[id]/route.ts
- feelings/[id]/route.ts
- longevities/[id]/route.ts
- framer-motion
- sillages/[id]/route.ts
- tags/[id]/route.ts
- similar-accords.tsx
- compilerOptions
- devDependencies
- admin/types.ts
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- login.tsx
- admin-orders-table.tsx
- Aura
- uploads/actions.ts
- perfume.tsx
- ROUTES
- checkout.tsx
- Estrategia SEO de Aura
- admin-decant-form-modal.tsx
- shared/components/index.ts
- database.ts
- perfumes/page.tsx
- api/perfumes.ts
- favorites/route.ts
- scripts
- back-button.tsx
- Button
- categories-filter.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- @prisma/client
- Decant Size Option
- Olfactive Notes Vocabulary
- auth/components/index.ts
- admin-resource-manager.tsx
- reviews/types.ts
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
- empty-state.tsx
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- perfumes/components/index.ts
- run.ts
- perfumes/actions.ts
- reviews/actions.ts
- admin-perfume-notes-field.tsx
- app/layout.tsx
- use-posts.ts
- find-your-vibe-item.tsx
- auth-guard.tsx
- admin-designer-form-modal.tsx
- decants/[id]/route.ts
- explorer.tsx
- bottom-nav.tsx
- vitest
- admin-delete-perfume-modal.tsx
- accords/actions.ts
- perfumes/[id]/vote/route.ts
- admin-note-form-modal.tsx
- perfumes/schema.ts
- admin/layout.tsx
- admin-coupon-form-modal.tsx
- admin-navbar.tsx
- vibes/schema.ts
- reviews/[id]/route.ts
- use-favorites.ts
- home.tsx
- admin/components/index.ts
- notes/[id]/route.ts
- dropdown.tsx
- select.tsx
- admin-order-status-summary.tsx
- longevities/route.ts
- admin-perfume-form-modal.tsx
- seasons/route.ts
- use-banners.ts
- use-tags.ts
- use-vibes.ts
- subscribe/route.ts
- unsubscribe/route.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 184 edges
2. `@prisma/client` - 71 edges
3. `vitest` - 70 edges
4. `lucide-react` - 69 edges
5. `isPrismaError()` - 60 edges
6. `cn()` - 60 edges
7. `@testing-library/react` - 56 edges
8. `authenticateAdmin()` - 53 edges
9. `useAuth` - 49 edges
10. `@testing-library/user-event` - 37 edges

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

## Communities (129 total, 10 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.17
Nodes (11): BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps, Blog(), BlogProps (+3 more)

### Community 1 - "auth-cookie.ts"
Cohesion: 0.16
Nodes (15): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+7 more)

### Community 2 - "cn"
Cohesion: 0.09
Nodes (24): @boxicons/react, class-variance-authority, date-fns, react-day-picker, PaymentNotice(), PaymentNoticeProps, SizeOption(), SizeOptionProps (+16 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "rating-summary.tsx"
Cohesion: 0.20
Nodes (16): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingSummary(), RatingSummaryProps (+8 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "review-card.tsx"
Cohesion: 0.11
Nodes (15): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+7 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+11 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.14
Nodes (19): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), PageProps (+11 more)

### Community 9 - "isPrismaError"
Cohesion: 0.24
Nodes (14): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, POST(), isPrismaError(), create() (+6 more)

### Community 10 - "useAuth"
Cohesion: 0.15
Nodes (14): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth, PushNotificationManager() (+6 more)

### Community 11 - "lucide-react"
Cohesion: 0.12
Nodes (22): lucide-react, ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES (+14 more)

### Community 12 - "react"
Cohesion: 0.09
Nodes (25): react, getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants (+17 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (28): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+20 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.15
Nodes (14): @tanstack/react-table, AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding(), helper (+6 more)

### Community 16 - "orders.tsx"
Cohesion: 0.11
Nodes (22): getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps (+14 more)

### Community 17 - "orders/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), createOrder(), getOrders(), InvalidCouponError

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "zod"
Cohesion: 0.07
Nodes (23): zod, AddCartItemInput, AddCartItemSchema, CreateFeelingInput, CreateFeelingSchema, UpdateFeelingInput, UpdateFeelingSchema, CreateLongevityInput (+15 more)

### Community 20 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 21 - "constants/index.ts"
Cohesion: 0.26
Nodes (9): AccountMenuItem, SOCIAL_LINKS, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps, Account() (+1 more)

### Community 22 - "web-push.ts"
Cohesion: 0.40
Nodes (4): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto

### Community 23 - "accords.ts"
Cohesion: 0.25
Nodes (9): createAccord(), getAccords(), updateAccord(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema (+1 more)

### Community 24 - "authenticateAdmin"
Cohesion: 0.10
Nodes (35): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+27 more)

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
Cohesion: 0.16
Nodes (12): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHome(), SliderHomeProps, slideVariants (+4 more)

### Community 29 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "tags/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 31 - "similar-accords.tsx"
Cohesion: 0.15
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.16
Nodes (19): clsx, logout(), AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps, AdminSidebarSubmenu() (+11 more)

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
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 39 - "login.tsx"
Cohesion: 0.15
Nodes (16): API_ROUTES, completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent() (+8 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.15
Nodes (14): AdminDashboardProps, AdminOrdersTable(), AdminOrdersTableProps, columns, features, getCellPadding(), getHeaderPadding(), helper (+6 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (10): @aws-sdk/client-s3, POST(), s3, generateKey(), upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES (+2 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.11
Nodes (19): BOTTLE_ML, toCartProduct(), AboutPerfume(), AboutPerfumeProps, Notes(), NotesProps, STAGE_TITLE, PerfumeImage() (+11 more)

### Community 44 - "ROUTES"
Cohesion: 0.16
Nodes (11): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE (+3 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.09
Nodes (34): metadata, CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector() (+26 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-decant-form-modal.tsx"
Cohesion: 0.22
Nodes (14): createResource(), requestResource(), updateResource(), createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminResourceFormProps (+6 more)

### Community 48 - "shared/components/index.ts"
Cohesion: 0.11
Nodes (17): CartItem(), CartItemProps, CartProgress(), CartProgressProps, QuantityStepper(), QuantityStepperProps, OrderItemSummary(), OrderItemSummaryProps (+9 more)

### Community 49 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.32
Nodes (9): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders() (+1 more)

### Community 51 - "api/perfumes.ts"
Cohesion: 0.29
Nodes (7): getAuthHeaders(), createPerfume(), getPerfumes(), GetPerfumesParams, updatePerfume(), AdminPerfumeFormModal(), usePerfumes()

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 55 - "Button"
Cohesion: 0.24
Nodes (8): uploadImage(), SliderHomeSlideProps, Button, ButtonProps, buttonVariants, ACCEPTED_FILE_TYPES, ImageUpload(), ImageUploadProps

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

### Community 60 - "@prisma/client"
Cohesion: 0.13
Nodes (22): @prisma/client, GET(), POST(), UploadedImage, db, sendPushNotification(), getGoogleAuthUrl(), UserWithoutPassword (+14 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 64 - "admin-resource-manager.tsx"
Cohesion: 0.13
Nodes (14): deleteAccord(), deleteResource(), deleteDecant(), deleteDesigner(), columns, columns, columns, AdminResourceDeleteModal() (+6 more)

### Community 65 - "reviews/types.ts"
Cohesion: 0.29
Nodes (8): ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, GetReviewsData, GetReviewsResponse, ReviewSort, VoteReviewResult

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

### Community 79 - "empty-state.tsx"
Cohesion: 0.24
Nodes (5): CollapsibleSection(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "perfumes/components/index.ts"
Cohesion: 0.13
Nodes (18): HomePageData, HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps, PerfumeBadge(), PerfumeBadgeProps (+10 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.11
Nodes (22): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), { authenticateAdminMock, createMock }, GET() (+14 more)

### Community 92 - "reviews/actions.ts"
Cohesion: 0.18
Nodes (19): authenticate(), GET(), POST(), SORT_VALUES, create(), getByPerfume(), getUserReview(), syncPerfumeRating() (+11 more)

### Community 93 - "admin-perfume-notes-field.tsx"
Cohesion: 0.23
Nodes (10): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField(), AdminPerfumeNotesFieldProps, STAGES (+2 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 96 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 97 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 98 - "auth-guard.tsx"
Cohesion: 0.27
Nodes (4): metadata, metadata, AuthGuard(), { authState, push }

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.19
Nodes (12): createDesigner(), updateDesigner(), AdminDesignerFormModal(), AdminFormModal(), AdminFormModalProps, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase (+4 more)

### Community 100 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 101 - "explorer.tsx"
Cohesion: 0.32
Nodes (4): ExplorerPage(), PageProps, Explorer(), ExplorerProps

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.13
Nodes (12): AppLayout(), { layoutState }, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS (+4 more)

### Community 103 - "vitest"
Cohesion: 0.06
Nodes (26): @testing-library/react, @testing-library/user-event, vitest, ADMIN_NOTIFICATIONS, AdminFormSelect(), AdminFormSelectProps, options, AdminNotificationsButton() (+18 more)

### Community 104 - "admin-delete-perfume-modal.tsx"
Cohesion: 0.38
Nodes (5): deletePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume

### Community 105 - "accords/actions.ts"
Cohesion: 0.27
Nodes (11): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+3 more)

### Community 106 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.20
Nodes (12): createNote(), deleteNote(), updateNote(), AdminNoteFormModal(), columns, AdminFormErrors, toFirstErrorMap(), CreateNoteInput (+4 more)

### Community 108 - "perfumes/schema.ts"
Cohesion: 0.28
Nodes (7): CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, UpdatePerfumeInput, UpdatePerfumePayload, UpdatePerfumeSchema, createPerfumeSlug()

### Community 109 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 110 - "admin-coupon-form-modal.tsx"
Cohesion: 0.05
Nodes (52): createCoupon(), deleteCoupon(), updateCoupon(), validateCouponCode(), createOrder(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminCouponsManager() (+44 more)

### Community 111 - "admin-navbar.tsx"
Cohesion: 0.23
Nodes (8): zustand, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), AdminState, useAdminStore

### Community 112 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 113 - "reviews/[id]/route.ts"
Cohesion: 0.53
Nodes (5): authenticate(), DELETE(), PUT(), RouteParams, remove()

### Community 114 - "use-favorites.ts"
Cohesion: 0.23
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 115 - "home.tsx"
Cohesion: 0.20
Nodes (9): HomePage(), revalidate, getHomePageData(), AuraPlus(), ITEMS, Designers, Home(), BADGES (+1 more)

### Community 116 - "admin/components/index.ts"
Cohesion: 0.11
Nodes (19): AdminAccordsPage(), AdminDecantsPage(), AdminDesignersPage(), AdminNotesPage(), getAdminList(), AdminAccordsManager(), AdminBrand(), AdminBrandProps (+11 more)

### Community 117 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 118 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 119 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 120 - "admin-order-status-summary.tsx"
Cohesion: 0.47
Nodes (5): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrderStatusSummary, orderStatusLabel()

### Community 121 - "longevities/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 122 - "admin-perfume-form-modal.tsx"
Cohesion: 0.22
Nodes (10): AdminPerfumeFormModalProps, FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume, AdminPerfumesTableProps, AdminPerfumeDesignerOption (+2 more)

### Community 123 - "seasons/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 127 - "subscribe/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), POST(), subscribeUser()

### Community 128 - "unsubscribe/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), DELETE(), unsubscribeUser()

## Knowledge Gaps
- **481 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+476 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 541 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `cn`, `experience.tsx`, `rating-summary.tsx`, `ui/index.ts`, `review-card.tsx`, `blog/actions.ts`, `useAuth`, `lucide-react`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `constants/index.ts`, `accords.ts`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `blog/[slug]/opengraph-image.tsx`, `login.tsx`, `admin-orders-table.tsx`, `perfume.tsx`, `checkout.tsx`, `admin-decant-form-modal.tsx`, `shared/components/index.ts`, `back-button.tsx`, `Button`, `categories-filter.tsx`, `auth/components/index.ts`, `admin-resource-manager.tsx`, `reviews/types.ts`, `empty-state.tsx`, `perfumes/components/index.ts`, `reviews/actions.ts`, `admin-perfume-notes-field.tsx`, `app/layout.tsx`, `find-your-vibe-item.tsx`, `auth-guard.tsx`, `admin-designer-form-modal.tsx`, `explorer.tsx`, `bottom-nav.tsx`, `vitest`, `admin-delete-perfume-modal.tsx`, `admin-note-form-modal.tsx`, `admin/layout.tsx`, `admin-coupon-form-modal.tsx`, `admin-navbar.tsx`, `use-favorites.ts`, `home.tsx`, `admin/components/index.ts`, `dropdown.tsx`, `select.tsx`, `admin-order-status-summary.tsx`, `admin-perfume-form-modal.tsx`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `experience.tsx`, `lucide-react`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `accords.ts`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `banners/actions.ts`, `admin-orders-table.tsx`, `admin-decant-form-modal.tsx`, `database.ts`, `api/perfumes.ts`, `Button`, `categories-filter.tsx`, `admin-resource-manager.tsx`, `reviews/types.ts`, `perfumes/actions.ts`, `reviews/actions.ts`, `admin-perfume-notes-field.tsx`, `app/layout.tsx`, `use-posts.ts`, `find-your-vibe-item.tsx`, `admin-designer-form-modal.tsx`, `accords/actions.ts`, `admin-note-form-modal.tsx`, `perfumes/schema.ts`, `admin-coupon-form-modal.tsx`, `home.tsx`, `admin-order-status-summary.tsx`, `use-banners.ts`, `use-tags.ts`, `use-vibes.ts`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _481 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08974358974358974 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._
- **Should `ui/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09957325746799431 - nodes in this community are weakly interconnected._