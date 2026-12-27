# Graph Report - aura  (2026-12-27)

## Corpus Check
- 570 files · ~177,459 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1986 nodes · 5216 edges · 130 communities (117 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.87)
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
- reviews/actions.ts
- ui/index.ts
- rating-summary.tsx
- verifyToken
- blog/actions.ts
- authenticateAdmin
- use-push-subscription.ts
- admin-dashboard.tsx
- cart.tsx
- seed.ts
- package.json
- admin-perfumes-table.tsx
- orders.tsx
- orders/route.ts
- dependencies
- admin-coupon-form-modal.tsx
- seasons/actions.ts
- account-page.tsx
- cart-button.tsx
- accords.ts
- parsePaginationParams
- isPrismaError
- feelings/actions.ts
- longevities/actions.ts
- framer-motion
- sillages/actions.ts
- tags/actions.ts
- similar-accords.tsx
- compilerOptions
- devDependencies
- admin/types.ts
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- banners/actions.ts
- constants/index.ts
- admin-orders-table.tsx
- Aura
- image-upload.tsx
- perfume.tsx
- blog/[slug]/page.tsx
- checkout.tsx
- Estrategia SEO de Aura
- admin-decant-form-modal.tsx
- formatPrice
- database.ts
- perfumes/page.tsx
- admin-perfume-form-modal.tsx
- favorites/actions.ts
- scripts
- top-bar.tsx
- date-picker.tsx
- categories-filter.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- @prisma/client
- Decant Size Option
- Olfactive Notes Vocabulary
- auth/components/index.ts
- format-price.ts
- perfume/[slug]/page.tsx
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
- react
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
- reviews/route.ts
- admin-perfume-notes-field.tsx
- app/layout.tsx
- use-posts.ts
- find-your-vibe-item.tsx
- useAuth
- admin-designer-form-modal.tsx
- decants/[id]/route.ts
- note-perfumes.tsx
- bottom-nav.tsx
- vitest
- Input
- accords/actions.ts
- perfumes/[id]/vote/route.ts
- admin-note-form-modal.tsx
- blog/[slug]/opengraph-image.tsx
- admin/layout.tsx
- discount-code-form.tsx
- admin-navbar.tsx
- zod
- table-pagination.tsx
- use-favorites.ts
- home.tsx
- admin/components/index.ts
- notes/actions.ts
- dropdown.tsx
- select.tsx
- admin-order-status-summary.tsx
- next
- perfumes/[id]/route.ts
- app/opengraph-image.tsx
- use-banners.ts
- use-tags.ts
- use-vibes.ts
- subscribe/route.ts
- admin-sales-chart.tsx
- slider.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 186 edges
2. `@prisma/client` - 72 edges
3. `vitest` - 71 edges
4. `lucide-react` - 69 edges
5. `isPrismaError()` - 60 edges
6. `cn()` - 60 edges
7. `@testing-library/react` - 57 edges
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

## Communities (130 total, 10 thin omitted)

### Community 0 - "formatDate"
Cohesion: 0.12
Nodes (15): GET(), BlogPage(), PageProps, columns, getAll(), BlogDetail(), BlogList(), BlogListProps (+7 more)

### Community 1 - "auth-cookie.ts"
Cohesion: 0.16
Nodes (15): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+7 more)

### Community 2 - "cn"
Cohesion: 0.11
Nodes (17): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, PaymentNotice(), PaymentNoticeProps, SizeOption(), SizeOptionProps, EmptyState() (+9 more)

### Community 3 - "experience.tsx"
Cohesion: 0.12
Nodes (22): Experience(), ExperienceProps, StatBar(), StatBarProps, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "reviews/actions.ts"
Cohesion: 0.15
Nodes (22): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), userSelect, ReviewForm(), ReviewFormProps (+14 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.13
Nodes (18): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+10 more)

### Community 6 - "rating-summary.tsx"
Cohesion: 0.10
Nodes (23): getReviews(), HelpfulButton(), HelpfulButtonProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+15 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+14 more)

### Community 8 - "blog/actions.ts"
Cohesion: 0.14
Nodes (18): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreatePostInput (+10 more)

### Community 9 - "authenticateAdmin"
Cohesion: 0.18
Nodes (19): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), POST() (+11 more)

