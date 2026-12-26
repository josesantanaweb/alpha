# Graph Report - aura  (2026-12-22)

## Corpus Check
- 479 files · ~155,833 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1675 nodes · 3968 edges · 111 communities (99 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d488de8f`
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
- isPrismaError
- api/auth.ts
- reviews/types.ts
- admin-orders-table.tsx
- cart.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- PerfumeCard
- dependencies
- review-card.tsx
- seasons/actions.ts
- constants/index.ts
- web-push.ts
- accords/actions.ts
- parsePaginationParams
- designers/actions.ts
- feelings/actions.ts
- longevities/actions.ts
- Button
- sillages/actions.ts
- tags/actions.ts
- rating-summary.tsx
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
- checkout/types.ts
- Estrategia SEO de Aura
- decants/actions.ts
- home.tsx
- vitest
- cart-button.tsx
- app/layout.tsx
- favorites/route.ts
- scripts
- perfumes/[id]/vote/route.ts
- app-layout.tsx
- whatsapp.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- database.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- categories-filter.tsx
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
- reviews/actions.ts
- run.ts
- table-pagination.tsx
- review-form.tsx
- find-your-vibe-item.tsx
- select.tsx
- explorer.tsx
- @prisma/client
- admin/page.tsx
- perfumes/[id]/route.ts
- dropdown.tsx
- react
- bottom-nav.tsx
- use-favorites.ts
- vibes/schema.ts
- Input
- rating.tsx
- notes/actions.ts
- add-to-cart.tsx
- unsubscribe/route.ts
- like-button.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 157 edges
2. `@prisma/client` - 60 edges
3. `isPrismaError()` - 56 edges
4. `lucide-react` - 53 edges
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

## Communities (111 total, 9 thin omitted)

### Community 0 - "blog-list.tsx"
Cohesion: 0.09
Nodes (20): GET(), POST(), BlogPage(), PageProps, RELATIVE_DATE_THRESHOLD_DAYS, columns, create(), getAll() (+12 more)

### Community 1 - "auth/actions.ts"
Cohesion: 0.15
Nodes (16): GET(), GET(), POST(), GET(), POST(), getGoogleAuthUrl(), getMe(), googleCallback() (+8 more)

### Community 2 - "cn"
Cohesion: 0.14
Nodes (14): OrderItemSummary(), OrderItemSummaryProps, PaymentNotice(), PaymentNoticeProps, SizeOption(), SizeOptionProps, EmptyState(), EmptyStateProps (+6 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "checkout.tsx"
Cohesion: 0.15
Nodes (13): metadata, Checkout(), ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, SHIPPING_CARRIERS, ShippingAddressForm() (+5 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "isPrismaError"
Cohesion: 0.19
Nodes (15): zod, DELETE(), GET(), PUT(), RouteParams, isPrismaError(), getOne(), remove() (+7 more)

### Community 9 - "api/auth.ts"
Cohesion: 0.16
Nodes (15): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+7 more)

### Community 10 - "reviews/types.ts"
Cohesion: 0.26
Nodes (11): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), reviewsKeys, VoteVariables, GetReviewsData (+3 more)

### Community 11 - "admin-orders-table.tsx"
Cohesion: 0.29
Nodes (9): @tanstack/react-table, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding(), helper, AdminOrderRow (+1 more)

### Community 12 - "cart.tsx"
Cohesion: 0.11
Nodes (20): Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItem(), CartItemProps, CartItemSkeleton() (+12 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS, INITIAL_VIBES (+9 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.12
Nodes (19): ADMIN_ALL_FILTER_VALUE, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_PAGE_SIZE_OPTIONS, AdminBrand(), AdminPerfumesTable(), AdminPerfumesTableProps, columns, features (+11 more)

### Community 16 - "orders.tsx"
Cohesion: 0.09
Nodes (28): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+20 more)

### Community 17 - "PerfumeCard"
Cohesion: 0.15
Nodes (16): HomePageData, HomeProps, NewPerfumesProps, BestSellers(), BestSellersProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox() (+8 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "review-card.tsx"
Cohesion: 0.21
Nodes (10): HelpfulButton(), HelpfulButtonProps, RatingBreakdown(), RatingBreakdownProps, ReviewCard(), ReviewCardProps, ReviewListProps, useDeleteReview() (+2 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.05
Nodes (36): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, PAGINATION_PAGE_SIZE (+28 more)

### Community 22 - "web-push.ts"
Cohesion: 0.32
Nodes (6): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), notifyAdminsOnNewOrder()

### Community 23 - "accords/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 25 - "designers/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.15
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GetPostsParams, getOne(), remove(), update() (+8 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 28 - "Button"
Cohesion: 0.15
Nodes (14): framer-motion, OrderSuccessModal(), OrderSuccessModalProps, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps (+6 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 31 - "rating-summary.tsx"
Cohesion: 0.14
Nodes (13): getReviews(), RatingAverageSkeleton(), RatingBreakdownSkeleton(), RatingSummary(), RatingSummaryProps, ReviewCardSkeleton(), ReviewList(), ReviewSortMenu() (+5 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.18
Nodes (18): clsx, zustand, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu(), AdminSidebarMenuProps, AdminSidebarSubmenu() (+10 more)

### Community 35 - "perfume.tsx"
Cohesion: 0.11
Nodes (18): BOTTLE_ML, AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, AboutPerfume(), AboutPerfumeProps, Notes() (+10 more)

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
Cohesion: 0.18
Nodes (14): authenticate(), GET(), authenticate(), GET(), POST(), FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, createOrder() (+6 more)

### Community 40 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (10): @aws-sdk/client-s3, POST(), s3, generateKey(), upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES (+2 more)

### Community 43 - "lucide-react"
Cohesion: 0.18
Nodes (9): lucide-react, metadata, AdminNotificationsButton(), AdminNotificationsButtonProps, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps (+1 more)

### Community 44 - "useAuth"
Cohesion: 0.15
Nodes (15): ROUTES, authHeaders(), subscribePush(), unsubscribePush(), AccountHeader(), AuthGuard(), AuthState, useAuth (+7 more)

### Community 45 - "checkout/types.ts"
Cohesion: 0.23
Nodes (13): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps, VesPaymentOptions(), VesPaymentOptionsProps (+5 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "decants/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 48 - "home.tsx"
Cohesion: 0.13
Nodes (13): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), NewPerfumes(), DesignerMarquee() (+5 more)

### Community 49 - "vitest"
Cohesion: 0.11
Nodes (16): @testing-library/react, @testing-library/user-event, vitest, { pathname, push }, submenu, { authState, push }, CartButton(), { setCartDrawerOpen } (+8 more)

### Community 50 - "cart-button.tsx"
Cohesion: 0.18
Nodes (11): getCart(), CartWithItems, AnimState, CartButtonProps, transitions, variants, useCart(), DecantSource (+3 more)

### Community 51 - "app/layout.tsx"
Cohesion: 0.05
Nodes (46): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+38 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 55 - "app-layout.tsx"
Cohesion: 0.22
Nodes (5): AppLayout(), { layoutState }, Header(), MENU_ITEMS, Logo()

### Community 56 - "whatsapp.ts"
Cohesion: 0.27
Nodes (9): WHATSAPP_NUMBER, CartData, CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, DeliveryMethod, buildWhatsAppMessage(), usd() (+1 more)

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

### Community 65 - "reviews/[id]/route.ts"
Cohesion: 0.53
Nodes (5): authenticate(), DELETE(), PUT(), RouteParams, remove()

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

### Community 88 - "reviews/actions.ts"
Cohesion: 0.32
Nodes (12): authenticate(), GET(), POST(), SORT_VALUES, create(), getByPerfume(), getUserReview(), syncPerfumeRating() (+4 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 92 - "review-form.tsx"
Cohesion: 0.24
Nodes (10): ReviewForm(), ReviewFormProps, useCreateReview(), useUpdateReview(), CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema (+2 more)

### Community 93 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 95 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 96 - "explorer.tsx"
Cohesion: 0.32
Nodes (4): ExplorerPage(), PageProps, Explorer(), ExplorerProps

### Community 97 - "@prisma/client"
Cohesion: 0.10
Nodes (26): @prisma/client, POST(), GET(), HomePage(), revalidate, db, cartInclude, AddCartItemInput (+18 more)

### Community 98 - "admin/page.tsx"
Cohesion: 0.31
Nodes (6): AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList()

### Community 99 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 100 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 101 - "react"
Cohesion: 0.16
Nodes (5): react, RatingAverage(), RatingAverageProps, CollapsibleSection(), CollapsibleSectionProps

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "use-favorites.ts"
Cohesion: 0.21
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 104 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 105 - "Input"
Cohesion: 0.31
Nodes (6): @boxicons/react, Input, InputProps, inputVariants, SearchInput(), SearchInputProps

### Community 107 - "notes/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 108 - "add-to-cart.tsx"
Cohesion: 0.16
Nodes (14): createOrder(), GuestCartStore, useCartStore, CartProduct, GuestCartItem, useCreateOrder(), CreateOrderInput, CreateOrderSchema (+6 more)

### Community 109 - "unsubscribe/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), DELETE(), unsubscribeUser()

## Knowledge Gaps
- **445 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+440 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 496 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `blog-list.tsx`, `cn`, `experience.tsx`, `checkout.tsx`, `ui/index.ts`, `blog/[slug]/opengraph-image.tsx`, `api/auth.ts`, `admin-orders-table.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `PerfumeCard`, `review-card.tsx`, `constants/index.ts`, `Button`, `rating-summary.tsx`, `admin/types.ts`, `perfume.tsx`, `top-bar.tsx`, `lucide-react`, `useAuth`, `checkout/types.ts`, `home.tsx`, `vitest`, `cart-button.tsx`, `app/layout.tsx`, `app-layout.tsx`, `whatsapp.ts`, `categories-filter.tsx`, `date-picker.tsx`, `table-pagination.tsx`, `review-form.tsx`, `find-your-vibe-item.tsx`, `select.tsx`, `explorer.tsx`, `dropdown.tsx`, `bottom-nav.tsx`, `use-favorites.ts`, `Input`, `rating.tsx`, `add-to-cart.tsx`, `like-button.tsx`?**
  _High betweenness centrality (0.277) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `blog-list.tsx`, `auth/actions.ts`, `experience.tsx`, `ui/index.ts`, `reviews/types.ts`, `admin-orders-table.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `seasons/actions.ts`, `constants/index.ts`, `accords/actions.ts`, `designers/actions.ts`, `feelings/actions.ts`, `longevities/actions.ts`, `Button`, `sillages/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `perfume.tsx`, `banners/actions.ts`, `orders/actions.ts`, `decants/actions.ts`, `home.tsx`, `app/layout.tsx`, `database.ts`, `categories-filter.tsx`, `reviews/actions.ts`, `find-your-vibe-item.tsx`, `notes/actions.ts`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _445 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `blog-list.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0928030303030303 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._