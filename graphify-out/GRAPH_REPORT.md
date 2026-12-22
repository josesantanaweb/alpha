# Graph Report - aura  (2026-12-21)

## Corpus Check
- 474 files · ~154,595 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1653 nodes · 3905 edges · 113 communities (100 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `98d3f323`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- blog-list.tsx
- auth/actions.ts
- cn
- experience.tsx
- checkout.tsx
- ui/index.ts
- blog/[slug]/opengraph-image.tsx
- verifyToken
- blog/actions.ts
- api/auth.ts
- rating-summary.tsx
- admin-orders-table.tsx
- cart.tsx
- seed.ts
- package.json
- order-card.tsx
- orders.tsx
- perfumes/types.ts
- dependencies
- review-card.tsx
- seasons/actions.ts
- account-page.tsx
- db.ts
- isPrismaError
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- longevities/actions.ts
- react
- sillages/actions.ts
- tags/actions.ts
- size-selector.tsx
- compilerOptions
- devDependencies
- admin/types.ts
- perfume.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- orders/actions.ts
- top-bar.tsx
- Aura
- uploads/actions.ts
- lucide-react
- useAuth
- @prisma/client
- Estrategia SEO de Aura
- decants/actions.ts
- framer-motion
- vitest
- blog/page.tsx
- app/layout.tsx
- favorites/actions.ts
- scripts
- perfumes/[id]/vote/route.ts
- home/actions.ts
- posts/[id]/route.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- database.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- next
- date-picker.tsx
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
- reviews/route.ts
- run.ts
- table-pagination.tsx
- reviews/actions.ts
- find-your-vibe-item.tsx
- select.tsx
- explorer/page.tsx
- perfumes/actions.ts
- admin/page.tsx
- reviews/[id]/vote/route.ts
- perfumes/route.ts
- Button
- bottom-nav.tsx
- home.tsx
- use-posts.ts
- Input
- rating.tsx
- notes/actions.ts
- zod
- perfumes.ts
- cart-checkout-panel.tsx
- size-badge.tsx
- slider.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 156 edges
2. `@prisma/client` - 58 edges
3. `isPrismaError()` - 56 edges
4. `lucide-react` - 52 edges
5. `vitest` - 50 edges
6. `cn()` - 49 edges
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

## Communities (113 total, 10 thin omitted)

### Community 0 - "blog-list.tsx"
Cohesion: 0.09
Nodes (20): columns, BlogDetail(), BlogDetailProps, BlogListProps, PostCard(), PostCardProps, AuraPlus(), ITEMS (+12 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.17
Nodes (15): jose, GET(), GET(), POST(), GET(), POST(), getSecret(), signToken() (+7 more)

### Community 2 - "cn"
Cohesion: 0.13
Nodes (16): OrderItemSummary(), OrderItemSummaryProps, PaymentNotice(), PaymentNoticeProps, Avatar(), AvatarProps, Checkbox, CheckboxProps (+8 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "checkout.tsx"
Cohesion: 0.05
Nodes (58): metadata, BOTTLE_ML, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER, getCart() (+50 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.15
Nodes (16): FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS, FilterPrice(), FilterPriceProps, FilterSheet() (+8 more)

### Community 6 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.23
Nodes (14): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST(), getTokenFromHeaders() (+6 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.19
Nodes (11): CreatePostInput, CreatePostSchema, CreatePostSchemaBase, createSlug(), UpdatePostInput, UpdatePostSchema, GetPostsParams, ApiError (+3 more)

### Community 9 - "api/auth.ts"
Cohesion: 0.13
Nodes (19): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+11 more)

### Community 10 - "rating-summary.tsx"
Cohesion: 0.20
Nodes (16): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingSummary(), RatingSummaryProps (+8 more)

### Community 11 - "admin-orders-table.tsx"
Cohesion: 0.15
Nodes (15): @tanstack/react-table, metadata, AdminBrand(), AdminBrandProps, AdminNavbar(), AdminOrdersTable(), AdminOrdersTableProps, features (+7 more)

### Community 12 - "cart.tsx"
Cohesion: 0.11
Nodes (19): AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartDrawer(), CartHeader() (+11 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (16): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS, INITIAL_VIBES (+8 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "order-card.tsx"
Cohesion: 0.18
Nodes (13): CartItem(), OrderCard(), OrderCardProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps (+5 more)

### Community 16 - "orders.tsx"
Cohesion: 0.12
Nodes (17): metadata, getOrders(), OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps, TRACKING_STEPS (+9 more)

### Community 17 - "perfumes/types.ts"
Cohesion: 0.17
Nodes (15): ExplorerProps, HomePageData, NewPerfumesProps, BestSellersProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps (+7 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "review-card.tsx"
Cohesion: 0.10
Nodes (17): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+9 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "account-page.tsx"
Cohesion: 0.14
Nodes (16): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, SOCIAL_URLS (+8 more)

### Community 22 - "db.ts"
Cohesion: 0.13
Nodes (16): @prisma/adapter-pg, web-push, authenticate(), DELETE(), db, configureWebPush(), ensureConfigured(), PushSubscriptionDto (+8 more)

### Community 23 - "isPrismaError"
Cohesion: 0.19
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+8 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateDesignerInput (+3 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "react"
Cohesion: 0.19
Nodes (9): react, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+1 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "size-selector.tsx"
Cohesion: 0.28
Nodes (7): PerfumeProps, SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector(), SizeSelectorProps, PerfumeWithRelations

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.21
Nodes (16): clsx, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps, AdminSidebarSubmenu(), AdminSidebarSubmenuProps (+8 more)

### Community 35 - "perfume.tsx"
Cohesion: 0.10
Nodes (17): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, toCartProduct(), AboutPerfume(), AboutPerfumeProps, Notes() (+9 more)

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
Cohesion: 0.22
Nodes (12): authenticate(), GET(), authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP (+4 more)

### Community 40 - "top-bar.tsx"
Cohesion: 0.15
Nodes (10): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps (+2 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (10): @aws-sdk/client-s3, POST(), s3, generateKey(), upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES (+2 more)

### Community 43 - "lucide-react"
Cohesion: 0.12
Nodes (13): lucide-react, zustand, AdminNotificationsButton(), AdminNotificationsButtonProps, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps (+5 more)

### Community 44 - "useAuth"
Cohesion: 0.20
Nodes (11): authHeaders(), subscribePush(), unsubscribePush(), AuthGuard(), { authState, push }, AuthState, useAuth, PushNotificationManager() (+3 more)

### Community 45 - "@prisma/client"
Cohesion: 0.11
Nodes (13): @prisma/client, API_ROUTES, ROUTES, getAccords(), getActiveBanners(), getDesigners(), getTags(), getActiveVibes() (+5 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "decants/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 48 - "framer-motion"
Cohesion: 0.20
Nodes (7): framer-motion, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS, LikeButton(), LikeButtonProps

### Community 49 - "vitest"
Cohesion: 0.16
Nodes (9): @testing-library/react, @testing-library/user-event, vitest, { pathname, push }, submenu, { setCartDrawerOpen }, { back }, PROPS (+1 more)

### Community 50 - "blog/page.tsx"
Cohesion: 0.29
Nodes (7): GET(), POST(), BlogPage(), PageProps, create(), getAll(), BlogList()

### Community 51 - "app/layout.tsx"
Cohesion: 0.07
Nodes (39): lato, metadata, RootLayout(), viewport, BlogPostPage(), generateMetadata(), getPost, PageProps (+31 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 55 - "home/actions.ts"
Cohesion: 0.33
Nodes (6): GET(), HomePage(), revalidate, getHomePageData(), getBestSellingCards(), getActive()

### Community 56 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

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

### Community 63 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 64 - "date-picker.tsx"
Cohesion: 0.40
Nodes (5): date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants

### Community 65 - "reviews/[id]/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), PUT(), RouteParams, remove(), syncPerfumeRating(), update()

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

### Community 88 - "reviews/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), GET(), POST(), SORT_VALUES, create(), getByPerfume(), getUserReview()

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "table-pagination.tsx"
Cohesion: 0.29
Nodes (4): TablePagination(), TablePaginationProps, TableSummary(), TableSummaryProps

### Community 92 - "reviews/actions.ts"
Cohesion: 0.16
Nodes (17): userSelect, ReviewFormProps, ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, CreateReviewInput, CreateReviewSchema (+9 more)

### Community 93 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 95 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 96 - "explorer/page.tsx"
Cohesion: 0.38
Nodes (4): ExplorerPage(), PageProps, Explorer(), getCards()

### Community 97 - "perfumes/actions.ts"
Cohesion: 0.16
Nodes (16): DELETE(), GET(), PUT(), RouteParams, CATEGORY_MODEL_MAP, getOne(), remove(), update() (+8 more)

### Community 98 - "admin/page.tsx"
Cohesion: 0.53
Nodes (3): AdminPage(), toAdminOrderRows(), getAllOrders()

### Community 99 - "reviews/[id]/vote/route.ts"
Cohesion: 0.47
Nodes (5): authenticate(), POST(), RouteParams, syncReviewVoteCounts(), voteReview()

### Community 100 - "perfumes/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 101 - "Button"
Cohesion: 0.20
Nodes (7): class-variance-authority, EmptyState(), EmptyStateProps, { push }, Button, ButtonProps, buttonVariants

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "home.tsx"
Cohesion: 0.12
Nodes (17): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+9 more)

### Community 104 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 105 - "Input"
Cohesion: 0.43
Nodes (5): @boxicons/react, Input, InputProps, inputVariants, SearchInputProps

### Community 107 - "notes/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 108 - "zod"
Cohesion: 0.12
Nodes (13): zod, AddCartItemInput, AddCartItemSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum (+5 more)

### Community 109 - "perfumes.ts"
Cohesion: 0.53
Nodes (3): getPerfumes(), GetPerfumesParams, usePerfumes()

### Community 110 - "cart-checkout-panel.tsx"
Cohesion: 0.27
Nodes (6): CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, OrderSummary(), OrderSummaryProps

## Knowledge Gaps
- **440 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+435 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 491 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `blog-list.tsx`, `cn`, `experience.tsx`, `checkout.tsx`, `ui/index.ts`, `blog/[slug]/opengraph-image.tsx`, `api/auth.ts`, `rating-summary.tsx`, `admin-orders-table.tsx`, `cart.tsx`, `package.json`, `order-card.tsx`, `orders.tsx`, `perfumes/types.ts`, `review-card.tsx`, `account-page.tsx`, `size-selector.tsx`, `admin/types.ts`, `perfume.tsx`, `top-bar.tsx`, `lucide-react`, `useAuth`, `@prisma/client`, `framer-motion`, `vitest`, `blog/page.tsx`, `app/layout.tsx`, `date-picker.tsx`, `table-pagination.tsx`, `reviews/actions.ts`, `find-your-vibe-item.tsx`, `select.tsx`, `explorer/page.tsx`, `Button`, `bottom-nav.tsx`, `home.tsx`, `Input`, `rating.tsx`, `cart-checkout-panel.tsx`, `size-badge.tsx`, `slider.tsx`?**
  _High betweenness centrality (0.279) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `blog-list.tsx`, `auth/actions.ts`, `experience.tsx`, `verifyToken`, `blog/actions.ts`, `admin-orders-table.tsx`, `seed.ts`, `package.json`, `order-card.tsx`, `orders.tsx`, `perfumes/types.ts`, `seasons/actions.ts`, `db.ts`, `isPrismaError`, `designers/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `react`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `perfume.tsx`, `banners/actions.ts`, `orders/actions.ts`, `decants/actions.ts`, `framer-motion`, `app/layout.tsx`, `home/actions.ts`, `database.ts`, `reviews/actions.ts`, `find-your-vibe-item.tsx`, `perfumes/actions.ts`, `home.tsx`, `use-posts.ts`, `notes/actions.ts`, `perfumes.ts`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _440 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `blog-list.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08708708708708708 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._