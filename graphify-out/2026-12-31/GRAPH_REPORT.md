# Graph Report - aura  (2026-12-31)

## Corpus Check
- 688 files · ~2,166,670 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2354 nodes · 6686 edges · 129 communities (116 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e326ad3c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- account-components.test.tsx
- discount-code-form.tsx
- cn
- framer-motion
- notes/actions.ts
- react
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- admin-perfumes-table.tsx
- admin/components/index.ts
- decants/actions.ts
- pricing-calculator.tsx
- package.json
- cart.tsx
- perfumes/actions.ts
- perfume-box.tsx
- dependencies
- experience.tsx
- zod
- cart-item.tsx
- tags/actions.ts
- admin-sidebar-components.test.tsx
- shared/components/index.ts
- admin-perfume-notes-field.tsx
- bottom-nav.tsx
- vitest
- designers/actions.ts
- sillages/actions.ts
- api/auth.ts
- perfumes/types.ts
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- blog/actions.ts
- admin-auth.ts
- import-perfumes.ts
- Aura
- image-upload.tsx
- coupons/schema.ts
- constants/index.ts
- isPrismaError
- Estrategia SEO de Aura
- next
- admin/types.ts
- api/perfumes.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- orders/actions.ts
- ApiResult
- blog/[slug]/opengraph-image.tsx
- reviews/actions.ts
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- perfume.tsx
- admin-navbar-components.test.tsx
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- cart-checkout-panel.tsx
- Graphify Knowledge Graph Rules
- Auth Module (JWT)
- actions.ts DB Layer
- Dont-Like Feeling Vote Icon
- Heavy Sillage Vote Icon
- Next.js Logo
- Community Votes (UserVote)
- checkout/types.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- rating.tsx
- add-to-cart.tsx
- scripts
- checkout-summary.test.tsx
- designers.ts
- formatDate
- feelings/actions.ts
- server-only
- home/actions.ts
- blog/[slug]/page.tsx
- admin/layout.tsx
- auth/components/index.ts
- format-price.ts
- useAuth
- [id]/page.tsx
- breadcrumbs.tsx
- authenticateAdmin
- app/layout.tsx
- Checkout
- database.ts
- useFavorites
- perfume/[slug]/page.tsx
- perfume-detail-sections.test.tsx
- parsePaginationParams
- types/index.ts
- generate-icons.mjs
- eslint.config.mjs
- decants/[id]/route.ts
- perfumes/[id]/vote/route.ts
- db.ts
- slider.tsx
- top-bar.tsx
- find-your-vibe.test.tsx
- auth/actions.ts
- lucide-react
- perfumes/schema.ts
- reviews/[id]/route.ts
- app/opengraph-image.tsx
- admin-orders-table.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 199 edges
2. `vitest` - 132 edges
3. `@testing-library/react` - 99 edges
4. `@prisma/client` - 91 edges
5. `lucide-react` - 82 edges
6. `@testing-library/user-event` - 74 edges
7. `isPrismaError()` - 67 edges
8. `authenticateAdmin()` - 66 edges
9. `cn()` - 66 edges
10. `useAuth` - 56 edges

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

## Communities (129 total, 10 thin omitted)

### Community 0 - "account-components.test.tsx"
Cohesion: 0.17
Nodes (16): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, SOCIAL_URLS, logout() (+8 more)

### Community 1 - "discount-code-form.tsx"
Cohesion: 0.19
Nodes (14): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, useValidateCoupon(), ApplyCouponInput, CreateCouponSchema, CouponData, DiscountType (+6 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (33): class-variance-authority, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, OrderItemSummary(), OrderItemSummaryProps, EmptyState(), EmptyStateProps (+25 more)

### Community 3 - "framer-motion"
Cohesion: 0.18
Nodes (13): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+5 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.17
Nodes (16): DELETE(), GET(), PUT(), RouteParams, create(), getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} (+8 more)

### Community 5 - "react"
Cohesion: 0.10
Nodes (23): react, getDesigners(), OrderSuccessModalProps, useDesigners(), AuraPlus(), ITEMS, FilterButton(), FilterDesigner() (+15 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.17
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.12
Nodes (19): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER, ContactForm(), ContactFormProps, DeliveryMethodSelector() (+11 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "admin-perfumes-table.tsx"
Cohesion: 0.10
Nodes (23): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+15 more)

### Community 11 - "admin/components/index.ts"
Cohesion: 0.14
Nodes (15): AdminAccordsPage(), AdminDesignersPage(), AdminNotesPage(), getAdminList(), AdminAccordsManager(), AdminBrand(), AdminBrandProps, decant (+7 more)

### Community 12 - "decants/actions.ts"
Cohesion: 0.12
Nodes (18): AdminDecantsPage(), createDecant(), deleteDecant(), deleteDecants(), updateDecant(), AdminDecantFormModal(), AdminDecantsManager(), columns (+10 more)

### Community 13 - "pricing-calculator.tsx"
Cohesion: 0.05
Nodes (70): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+62 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (29): name, private, version, @boxicons/react, date-fns, dotenv, eslint, eslint-config-next (+21 more)

### Community 15 - "cart.tsx"
Cohesion: 0.10
Nodes (23): getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Cart() (+15 more)

### Community 16 - "perfumes/actions.ts"
Cohesion: 0.17
Nodes (14): DELETE(), GET(), PUT(), RouteParams, CATEGORY_MODEL_MAP, create(), getOne(), remove() (+6 more)

### Community 17 - "perfume-box.tsx"
Cohesion: 0.26
Nodes (8): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "zod"
Cohesion: 0.12
Nodes (18): zod, DELETE(), GET(), PUT(), RouteParams, AddCartItemInput, AddCartItemSchema, getOne() (+10 more)

### Community 21 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "admin-sidebar-components.test.tsx"
Cohesion: 0.17
Nodes (19): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+11 more)

### Community 24 - "shared/components/index.ts"
Cohesion: 0.21
Nodes (16): DISCOUNT_TYPE_OPTIONS, AdminDecantFormModalProps, AdminFormModal(), AdminFormModalProps, AdminFormSelect(), AdminFormSelectProps, FormErrors, AdminResourceFormProps (+8 more)

### Community 25 - "admin-perfume-notes-field.tsx"
Cohesion: 0.27
Nodes (10): AdminPerfumeFormModalProps, AdminNoteStageSelect(), AdminNoteStageSelectProps, AdminPerfumeNotesField(), AdminPerfumeNotesFieldProps, STAGES, AdminPerfumesTableProps, AdminNoteOption (+2 more)

### Community 26 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 27 - "vitest"
Cohesion: 0.06
Nodes (28): @testing-library/react, @testing-library/user-event, vitest, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, { deletePerfumeMock }, perfume, options, orders (+20 more)

### Community 28 - "designers/actions.ts"
Cohesion: 0.16
Nodes (17): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), GetPostsParams (+9 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "api/auth.ts"
Cohesion: 0.17
Nodes (15): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), AuthInitializer(), LoginContent() (+7 more)

