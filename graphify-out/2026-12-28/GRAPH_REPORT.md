# Graph Report - aura  (2026-12-28)

## Corpus Check
- 631 files · ~1,133,887 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2137 nodes · 5942 edges · 136 communities (123 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `158dbaf8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- coupons.ts
- cn
- framer-motion
- admin-bulk-delete.ts
- ui/index.ts
- use-cart.ts
- verifyToken
- checkout/types.ts
- banners/[id]/route.ts
- bottom-nav.tsx
- admin/components/index.ts
- parsePaginationParams
- formatPrice
- package.json
- cart.tsx
- [id]/page.tsx
- home.tsx
- dependencies
- experience.tsx
- seasons/[id]/route.ts
- account-components.test.tsx
- tags/[id]/route.ts
- admin/types.ts
- decants.ts
- admin-perfume-form-modal.tsx
- orders/actions.ts
- zod
- admin-catalog-form-modals.test.tsx
- sillages/[id]/route.ts
- auth/components/index.ts
- perfumes/actions.ts
- compilerOptions
- devDependencies
- lucide-react
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- authenticateAdmin
- blog-components.test.tsx
- perfumes/schema.ts
- Aura
- image-upload.tsx
- categories-filter.tsx
- constants/index.ts
- Button
- Estrategia SEO de Aura
- rating-components.test.tsx
- auth/actions.ts
- designers.ts
- perfumes/page.tsx
- seed.ts
- favorites/route.ts
- scripts
- rating-summary.tsx
- reviews/types.ts
- shared/utils/index.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- @prisma/client
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- shared/components/index.ts
- admin-resource-manager.tsx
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
- use-push-subscription.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- next
- run.ts
- use-tags.ts
- constants/perfumes.ts
- perfume/[slug]/page.tsx
- top-bar.tsx
- admin-perfumes-table.tsx
- feelings/[id]/route.ts
- isPrismaError
- app/layout.tsx
- crud.ts
- notes/actions.ts
- admin-coupon-form-modal.tsx
- api/auth.ts
- useFavorites
- use-create-order.ts
- admin-navbar-components.test.tsx
- reviews/[id]/route.ts
- admin-orders-table.tsx
- database.ts
- cart-item.tsx
- notes.tsx
- perfume-box.tsx
- reviews/actions.ts
- react
- eslint.config.mjs
- accords.ts
- blog/[slug]/opengraph-image.tsx
- blog/[slug]/page.tsx
- api/perfumes.ts
- review-card.tsx
- perfumes/route.ts
- review-components.test.tsx
- designers/[id]/route.ts
- checkout.tsx
- vitest
- perfumes/[id]/vote/route.ts
- reviews/route.ts
- app/opengraph-image.tsx
- auth-cookie.ts
- orders.tsx
- admin/layout.tsx
- use-vibes.ts
- json-ld.tsx
- meta-description.ts
- notes.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 120 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 79 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `isPrismaError()` - 63 edges
8. `cn()` - 62 edges
9. `authenticateAdmin()` - 55 edges
10. `useAuth` - 54 edges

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

## Communities (136 total, 10 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.15
Nodes (13): zustand, AdminGuard(), { authState, replace }, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User, item (+5 more)

### Community 1 - "coupons.ts"
Cohesion: 0.22
Nodes (9): validateCouponCode(), useValidateCoupon(), ApplyCouponInput, ApplyCouponSchema, couponFields, CreateCouponInput, DiscountTypeEnum, UpdateCouponInput (+1 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (34): @boxicons/react, class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, SizeOption() (+26 more)

### Community 3 - "framer-motion"
Cohesion: 0.18
Nodes (13): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+5 more)

### Community 4 - "admin-bulk-delete.ts"
Cohesion: 0.14
Nodes (21): DELETE(), GET(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+13 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.12
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "use-cart.ts"
Cohesion: 0.14
Nodes (18): addCartItem(), getCart(), CartWithItems, useCart(), GuestCartStore, useCartStore, CartData, CartProduct (+10 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (21): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+13 more)

### Community 8 - "checkout/types.ts"
Cohesion: 0.24
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 9 - "banners/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 10 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 11 - "admin/components/index.ts"
Cohesion: 0.13
Nodes (16): AdminAccordsPage(), AdminDesignersPage(), AdminNotesPage(), getAdminList(), AdminAccordsManager(), AdminBrand(), AdminBrandProps, decant (+8 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.10
Nodes (30): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+22 more)

### Community 13 - "formatPrice"
Cohesion: 0.15
Nodes (15): DEFAULT_LOCALE, OrderCard(), OrderCardProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps (+7 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.12
Nodes (20): AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartDrawer(), CartHeader() (+12 more)

### Community 16 - "[id]/page.tsx"
Cohesion: 0.23
Nodes (8): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), getCards()

### Community 17 - "home.tsx"
Cohesion: 0.16
Nodes (14): HomePage(), revalidate, getHomePageData(), AuraPlus(), ITEMS, Blog(), BlogProps, Designers (+6 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 21 - "account-components.test.tsx"
Cohesion: 0.08
Nodes (26): metadata, metadata, metadata, AccountMenuItem, SOCIAL_LINKS, logout(), getPostBySlug(), getPosts() (+18 more)

### Community 22 - "tags/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 23 - "admin/types.ts"
Cohesion: 0.20
Nodes (18): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+10 more)

### Community 24 - "decants.ts"
Cohesion: 0.23
Nodes (8): deleteDecant(), deleteDecants(), columns, CreateDecantInput, CreateDecantSchema, UpdateDecantInput, UpdateDecantPayload, UpdateDecantSchema

### Community 25 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (20): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes (+12 more)

### Community 26 - "orders/actions.ts"
Cohesion: 0.12
Nodes (23): web-push, authenticate(), GET(), POST(), configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification() (+15 more)

### Community 27 - "zod"
Cohesion: 0.04
Nodes (37): zod, CreateBannerInput, CreateBannerSchema, UpdateBannerInput, UpdateBannerSchema, CreatePostInput, CreatePostSchema, CreatePostSchemaBase (+29 more)

### Community 28 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.19
Nodes (22): createAccord(), updateAccord(), createResource(), updateResource(), createDecant(), updateDecant(), createDesigner(), updateDesigner() (+14 more)

### Community 29 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 31 - "perfumes/actions.ts"
Cohesion: 0.12
Nodes (20): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+12 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.11
Nodes (26): lucide-react, ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD (+18 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "authenticateAdmin"
Cohesion: 0.13
Nodes (27): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT() (+19 more)

### Community 39 - "blog-components.test.tsx"
Cohesion: 0.12
Nodes (16): BlogPage(), PageProps, getAll(), post, { push }, BlogDetail(), BlogDetailProps, BlogList() (+8 more)

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.13
Nodes (16): perfume, CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput (+8 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.16
Nodes (13): cloudinary, POST(), uploadImage(), ACCEPTED_FILE_TYPES, ImageUpload(), ImageUploadProps, { endMock, uploadStreamMock }, upload() (+5 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "constants/index.ts"
Cohesion: 0.17
Nodes (11): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, BOTTLE_ML, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, SHIPPING_FEE (+3 more)

### Community 45 - "Button"
Cohesion: 0.15
Nodes (11): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, DeliveryMethodSelectorProps, DiscountType (+3 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "rating-components.test.tsx"
Cohesion: 0.17
Nodes (9): RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), ReviewCardSkeleton(), StarRating() (+1 more)

### Community 48 - "auth/actions.ts"
Cohesion: 0.25
Nodes (11): GET(), GET(), signToken(), getGoogleAuthUrl(), getMe(), googleCallback(), login(), register() (+3 more)

### Community 49 - "designers.ts"
Cohesion: 0.18
Nodes (10): deleteDesigner(), deleteDesigners(), columns, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.18
Nodes (12): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminDecantRow, toAdminDecantRows(), toAdminOrderRows(), toAdminPerfumeRows() (+4 more)

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "rating-summary.tsx"
Cohesion: 0.22
Nodes (8): @tanstack/react-query, getReviews(), RatingSummary(), RatingSummaryProps, response, useReviews(), QueryProvider(), QueryProviderProps

### Community 55 - "reviews/types.ts"
Cohesion: 0.20
Nodes (15): createReview(), deleteReview(), updateReview(), voteReview(), ReviewCard(), ReviewForm(), reviewsKeys, useCreateReview() (+7 more)

### Community 56 - "shared/utils/index.ts"
Cohesion: 0.21
Nodes (10): RELATIVE_DATE_THRESHOLD_DAYS, AdminDashboardProps, AdminOrdersTableProps, columns, AdminRecentOrders(), AdminRecentOrdersProps, AdminOrderRow, DateValue (+2 more)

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
Cohesion: 0.17
Nodes (18): @prisma/client, server-only, GET(), POST(), GET(), db, getActive(), GetPostsParams (+10 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.15
Nodes (16): HomePageData, HomeProps, NotePerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+8 more)

### Community 64 - "shared/components/index.ts"
Cohesion: 0.11
Nodes (17): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, Perfume(), PerfumeProps, PerfumeSize (+9 more)

### Community 65 - "admin-resource-manager.tsx"
Cohesion: 0.14
Nodes (15): deleteCoupon(), deleteCoupons(), columns, AdminCouponsManager(), columns, columns, items, { refresh, toastSuccess } (+7 more)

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

### Community 79 - "use-push-subscription.ts"
Cohesion: 0.25
Nodes (9): authHeaders(), subscribePush(), unsubscribePush(), getVapidPublicKey(), usePushSubscription, PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema (+1 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 92 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 93 - "perfume/[slug]/page.tsx"
Cohesion: 0.29
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), DEFAULT_CURRENCY, getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription() (+2 more)

### Community 95 - "top-bar.tsx"
Cohesion: 0.22
Nodes (7): ShareStatus, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 96 - "admin-perfumes-table.tsx"
Cohesion: 0.15
Nodes (15): @tanstack/react-table, deletePerfumes(), AdminPerfumesTable(), createColumns(), features, GenderFilter, getCellPadding(), getHeaderPadding() (+7 more)

### Community 97 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 98 - "isPrismaError"
Cohesion: 0.13
Nodes (22): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT(), RouteParams (+14 more)

### Community 99 - "app/layout.tsx"
Cohesion: 0.24
Nodes (7): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, SITE_URL

### Community 100 - "crud.ts"
Cohesion: 0.27
Nodes (7): deleteAccords(), getAuthHeaders(), deleteResources(), requestDelete(), requestResource(), fetchMock, UploadedImage

### Community 101 - "notes/actions.ts"
Cohesion: 0.14
Nodes (23): @prisma/adapter-pg, findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), DELETE() (+15 more)

### Community 102 - "admin-coupon-form-modal.tsx"
Cohesion: 0.26
Nodes (8): createCoupon(), updateCoupon(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminFormSelect(), AdminFormSelectProps, options, getOptionalNumber()

### Community 103 - "api/auth.ts"
Cohesion: 0.21
Nodes (13): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), LoginContent(), RegisterContent(), { push } (+5 more)

### Community 104 - "useFavorites"
Cohesion: 0.29
Nodes (7): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike }, useFavorites()

### Community 105 - "use-create-order.ts"
Cohesion: 0.20
Nodes (9): createOrder(), useCreateOrder(), CouponCodeSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum (+1 more)

### Community 106 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 107 - "reviews/[id]/route.ts"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, create() (+5 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.22
Nodes (11): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding(), helper (+3 more)

### Community 109 - "database.ts"
Cohesion: 0.30
Nodes (9): @playwright/test, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase(), getPerfumeStock() (+1 more)

### Community 110 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 111 - "notes.tsx"
Cohesion: 0.32
Nodes (6): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote

### Community 112 - "perfume-box.tsx"
Cohesion: 0.36
Nodes (6): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 113 - "reviews/actions.ts"
Cohesion: 0.27
Nodes (9): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser (+1 more)

### Community 114 - "react"
Cohesion: 0.12
Nodes (13): react, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe, TablePagination() (+5 more)

### Community 116 - "accords.ts"
Cohesion: 0.17
Nodes (9): API_ROUTES, getAccords(), getActiveBanners(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema (+1 more)

### Community 117 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 118 - "blog/[slug]/page.tsx"
Cohesion: 0.49
Nodes (8): BlogPostPage(), generateMetadata(), getPost, PageProps, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription(), getAbsoluteUrl()

### Community 119 - "api/perfumes.ts"
Cohesion: 0.31
Nodes (6): deletePerfume(), getPerfumes(), GetPerfumesParams, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, usePerfumes()

### Community 120 - "review-card.tsx"
Cohesion: 0.33
Nodes (6): HelpfulButton(), HelpfulButtonProps, ReviewCardProps, ReviewList(), ReviewListProps, ReviewWithVote

### Community 121 - "perfumes/route.ts"
Cohesion: 0.13
Nodes (17): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+9 more)

### Community 122 - "review-components.test.tsx"
Cohesion: 0.31
Nodes (7): { remove, vote, create, update }, ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, ReviewSort, reviewFixture

### Community 123 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 124 - "checkout.tsx"
Cohesion: 0.11
Nodes (24): metadata, CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, ContactForm() (+16 more)

### Community 125 - "vitest"
Cohesion: 0.09
Nodes (18): @testing-library/react, @testing-library/user-event, vitest, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, { deletePerfumeMock }, perfume, orders (+10 more)

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 128 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 129 - "auth-cookie.ts"
Cohesion: 0.24
Nodes (9): GET(), POST(), { loginMock }, POST(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie() (+1 more)

### Community 130 - "orders.tsx"
Cohesion: 0.12
Nodes (20): getOrders(), OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps, TRACKING_STEPS, OrdersPage() (+12 more)

### Community 131 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (5): react-hot-toast, AdminLayout(), metadata, ADMIN_SUCCESS_MESSAGE_DURATION_MS, getAdminById()

### Community 133 - "json-ld.tsx"
Cohesion: 0.50
Nodes (3): JsonLd(), JsonLdProps, JsonLdValue

### Community 142 - "notes.ts"
Cohesion: 0.18
Nodes (11): deleteAccord(), deleteResource(), deleteNote(), deleteNotes(), columns, AdminNoteRow, CreateNoteInput, CreateNoteSchema (+3 more)

## Knowledge Gaps
- **537 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+532 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 595 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `cn`, `admin/layout.tsx`, `framer-motion`, `orders.tsx`, `use-cart.ts`, `ui/index.ts`, `checkout/types.ts`, `json-ld.tsx`, `bottom-nav.tsx`, `admin/components/index.ts`, `formatPrice`, `package.json`, `notes.ts`, `[id]/page.tsx`, `cart.tsx`, `home.tsx`, `experience.tsx`, `account-components.test.tsx`, `admin/types.ts`, `decants.ts`, `admin-perfume-form-modal.tsx`, `admin-catalog-form-modals.test.tsx`, `auth/components/index.ts`, `perfumes/actions.ts`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `blog-components.test.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `Button`, `rating-components.test.tsx`, `designers.ts`, `rating-summary.tsx`, `shared/utils/index.ts`, `PerfumeCard`, `shared/components/index.ts`, `admin-resource-manager.tsx`, `use-push-subscription.ts`, `perfume/[slug]/page.tsx`, `top-bar.tsx`, `admin-perfumes-table.tsx`, `app/layout.tsx`, `admin-coupon-form-modal.tsx`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `cart-item.tsx`, `notes.tsx`, `perfume-box.tsx`, `reviews/actions.ts`, `blog/[slug]/page.tsx`, `api/perfumes.ts`, `review-card.tsx`, `review-components.test.tsx`, `checkout.tsx`, `vitest`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `orders.tsx`, `framer-motion`, `use-vibes.ts`, `formatPrice`, `package.json`, `notes.ts`, `home.tsx`, `experience.tsx`, `account-components.test.tsx`, `admin/types.ts`, `decants.ts`, `admin-perfume-form-modal.tsx`, `orders/actions.ts`, `admin-catalog-form-modals.test.tsx`, `perfumes/actions.ts`, `lucide-react`, `blog-components.test.tsx`, `perfumes/schema.ts`, `categories-filter.tsx`, `auth/actions.ts`, `designers.ts`, `perfumes/page.tsx`, `seed.ts`, `reviews/types.ts`, `PerfumeCard`, `admin-resource-manager.tsx`, `use-tags.ts`, `constants/perfumes.ts`, `admin-perfumes-table.tsx`, `notes/actions.ts`, `admin-orders-table.tsx`, `database.ts`, `reviews/actions.ts`, `react`, `accords.ts`, `blog/[slug]/page.tsx`, `api/perfumes.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth-cookie.ts`, `orders.tsx`, `framer-motion`, `cn`, `ui/index.ts`, `use-cart.ts`, `json-ld.tsx`, `checkout/types.ts`, `meta-description.ts`, `bottom-nav.tsx`, `admin/components/index.ts`, `parsePaginationParams`, `formatPrice`, `package.json`, `cart.tsx`, `home.tsx`, `experience.tsx`, `account-components.test.tsx`, `admin/types.ts`, `admin-perfume-form-modal.tsx`, `orders/actions.ts`, `admin-catalog-form-modals.test.tsx`, `auth/components/index.ts`, `perfumes/actions.ts`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `blog-components.test.tsx`, `perfumes/schema.ts`, `image-upload.tsx`, `categories-filter.tsx`, `Button`, `rating-components.test.tsx`, `auth/actions.ts`, `rating-summary.tsx`, `shared/utils/index.ts`, `PerfumeCard`, `shared/components/index.ts`, `admin-resource-manager.tsx`, `perfume/[slug]/page.tsx`, `top-bar.tsx`, `admin-perfumes-table.tsx`, `crud.ts`, `notes/actions.ts`, `admin-coupon-form-modal.tsx`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `cart-item.tsx`, `notes.tsx`, `perfume-box.tsx`, `react`, `perfumes/route.ts`, `review-components.test.tsx`, `checkout.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _537 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAuth` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06588235294117648 - nodes in this community are weakly interconnected._
- **Should `admin-bulk-delete.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._