### Community 10 - "use-push-subscription.ts"
Cohesion: 0.23
Nodes (10): authHeaders(), subscribePush(), unsubscribePush(), PushNotificationManager(), getVapidPublicKey(), usePushSubscription, PushSubscriptionInput, PushSubscriptionSchema (+2 more)

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.12
Nodes (23): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+15 more)

### Community 12 - "cart.tsx"
Cohesion: 0.21
Nodes (11): Cart(), CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, CartProgress(), CartProgressProps, AppLayout() (+3 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (28): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+20 more)

### Community 15 - "admin-perfumes-table.tsx"
Cohesion: 0.19
Nodes (12): AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding(), helper, designers (+4 more)

### Community 16 - "orders.tsx"
Cohesion: 0.10
Nodes (26): WHATSAPP_NUMBER, OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+18 more)

### Community 17 - "orders/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), createOrder(), getOrders(), InvalidCouponError

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/client-s3, bcryptjs, @boxicons/react, class-variance-authority, clsx, date-fns, framer-motion (+15 more)

### Community 19 - "admin-coupon-form-modal.tsx"
Cohesion: 0.13
Nodes (17): createCoupon(), updateCoupon(), validateCouponCode(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminFormSelect(), AdminFormSelectProps, options (+9 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "account-page.tsx"
Cohesion: 0.13
Nodes (17): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE (+9 more)

### Community 22 - "cart-button.tsx"
Cohesion: 0.11
Nodes (18): metadata, getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions (+10 more)

### Community 23 - "accords.ts"
Cohesion: 0.21
Nodes (11): createAccord(), getAccords(), updateAccord(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema (+3 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 25 - "isPrismaError"
Cohesion: 0.28
Nodes (12): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+4 more)

### Community 26 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 27 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 28 - "framer-motion"
Cohesion: 0.18
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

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
Cohesion: 0.18
Nodes (18): clsx, logout(), AdminBrand(), AdminBrandProps, AdminSidebar(), AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+10 more)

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

### Community 39 - "constants/index.ts"
Cohesion: 0.15
Nodes (17): API_ROUTES, ROUTES, completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem() (+9 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.18
Nodes (11): @tanstack/react-table, AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding(), helper, AdminRecentOrders() (+3 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (12): @aws-sdk/client-s3, POST(), s3, ACCEPTED_FILE_TYPES, ImageUploadProps, generateKey(), upload(), UploadResult (+4 more)

### Community 43 - "perfume.tsx"
Cohesion: 0.15
Nodes (12): BOTTLE_ML, AboutPerfume(), AboutPerfumeProps, PerfumeImage(), PerfumeImageProps, PerfumeProps, PerfumeSize, SizeSelector() (+4 more)

### Community 44 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.11
Nodes (32): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderSuccessModal() (+24 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-decant-form-modal.tsx"
Cohesion: 0.25
Nodes (11): createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminResourceFormProps, AdminPerfumeOption, CreateDecantInput, CreateDecantSchema (+3 more)

### Community 48 - "formatPrice"
Cohesion: 0.14
Nodes (13): CartCheckoutPanel(), CartCheckoutPanelProps, CartItem(), CartItemProps, QuantityStepper(), QuantityStepperProps, OrderItemSummary(), OrderItemSummaryProps (+5 more)

### Community 49 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.27
Nodes (10): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminDecantRows(), toAdminOrderRows(), toAdminPerfumeRows(), getAdminList() (+2 more)

### Community 51 - "admin-perfume-form-modal.tsx"
Cohesion: 0.12
Nodes (19): createPerfume(), getPerfumes(), GetPerfumesParams, updatePerfume(), AdminPerfumeFormModal(), FormErrors, { createPerfumeMock, updatePerfumeMock }, designers (+11 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "top-bar.tsx"
Cohesion: 0.16
Nodes (10): BlogDetailProps, ShareStatus, TopBar(), TopBarProps, BackButton(), BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps (+2 more)

### Community 55 - "date-picker.tsx"
Cohesion: 0.16
Nodes (11): class-variance-authority, date-fns, react-day-picker, ButtonProps, buttonVariants, DatePicker, DatePickerProps, datePickerVariants (+3 more)

### Community 56 - "categories-filter.tsx"
Cohesion: 0.27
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
Cohesion: 0.10
Nodes (23): @prisma/client, web-push, GET(), GET(), UploadedImage, db, configureWebPush(), ensureConfigured() (+15 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "auth/components/index.ts"
Cohesion: 0.23
Nodes (7): initialize(), AdminGuard(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 64 - "format-price.ts"
Cohesion: 0.21
Nodes (7): DEFAULT_CURRENCY, DEFAULT_LOCALE, META_DESCRIPTION_MAX_LENGTH, SITE_URL, FormatPriceOptions, PriceValue, createMetaDescription()

### Community 65 - "perfume/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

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

### Community 79 - "react"
Cohesion: 0.10
Nodes (16): lucide-react, react, AdminFormModalProps, AdminUserInfoProps, OrderSuccessModalProps, ITEMS, NotesProps, STAGE_TITLE (+8 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "PerfumeCard"
Cohesion: 0.11
Nodes (20): Explorer(), ExplorerProps, HomePageData, HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps (+12 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.19
Nodes (11): GET(), POST(), { authenticateAdminMock, createMock }, CATEGORY_MODEL_MAP, create(), getAll(), AdminPerfume, GetPerfumesParams (+3 more)

### Community 92 - "reviews/route.ts"
Cohesion: 0.20
Nodes (16): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+8 more)

### Community 93 - "admin-perfume-notes-field.tsx"
Cohesion: 0.18
Nodes (13): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, AdminPerfumeFormModalProps, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField(), AdminPerfumeNotesFieldProps (+5 more)

### Community 95 - "app/layout.tsx"
Cohesion: 0.15
Nodes (11): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, QueryProvider(), QueryProviderProps (+3 more)

### Community 96 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 97 - "find-your-vibe-item.tsx"
Cohesion: 0.36
Nodes (5): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton()

### Community 98 - "useAuth"
Cohesion: 0.14
Nodes (10): metadata, metadata, createOrder(), getOrders(), AccountHeader(), AuthGuard(), useAuth, useCreateOrder() (+2 more)

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.18
Nodes (13): createDesigner(), deleteDesigner(), updateDesigner(), AdminDesignerFormModal(), columns, AdminFormModal(), CreateDesignerInput, CreateDesignerSchema (+5 more)

### Community 100 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 101 - "note-perfumes.tsx"
Cohesion: 0.14
Nodes (12): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps (+4 more)

### Community 102 - "bottom-nav.tsx"
Cohesion: 0.17
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 103 - "vitest"
Cohesion: 0.10
Nodes (16): @testing-library/react, @testing-library/user-event, vitest, deletePerfume(), AdminDeletePerfumeModal(), { deletePerfumeMock }, perfume, { pathname, push } (+8 more)

### Community 104 - "Input"
Cohesion: 0.31
Nodes (6): @boxicons/react, Input, InputProps, inputVariants, SearchInput(), SearchInputProps

### Community 105 - "accords/actions.ts"
Cohesion: 0.27
Nodes (11): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+3 more)

### Community 106 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 107 - "admin-note-form-modal.tsx"
Cohesion: 0.15
Nodes (19): deleteAccord(), getAuthHeaders(), createResource(), deleteResource(), requestResource(), updateResource(), deleteDecant(), createNote() (+11 more)

### Community 108 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 109 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 110 - "discount-code-form.tsx"
Cohesion: 0.12
Nodes (22): { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore, useCartStore, CartData, CartProduct (+14 more)

### Community 111 - "admin-navbar.tsx"
Cohesion: 0.27
Nodes (7): zustand, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminNavbar(), AdminState, useAdminStore

### Community 112 - "zod"
Cohesion: 0.12
Nodes (14): zod, AddCartItemInput, AddCartItemSchema, CouponCodeSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema (+6 more)

### Community 113 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 114 - "use-favorites.ts"
Cohesion: 0.23
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 115 - "home.tsx"
Cohesion: 0.13
Nodes (13): HomePage(), revalidate, getHomePageData(), AuraPlus(), Designers, Home(), getBestSellingCards(), DesignerMarquee() (+5 more)

### Community 116 - "admin/components/index.ts"
Cohesion: 0.10
Nodes (24): AdminAccordsPage(), AdminDesignersPage(), deleteCoupon(), getAdminList(), AdminAccordsManager(), columns, decant, perfume (+16 more)

### Community 117 - "notes/actions.ts"
Cohesion: 0.20
Nodes (14): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), toAdminNoteRows() (+6 more)

### Community 118 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 119 - "select.tsx"
Cohesion: 0.40
Nodes (4): Select(), SelectOption, SelectProps, OPTIONS

### Community 120 - "admin-order-status-summary.tsx"
Cohesion: 0.47
Nodes (5): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrderStatusSummary, orderStatusLabel()

### Community 121 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next, metadata

### Community 122 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 123 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 127 - "subscribe/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), POST(), subscribeUser()

### Community 128 - "admin-sales-chart.tsx"
Cohesion: 0.67
Nodes (3): AdminSalesChart(), AdminSalesChartProps, AdminMonthlySale

## Knowledge Gaps
- **484 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+479 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 544 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `admin-sales-chart.tsx`, `cn`, `experience.tsx`, `reviews/actions.ts`, `ui/index.ts`, `rating-summary.tsx`, `slider.tsx`, `use-push-subscription.ts`, `admin-dashboard.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `admin-coupon-form-modal.tsx`, `account-page.tsx`, `cart-button.tsx`, `accords.ts`, `framer-motion`, `similar-accords.tsx`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `constants/index.ts`, `admin-orders-table.tsx`, `image-upload.tsx`, `perfume.tsx`, `blog/[slug]/page.tsx`, `checkout.tsx`, `admin-decant-form-modal.tsx`, `formatPrice`, `admin-perfume-form-modal.tsx`, `top-bar.tsx`, `date-picker.tsx`, `categories-filter.tsx`, `auth/components/index.ts`, `perfume/[slug]/page.tsx`, `PerfumeCard`, `admin-perfume-notes-field.tsx`, `app/layout.tsx`, `find-your-vibe-item.tsx`, `useAuth`, `admin-designer-form-modal.tsx`, `note-perfumes.tsx`, `bottom-nav.tsx`, `vitest`, `Input`, `admin-note-form-modal.tsx`, `admin/layout.tsx`, `discount-code-form.tsx`, `admin-navbar.tsx`, `table-pagination.tsx`, `use-favorites.ts`, `home.tsx`, `admin/components/index.ts`, `dropdown.tsx`, `select.tsx`, `admin-order-status-summary.tsx`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `experience.tsx`, `reviews/actions.ts`, `blog/actions.ts`, `admin-dashboard.tsx`, `seed.ts`, `package.json`, `admin-perfumes-table.tsx`, `orders.tsx`, `seasons/actions.ts`, `accords.ts`, `isPrismaError`, `feelings/actions.ts`, `longevities/actions.ts`, `framer-motion`, `sillages/actions.ts`, `tags/actions.ts`, `similar-accords.tsx`, `admin/types.ts`, `banners/actions.ts`, `admin-orders-table.tsx`, `blog/[slug]/page.tsx`, `admin-decant-form-modal.tsx`, `database.ts`, `admin-perfume-form-modal.tsx`, `top-bar.tsx`, `categories-filter.tsx`, `perfumes/actions.ts`, `admin-perfume-notes-field.tsx`, `use-posts.ts`, `find-your-vibe-item.tsx`, `admin-designer-form-modal.tsx`, `note-perfumes.tsx`, `accords/actions.ts`, `admin-note-form-modal.tsx`, `discount-code-form.tsx`, `home.tsx`, `admin/components/index.ts`, `notes/actions.ts`, `admin-order-status-summary.tsx`, `use-banners.ts`, `use-tags.ts`, `use-vibes.ts`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `formatDate`, `auth-cookie.ts`, `cn`, `slider.tsx`, `cart.tsx`, `package.json`, `admin-perfumes-table.tsx`, `admin-coupon-form-modal.tsx`, `account-page.tsx`, `cart-button.tsx`, `parsePaginationParams`, `similar-accords.tsx`, `perfume/[slug]/opengraph-image.tsx`, `constants/index.ts`, `perfume.tsx`, `formatPrice`, `admin-perfume-form-modal.tsx`, `top-bar.tsx`, `date-picker.tsx`, `auth/components/index.ts`, `format-price.ts`, `perfume/[slug]/page.tsx`, `perfumes/actions.ts`, `app/layout.tsx`, `note-perfumes.tsx`, `bottom-nav.tsx`, `Input`, `admin-note-form-modal.tsx`, `admin/layout.tsx`, `discount-code-form.tsx`, `table-pagination.tsx`, `use-favorites.ts`, `admin/components/index.ts`, `dropdown.tsx`, `select.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _484 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.12333333333333334 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.10752688172043011 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._