### Community 31 - "perfumes/types.ts"
Cohesion: 0.14
Nodes (12): NotePerfumes(), assignment, note, Notes(), NotesProps, STAGE_TITLE, AdminPerfume, PerfumeNoteWithNote (+4 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.14
Nodes (23): ROUTES, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts() (+15 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "blog/actions.ts"
Cohesion: 0.21
Nodes (13): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreatePostInput (+5 more)

### Community 39 - "admin-auth.ts"
Cohesion: 0.13
Nodes (17): DELETE(), GET(), POST(), DELETE(), GET(), POST(), POST(), { authenticateAdminMock, applyCatalogPricingMock } (+9 more)

### Community 40 - "import-perfumes.ts"
Cohesion: 0.20
Nodes (13): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS (+5 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "coupons/schema.ts"
Cohesion: 0.13
Nodes (13): ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, DiscountTypeEnum, UpdateCouponInput, UpdateCouponSchema, CreateOrderInput (+5 more)

### Community 44 - "constants/index.ts"
Cohesion: 0.10
Nodes (19): @prisma/client, API_ROUTES, getActiveBanners(), getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, createSupply() (+11 more)

### Community 45 - "isPrismaError"
Cohesion: 0.11
Nodes (27): GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, GET(), POST() (+19 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 48 - "admin/types.ts"
Cohesion: 0.13
Nodes (23): registerSupplyMovement(), AdminSuppliesManager(), AdminSuppliesManagerProps, AdminSupplyHistoryModal(), AdminSupplyHistoryModalProps, AdminSupplyMovementModal(), AdminSupplyMovementModalProps, AdminOrderOption (+15 more)

### Community 49 - "api/perfumes.ts"
Cohesion: 0.20
Nodes (12): getAuthHeaders(), createPerfume(), deletePerfume(), getPerfumes(), GetPerfumesParams, updatePerfume(), UploadedImage, uploadImage() (+4 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.23
Nodes (13): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminSuppliesPage(), toAdminOrderRows(), toAdminPerfumeRows(), toAdminOrderOptions(), toAdminSupplyMovementRows() (+5 more)

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "orders/actions.ts"
Cohesion: 0.20
Nodes (14): authenticate(), GET(), authenticate(), GET(), POST(), notifyAdminsOnNewOrder(), createOrder(), CURRENCY_MAP (+6 more)

### Community 54 - "ApiResult"
Cohesion: 0.16
Nodes (11): columns, items, { refresh, toastSuccess }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps, AdminRowActions(), AdminRowActionsProps (+3 more)

### Community 55 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 56 - "reviews/actions.ts"
Cohesion: 0.05
Nodes (57): @tanstack/react-query, getAccords(), createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), useAccords() (+49 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "accords/actions.ts"
Cohesion: 0.17
Nodes (17): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), create() (+9 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.15
Nodes (16): ExplorerProps, HomePageData, HomeProps, NotePerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps (+8 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.15
Nodes (17): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+9 more)

### Community 65 - "admin-navbar-components.test.tsx"
Cohesion: 0.36
Nodes (6): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin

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

### Community 71 - "cart-checkout-panel.tsx"
Cohesion: 0.29
Nodes (5): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps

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

### Community 79 - "checkout/types.ts"
Cohesion: 0.24
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 90 - "add-to-cart.tsx"
Cohesion: 0.19
Nodes (13): zustand, createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder() (+5 more)

### Community 91 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 92 - "checkout-summary.test.tsx"
Cohesion: 0.36
Nodes (7): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderSuccessModal(), DeliveryMethod

### Community 93 - "designers.ts"
Cohesion: 0.12
Nodes (16): SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, createDesigner(), deleteDesigner(), deleteDesigners(), updateDesigner(), AdminDesignerFormModal() (+8 more)

### Community 95 - "formatDate"
Cohesion: 0.08
Nodes (25): PageProps, columns, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps (+17 more)

### Community 96 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 97 - "server-only"
Cohesion: 0.14
Nodes (17): server-only, web-push, authenticate(), POST(), authenticate(), DELETE(), configureWebPush(), ensureConfigured() (+9 more)

### Community 98 - "home/actions.ts"
Cohesion: 0.53
Nodes (4): HomePage(), revalidate, getHomePageData(), getBestSellingCards()

### Community 99 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 100 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (5): react-hot-toast, AdminLayout(), metadata, ADMIN_SUCCESS_MESSAGE_DURATION_MS, getAdminById()

### Community 101 - "auth/components/index.ts"
Cohesion: 0.15
Nodes (9): metadata, AdminGuard(), { authState, replace }, AuthGuard(), { authState, push }, GuestGuard(), { authState, push }, Login() (+1 more)

### Community 102 - "format-price.ts"
Cohesion: 0.27
Nodes (5): DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_URL, FormatPriceOptions, PriceValue

### Community 103 - "useAuth"
Cohesion: 0.13
Nodes (17): authHeaders(), subscribePush(), unsubscribePush(), {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User (+9 more)

### Community 104 - "[id]/page.tsx"
Cohesion: 0.22
Nodes (8): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, Explorer(), getCards()

### Community 105 - "breadcrumbs.tsx"
Cohesion: 0.50
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 106 - "authenticateAdmin"
Cohesion: 0.19
Nodes (19): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

### Community 107 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 109 - "database.ts"
Cohesion: 0.11
Nodes (34): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+26 more)

### Community 110 - "useFavorites"
Cohesion: 0.23
Nodes (9): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites() (+1 more)

### Community 111 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 112 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

### Community 113 - "parsePaginationParams"
Cohesion: 0.10
Nodes (28): GET(), POST(), DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock }, GET(), POST() (+20 more)

### Community 116 - "types/index.ts"
Cohesion: 0.11
Nodes (29): createAccord(), deleteAccord(), deleteAccords(), updateAccord(), createCoupon(), deleteCoupon(), deleteCoupons(), updateCoupon() (+21 more)

### Community 117 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 120 - "decants/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), { createMock, revalidatePathMock, updateMock }, decant (+1 more)

### Community 121 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 123 - "db.ts"
Cohesion: 0.15
Nodes (15): @prisma/adapter-pg, DELETE(), GET(), PUT(), RouteParams, GET(), db, getOne() (+7 more)

### Community 127 - "top-bar.tsx"
Cohesion: 0.22
Nodes (7): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), sharePage(), SharePageResult

### Community 128 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 129 - "auth/actions.ts"
Cohesion: 0.14
Nodes (19): GET(), GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE (+11 more)

### Community 130 - "lucide-react"
Cohesion: 0.09
Nodes (28): lucide-react, metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem (+20 more)

### Community 131 - "perfumes/schema.ts"
Cohesion: 0.14
Nodes (13): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumeSchema (+5 more)

### Community 136 - "reviews/[id]/route.ts"
Cohesion: 0.35
Nodes (10): authenticate(), DELETE(), PUT(), RouteParams, create(), remove(), syncPerfumeRating(), syncReviewVoteCounts() (+2 more)

### Community 140 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 141 - "admin-orders-table.tsx"
Cohesion: 0.11
Nodes (17): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding() (+9 more)

## Knowledge Gaps
- **565 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+560 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 626 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `account-components.test.tsx`, `discount-code-form.tsx`, `cn`, `find-your-vibe.test.tsx`, `framer-motion`, `lucide-react`, `similar-accords.tsx`, `checkout.tsx`, `admin-perfumes-table.tsx`, `admin/components/index.ts`, `decants/actions.ts`, `admin-orders-table.tsx`, `package.json`, `cart.tsx`, `pricing-calculator.tsx`, `perfume-box.tsx`, `experience.tsx`, `cart-item.tsx`, `admin-sidebar-components.test.tsx`, `shared/components/index.ts`, `admin-perfume-notes-field.tsx`, `bottom-nav.tsx`, `vitest`, `api/auth.ts`, `perfumes/types.ts`, `admin-dashboard.tsx`, `perfume/[slug]/opengraph-image.tsx`, `image-upload.tsx`, `constants/index.ts`, `admin/types.ts`, `api/perfumes.ts`, `ApiResult`, `reviews/actions.ts`, `PerfumeCard`, `perfume.tsx`, `admin-navbar-components.test.tsx`, `cart-checkout-panel.tsx`, `checkout/types.ts`, `rating.tsx`, `add-to-cart.tsx`, `checkout-summary.test.tsx`, `designers.ts`, `formatDate`, `blog/[slug]/page.tsx`, `admin/layout.tsx`, `auth/components/index.ts`, `useAuth`, `[id]/page.tsx`, `breadcrumbs.tsx`, `app/layout.tsx`, `Checkout`, `useFavorites`, `perfume/[slug]/page.tsx`, `perfume-detail-sections.test.tsx`, `types/index.ts`, `slider.tsx`, `top-bar.tsx`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `constants/index.ts` to `find-your-vibe.test.tsx`, `auth/actions.ts`, `discount-code-form.tsx`, `framer-motion`, `notes/actions.ts`, `react`, `similar-accords.tsx`, `verifyToken`, `lucide-react`, `banners/actions.ts`, `admin-perfumes-table.tsx`, `perfumes/schema.ts`, `decants/actions.ts`, `admin-orders-table.tsx`, `package.json`, `pricing-calculator.tsx`, `perfumes/actions.ts`, `experience.tsx`, `zod`, `tags/actions.ts`, `shared/components/index.ts`, `admin-perfume-notes-field.tsx`, `vitest`, `designers/actions.ts`, `sillages/actions.ts`, `perfumes/types.ts`, `import-perfumes.ts`, `isPrismaError`, `admin/types.ts`, `api/perfumes.ts`, `perfumes/page.tsx`, `seed.ts`, `orders/actions.ts`, `reviews/actions.ts`, `accords/actions.ts`, `PerfumeCard`, `designers.ts`, `formatDate`, `feelings/actions.ts`, `server-only`, `home/actions.ts`, `blog/[slug]/page.tsx`, `database.ts`, `types/index.ts`, `db.ts`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `account-components.test.tsx`, `auth/actions.ts`, `cn`, `discount-code-form.tsx`, `find-your-vibe.test.tsx`, `framer-motion`, `similar-accords.tsx`, `notes/actions.ts`, `lucide-react`, `react`, `perfumes/schema.ts`, `admin/components/index.ts`, `pricing-calculator.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `perfume-box.tsx`, `admin-orders-table.tsx`, `experience.tsx`, `cart-item.tsx`, `admin-sidebar-components.test.tsx`, `bottom-nav.tsx`, `designers/actions.ts`, `api/auth.ts`, `perfumes/types.ts`, `admin-dashboard.tsx`, `perfume/[slug]/opengraph-image.tsx`, `admin-auth.ts`, `import-perfumes.ts`, `image-upload.tsx`, `constants/index.ts`, `isPrismaError`, `admin/types.ts`, `ApiResult`, `reviews/actions.ts`, `PerfumeCard`, `perfume.tsx`, `admin-navbar-components.test.tsx`, `cart-checkout-panel.tsx`, `checkout/types.ts`, `rating.tsx`, `add-to-cart.tsx`, `checkout-summary.test.tsx`, `designers.ts`, `formatDate`, `blog/[slug]/page.tsx`, `auth/components/index.ts`, `format-price.ts`, `useAuth`, `breadcrumbs.tsx`, `app/layout.tsx`, `useFavorites`, `perfume/[slug]/page.tsx`, `perfume-detail-sections.test.tsx`, `parsePaginationParams`, `types/index.ts`, `decants/[id]/route.ts`, `slider.tsx`, `top-bar.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _565 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07138047138047138 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10077519379844961 - nodes in this community are weakly interconnected._
- **Should `checkout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._