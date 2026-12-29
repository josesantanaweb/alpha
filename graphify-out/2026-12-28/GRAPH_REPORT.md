# Graph Report - aura  (2026-12-28)

## Corpus Check
- 631 files · ~1,133,901 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2135 nodes · 5938 edges · 127 communities (114 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9abd3c3a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- discount-code-form.tsx
- cn
- slider-home.test.tsx
- admin-bulk-delete.ts
- react
- accords/actions.ts
- verifyToken
- checkout.tsx
- banners/actions.ts
- bottom-nav.tsx
- admin/components/index.ts
- parsePaginationParams
- import-perfumes.ts
- package.json
- cart.tsx
- home/actions.ts
- home.tsx
- dependencies
- experience.tsx
- seasons/actions.ts
- constants/index.ts
- tags/actions.ts
- admin/types.ts
- decants/actions.ts
- next
- zod
- longevities/actions.ts
- shared/components/index.ts
- sillages/actions.ts
- blog/[slug]/page.tsx
- similar-accords.tsx
- compilerOptions
- devDependencies
- lucide-react
- blog/actions.ts
- caveman/SKILL.md
- caveman-commit
- authenticateAdmin
- formatDate
- perfumes/schema.ts
- Aura
- designers/actions.ts
- categories-filter.tsx
- app/layout.tsx
- payment-components.test.tsx
- Estrategia SEO de Aura
- perfume/[slug]/opengraph-image.tsx
- cart-button.tsx
- notes/[id]/route.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- admin.ts
- rating-summary.tsx
- auth-guard.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- orders/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- ROUTES
- perfume.tsx
- ApiResult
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
- blog/[slug]/opengraph-image.tsx
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- perfume/[slug]/page.tsx
- run.ts
- @prisma/client
- constants/perfumes.ts
- admin-perfume-form-modal.test.tsx
- format-price.ts
- admin-perfumes-table.tsx
- feelings/actions.ts
- decants/[id]/route.ts
- app/opengraph-image.tsx
- perfume-detail-sections.test.tsx
- notes/actions.ts
- date-picker.tsx
- api/auth.ts
- useFavorites
- notes/page.tsx
- admin-navbar-components.test.tsx
- isPrismaError
- admin-orders-table.tsx
- database.ts
- use-accords.ts
- perfumes/types.ts
- checkout.test.tsx
- find-your-vibe.test.tsx
- eslint.config.mjs
- types/index.ts
- size-badge.tsx
- use-posts.ts
- table-pagination.tsx
- perfumes/actions.ts
- formatPrice
- vitest
- auth/actions.ts
- orders.tsx
- framer-motion
- notes/schema.ts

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

## Communities (127 total, 9 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.11
Nodes (18): authHeaders(), subscribePush(), unsubscribePush(), { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, AdminGuard(), { authState, replace }, GuestGuard(), { authState, push } (+10 more)

### Community 1 - "discount-code-form.tsx"
Cohesion: 0.07
Nodes (38): zustand, validateCouponCode(), createOrder(), DiscountCodeForm(), DiscountCodeFormProps, GuestCartStore, useCartStore, CartProduct (+30 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (31): @boxicons/react, class-variance-authority, tailwind-merge, OrderItemSummary(), OrderItemSummaryProps, SliderHomeSlideProps, EmptyState(), EmptyStateProps (+23 more)

### Community 3 - "slider-home.test.tsx"
Cohesion: 0.27
Nodes (9): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHome(), SliderHomeProps, slideVariants, banners (+1 more)

### Community 4 - "admin-bulk-delete.ts"
Cohesion: 0.14
Nodes (20): DELETE(), GET(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+12 more)

### Community 5 - "react"
Cohesion: 0.11
Nodes (24): react, getDesigners(), CartAuraPlusCard(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender() (+16 more)

### Community 6 - "accords/actions.ts"
Cohesion: 0.20
Nodes (15): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+7 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET(), authenticate() (+14 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.11
Nodes (25): metadata, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER, Checkout() (+17 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "bottom-nav.tsx"
Cohesion: 0.14
Nodes (12): AppLayout(), { layoutState }, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS (+4 more)

### Community 11 - "admin/components/index.ts"
Cohesion: 0.13
Nodes (15): AdminAccordFormModal(), AdminAccordsManager(), columns, decant, perfume, {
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
}, AdminDecantFormModal(), AdminDecantsManager() (+7 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 13 - "import-perfumes.ts"
Cohesion: 0.27
Nodes (10): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), CreatePerfumeSchema, ImportPerfumeSchema (+2 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jose (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.24
Nodes (11): Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, item (+3 more)

### Community 16 - "home/actions.ts"
Cohesion: 0.18
Nodes (13): GET(), ExplorerPage(), generateMetadata(), getNote, NotePerfumesPage(), PageProps, HomePage(), revalidate (+5 more)

### Community 17 - "home.tsx"
Cohesion: 0.22
Nodes (10): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), HomeProps, post (+2 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+16 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.17
Nodes (15): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, logout(), user (+7 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

### Community 23 - "admin/types.ts"
Cohesion: 0.17
Nodes (20): clsx, AdminBrand(), AdminBrandProps, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem() (+12 more)

### Community 24 - "decants/actions.ts"
Cohesion: 0.20
Nodes (10): AdminDecantsPage(), AdminDecantRow, toAdminDecantRows(), getAdminList(), CreateDecantInput, CreateDecantSchema, UpdateDecantInput, UpdateDecantPayload (+2 more)

### Community 25 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 26 - "zod"
Cohesion: 0.22
Nodes (7): zod, AddCartItemInput, AddCartItemSchema, CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 27 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 28 - "shared/components/index.ts"
Cohesion: 0.13
Nodes (27): createCoupon(), updateCoupon(), createDesigner(), updateDesigner(), createNote(), updateNote(), CreateAccordInput, CreateAccordSchema (+19 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 31 - "similar-accords.tsx"
Cohesion: 0.15
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.16
Nodes (21): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+13 more)

### Community 35 - "blog/actions.ts"
Cohesion: 0.14
Nodes (20): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), create() (+12 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "authenticateAdmin"
Cohesion: 0.18
Nodes (20): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+12 more)

### Community 39 - "formatDate"
Cohesion: 0.10
Nodes (18): PageProps, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+10 more)

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.15
Nodes (12): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumesSchema (+4 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "designers/actions.ts"
Cohesion: 0.08
Nodes (28): cloudinary, AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, POST(), getAdminList() (+20 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 45 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 48 - "cart-button.tsx"
Cohesion: 0.12
Nodes (17): getCart(), AnimState, CartButton(), CartButtonProps, transitions, variants, useCart(), DecantSource (+9 more)

### Community 49 - "notes/[id]/route.ts"
Cohesion: 0.38
Nodes (6): DELETE(), GET(), PUT(), RouteParams, getOne(), remove()

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.30
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), AdminPerfume

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "admin.ts"
Cohesion: 0.20
Nodes (9): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES (+1 more)

### Community 55 - "rating-summary.tsx"
Cohesion: 0.06
Nodes (48): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), HelpfulButton(), HelpfulButtonProps (+40 more)

### Community 56 - "auth-guard.tsx"
Cohesion: 0.38
Nodes (3): metadata, AuthGuard(), { authState, push }

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "orders/actions.ts"
Cohesion: 0.10
Nodes (24): web-push, authenticate(), GET(), POST(), authenticate(), DELETE(), db, configureWebPush() (+16 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "ROUTES"
Cohesion: 0.17
Nodes (14): ROUTES, NotePerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS (+6 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.23
Nodes (10): BOTTLE_ML, PerfumeProps, SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector(), SizeSelectorProps, PerfumeWithRelations (+2 more)

### Community 65 - "ApiResult"
Cohesion: 0.18
Nodes (13): ADMIN_SUCCESS_MESSAGE_DURATION_MS, columns, items, { refresh }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManager(), AdminResourceManagerProps (+5 more)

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

### Community 79 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "@prisma/client"
Cohesion: 0.20
Nodes (7): @prisma/client, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), useTags(), useVibes()

### Community 92 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 93 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume

### Community 95 - "format-price.ts"
Cohesion: 0.27
Nodes (5): DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_URL, FormatPriceOptions, PriceValue

### Community 96 - "admin-perfumes-table.tsx"
Cohesion: 0.08
Nodes (39): getAuthHeaders(), createPerfume(), deletePerfume(), deletePerfumes(), getPerfumes(), GetPerfumesParams, updatePerfume(), UploadedImage (+31 more)

### Community 97 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 98 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 99 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 100 - "perfume-detail-sections.test.tsx"
Cohesion: 0.16
Nodes (9): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges(), CollapsibleSection() (+1 more)

### Community 101 - "notes/actions.ts"
Cohesion: 0.51
Nodes (5): create(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, update(), getNoteImagePath(), normalizeNoteName()

### Community 102 - "date-picker.tsx"
Cohesion: 0.40
Nodes (5): date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants

### Community 103 - "api/auth.ts"
Cohesion: 0.14
Nodes (16): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+8 more)

### Community 104 - "useFavorites"
Cohesion: 0.14
Nodes (13): PageProps, metadata, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike } (+5 more)

### Community 105 - "notes/page.tsx"
Cohesion: 0.67
Nodes (3): AdminNotesPage(), toAdminNoteRows(), getAdminList()

### Community 106 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (11): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar() (+3 more)

### Community 107 - "isPrismaError"
Cohesion: 0.16
Nodes (23): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+15 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.13
Nodes (16): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+8 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 111 - "perfumes/types.ts"
Cohesion: 0.21
Nodes (9): NotePerfumes(), assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, PerfumeWithAccords (+1 more)

### Community 112 - "checkout.test.tsx"
Cohesion: 0.50
Nodes (3): item, { replace, createOrder, cartState, orderState }, user

### Community 114 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 116 - "types/index.ts"
Cohesion: 0.15
Nodes (24): API_ROUTES, createAccord(), deleteAccord(), deleteAccords(), updateAccord(), deleteCoupon(), deleteCoupons(), createResource() (+16 more)

### Community 119 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 120 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 121 - "perfumes/actions.ts"
Cohesion: 0.11
Nodes (26): DELETE(), GET(), PUT(), RouteParams, authenticate(), GET(), POST(), VALID_CATEGORIES (+18 more)

### Community 124 - "formatPrice"
Cohesion: 0.14
Nodes (16): CartItem(), CartItemProps, item, CartProgress(), CartProgressProps, QuantityStepper(), QuantityStepperProps, CartData (+8 more)

### Community 125 - "vitest"
Cohesion: 0.09
Nodes (18): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, orders, { pathname, push }, submenu (+10 more)

### Community 129 - "auth/actions.ts"
Cohesion: 0.09
Nodes (28): server-only, AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, GET(), GET(), POST(), { loginMock } (+20 more)

### Community 130 - "orders.tsx"
Cohesion: 0.10
Nodes (26): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+18 more)

### Community 133 - "framer-motion"
Cohesion: 0.18
Nodes (11): framer-motion, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, LikeButton() (+3 more)

### Community 142 - "notes/schema.ts"
Cohesion: 0.33
Nodes (5): CreateNoteInput, CreateNoteSchema, UpdateNoteInput, UpdateNotePayload, UpdateNoteSchema

## Knowledge Gaps
- **536 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+531 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 594 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `auth/actions.ts`, `discount-code-form.tsx`, `cn`, `slider-home.test.tsx`, `orders.tsx`, `framer-motion`, `checkout.tsx`, `bottom-nav.tsx`, `admin/components/index.ts`, `package.json`, `cart.tsx`, `home/actions.ts`, `home.tsx`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `shared/components/index.ts`, `blog/[slug]/page.tsx`, `similar-accords.tsx`, `lucide-react`, `formatDate`, `designers/actions.ts`, `categories-filter.tsx`, `app/layout.tsx`, `payment-components.test.tsx`, `perfume/[slug]/opengraph-image.tsx`, `cart-button.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `ROUTES`, `perfume.tsx`, `ApiResult`, `perfume/[slug]/page.tsx`, `admin-perfumes-table.tsx`, `perfume-detail-sections.test.tsx`, `date-picker.tsx`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `perfumes/types.ts`, `use-debounce.ts`, `find-your-vibe.test.tsx`, `types/index.ts`, `size-badge.tsx`, `table-pagination.tsx`, `formatPrice`, `vitest`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `auth/actions.ts`, `discount-code-form.tsx`, `slider-home.test.tsx`, `cn`, `orders.tsx`, `accords/actions.ts`, `verifyToken`, `banners/actions.ts`, `admin/components/index.ts`, `import-perfumes.ts`, `package.json`, `home/actions.ts`, `home.tsx`, `experience.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `admin/types.ts`, `decants/actions.ts`, `longevities/actions.ts`, `shared/components/index.ts`, `sillages/actions.ts`, `blog/[slug]/page.tsx`, `similar-accords.tsx`, `blog/actions.ts`, `formatDate`, `perfumes/schema.ts`, `designers/actions.ts`, `categories-filter.tsx`, `seed.ts`, `admin.ts`, `rating-summary.tsx`, `orders/actions.ts`, `ROUTES`, `constants/perfumes.ts`, `admin-perfumes-table.tsx`, `feelings/actions.ts`, `notes/actions.ts`, `isPrismaError`, `admin-orders-table.tsx`, `database.ts`, `perfumes/types.ts`, `find-your-vibe.test.tsx`, `types/index.ts`, `use-posts.ts`, `perfumes/actions.ts`, `vitest`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth/actions.ts`, `discount-code-form.tsx`, `slider-home.test.tsx`, `cn`, `react`, `framer-motion`, `checkout.tsx`, `bottom-nav.tsx`, `admin/components/index.ts`, `parsePaginationParams`, `import-perfumes.ts`, `package.json`, `cart.tsx`, `home.tsx`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `shared/components/index.ts`, `blog/[slug]/page.tsx`, `similar-accords.tsx`, `lucide-react`, `formatDate`, `perfumes/schema.ts`, `designers/actions.ts`, `categories-filter.tsx`, `app/layout.tsx`, `payment-components.test.tsx`, `perfume/[slug]/opengraph-image.tsx`, `cart-button.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `ROUTES`, `perfume.tsx`, `ApiResult`, `perfume/[slug]/page.tsx`, `admin-perfume-form-modal.test.tsx`, `format-price.ts`, `admin-perfumes-table.tsx`, `perfume-detail-sections.test.tsx`, `notes/actions.ts`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `perfumes/types.ts`, `checkout.test.tsx`, `find-your-vibe.test.tsx`, `types/index.ts`, `size-badge.tsx`, `table-pagination.tsx`, `perfumes/actions.ts`, `formatPrice`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _536 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAuth` be split into smaller, more focused modules?**
  _Cohesion score 0.10810810810810811 - nodes in this community are weakly interconnected._
- **Should `discount-code-form.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06734006734006734 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07246376811594203 - nodes in this community are weakly interconnected._