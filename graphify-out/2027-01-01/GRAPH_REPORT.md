# Graph Report - aura  (2027-01-01)

## Corpus Check
- 733 files · ~3,171,445 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2532 nodes · 7281 edges · 138 communities (128 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `467434bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin/types.ts
- shared/components/index.ts
- admin-coupon-form-modal.tsx
- Button
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews/[id]/route.ts
- procurement/types.ts
- admin-bulk-delete.ts
- package.json
- cart.tsx
- auth/components/index.ts
- procurement/actions.ts
- dependencies
- experience.tsx
- blog/actions.ts
- procurement/schema.ts
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- types/index.ts
- vitest
- admin-navbar-components.test.tsx
- zod
- authenticateAdmin
- @prisma/client
- compilerOptions
- devDependencies
- lucide-react
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- pricing-calculator/actions.ts
- cn
- perfume/[slug]/page.tsx
- Aura
- longevities/actions.ts
- blog/[slug]/page.tsx
- pricing-calculator/types.ts
- isPrismaError
- Estrategia SEO de Aura
- cart-item.tsx
- designers/actions.ts
- reviews/actions.ts
- sillages/actions.ts
- cart/actions.ts
- favorites/actions.ts
- constants/index.ts
- admin-orders-table.tsx
- coupons.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- home.tsx
- decants/[id]/route.ts
- coupons/actions.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- auth/actions.ts
- Graphify Knowledge Graph Rules
- Auth Module (JWT)
- actions.ts DB Layer
- Dont-Like Feeling Vote Icon
- Heavy Sillage Vote Icon
- Next.js Logo
- Community Votes (UserVote)
- scripts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- use-posts.ts
- discount-code-form.tsx
- decant-drafts.ts
- formatDate
- app/layout.tsx
- categories-filter.tsx
- import-perfumes.ts
- formatPrice
- constants/perfumes.ts
- perfumes/actions.ts
- next
- account-components.test.tsx
- API_ROUTES
- useAuth
- perfumes/[id]/route.ts
- seasons/actions.ts
- blog.tsx
- orders/actions.ts
- pricing-calculator/schema.ts
- database.ts
- useFavorites
- perfumes/page.tsx
- react
- parsePaginationParams
- seed.ts
- bottom-nav.tsx
- table-pagination.tsx
- ROUTES
- add-to-cart.tsx
- use-create-order.ts
- perfume/[slug]/opengraph-image.tsx
- coupons/types.ts
- server-only
- calculate-pricing.ts
- json-ld.tsx
- pricing-calculator.tsx
- perfumes/[id]/vote/route.ts
- pricing-decants-table.tsx
- admin-perfumes-table.tsx
- top-bar.tsx
- orders.tsx
- designers/[id]/route.ts
- reviews/route.ts
- admin-delete-perfume-modal.tsx
- generate-icons.mjs
- eslint.config.mjs
- breadcrumbs.tsx
- perfumes/types.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 205 edges
2. `vitest` - 139 edges
3. `@testing-library/react` - 100 edges
4. `@prisma/client` - 95 edges
5. `lucide-react` - 84 edges
6. `authenticateAdmin()` - 81 edges
7. `@testing-library/user-event` - 75 edges
8. `cn()` - 72 edges
9. `isPrismaError()` - 71 edges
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

## Communities (138 total, 7 thin omitted)

### Community 0 - "admin/types.ts"
Cohesion: 0.16
Nodes (21): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+13 more)

### Community 1 - "shared/components/index.ts"
Cohesion: 0.07
Nodes (32): AdminDecantsPage(), AdminDesignersPage(), AdminNotesPage(), columns, AdminBrand(), decant, designer, perfume (+24 more)

### Community 2 - "admin-coupon-form-modal.tsx"
Cohesion: 0.15
Nodes (23): createAccord(), updateAccord(), createCoupon(), updateCoupon(), updateDesigner(), createNote(), updateNote(), AdminAccordFormModal() (+15 more)

### Community 3 - "Button"
Cohesion: 0.13
Nodes (18): framer-motion, OrderSuccessModal(), OrderSuccessModalProps, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps (+10 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.26
Nodes (11): DELETE(), GET(), PUT(), RouteParams, create(), getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} (+3 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.13
Nodes (16): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+8 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.11
Nodes (30): metadata, Checkout(), ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, PaymentMethodSelector(), PaymentMethodSelectorProps (+22 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.19
Nodes (15): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), Register() (+7 more)

### Community 11 - "reviews/[id]/route.ts"
Cohesion: 0.35
Nodes (10): authenticate(), DELETE(), PUT(), RouteParams, create(), remove(), syncPerfumeRating(), syncReviewVoteCounts() (+2 more)

### Community 12 - "procurement/types.ts"
Cohesion: 0.17
Nodes (14): AdminProcurementPage(), ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, PurchaseItemData, PurchaseOrderWithRelations, PurchaseStatus, PurchaseTotals, baseItem (+6 more)

### Community 13 - "admin-bulk-delete.ts"
Cohesion: 0.10
Nodes (27): DELETE(), GET(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+19 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.09
Nodes (25): getCart(), CartAuraPlusCard(), AnimState, CartButton(), CartButtonProps, transitions, variants, Cart() (+17 more)

### Community 16 - "auth/components/index.ts"
Cohesion: 0.20
Nodes (7): initialize(), AdminGuard(), { authState, replace }, AuthInitializer(), GuestGuard(), { authState, push }, Login()

### Community 17 - "procurement/actions.ts"
Cohesion: 0.16
Nodes (27): DELETE(), GET(), PUT(), RouteParams, unauthorized(), DELETE(), GET(), POST() (+19 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.12
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "blog/actions.ts"
Cohesion: 0.21
Nodes (13): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreatePostInput (+5 more)

### Community 21 - "procurement/schema.ts"
Cohesion: 0.10
Nodes (18): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum, DeletePurchaseOrdersSchema (+10 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateTagInput (+3 more)

### Community 23 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 24 - "Plan de Compras y Abastecimiento"
Cohesion: 0.13
Nodes (14): API, Decisión de arquitectura, Estado, Fase 3 pendiente, Flujo de estados, Incorporación al catálogo, Interfaz administrativa, Modelo de datos (+6 more)

### Community 25 - "procurement-manager.tsx"
Cohesion: 0.13
Nodes (27): catalogPurchaseItem(), createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder(), updatePurchaseOrder(), updatePurchaseOrderStatus() (+19 more)

### Community 26 - "types/index.ts"
Cohesion: 0.11
Nodes (30): deleteAccord(), deleteAccords(), getAccords(), getAuthHeaders(), createResource(), deleteResource(), deleteResources(), requestDelete() (+22 more)

### Community 27 - "vitest"
Cohesion: 0.08
Nodes (20): @testing-library/react, @testing-library/user-event, vitest, options, orders, {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers, notes (+12 more)

### Community 28 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (11): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar() (+3 more)

### Community 29 - "zod"
Cohesion: 0.15
Nodes (16): zod, DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update() (+8 more)

### Community 30 - "authenticateAdmin"
Cohesion: 0.10
Nodes (28): AdminSuppliesPage(), DELETE(), GET(), PUT(), RouteParams, POST(), RouteParams, POST() (+20 more)

### Community 31 - "@prisma/client"
Cohesion: 0.20
Nodes (10): @prisma/client, GetPostsParams, CreateDecantInput, CreateDecantSchema, UpdateDecantInput, UpdateDecantPayload, UpdateDecantSchema, DecantWithPerfume (+2 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.15
Nodes (23): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+15 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "pricing-calculator/actions.ts"
Cohesion: 0.16
Nodes (10): AdminPricingCalculatorPage(), POST(), { authenticateAdminMock, applyCatalogPricingMock }, applyCatalogPricing(), CatalogPricingError, getPricingCalculatorData(), { dbMock, revalidatePathMock, tx }, ApplyCatalogPricingSchema (+2 more)

### Community 39 - "cn"
Cohesion: 0.07
Nodes (33): @boxicons/react, class-variance-authority, date-fns, react-day-picker, EmptyState(), EmptyStateProps, { push }, Avatar() (+25 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.25
Nodes (13): generateMetadata(), getPerfume, PageProps, PerfumePage(), revalidate, sitemap(), getSitemapEntries(), getSimilarCards() (+5 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 44 - "pricing-calculator/types.ts"
Cohesion: 0.19
Nodes (14): PricingCalculatorProps, PricingCostForm(), PricingCostFormProps, PricingSuppliesFieldProps, PricingCalculationResult, PricingCalculationSnapshot, PricingCalculatorInput, PricingDecantOption (+6 more)

### Community 45 - "isPrismaError"
Cohesion: 0.15
Nodes (21): DELETE(), PUT(), RouteParams, isPrismaError(), create(), movementInclude, registerMovement(), remove() (+13 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "cart-item.tsx"
Cohesion: 0.12
Nodes (19): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, CartItemData, CheckoutOrderSummary() (+11 more)

### Community 48 - "designers/actions.ts"
Cohesion: 0.12
Nodes (16): DESIGNER_DEFAULT_IMAGE_SLUG, DESIGNER_IMAGE_DIRECTORY, SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, CreateDesignerInput (+8 more)

### Community 49 - "reviews/actions.ts"
Cohesion: 0.06
Nodes (55): @tanstack/react-query, createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), userSelect, HelpfulButton() (+47 more)

### Community 50 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 51 - "cart/actions.ts"
Cohesion: 0.27
Nodes (7): authenticate(), GET(), cartInclude, CartWithItems, getUserCart(), AddCartItemInput, AddCartItemSchema

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "constants/index.ts"
Cohesion: 0.16
Nodes (12): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, SHIPPING_FEE (+4 more)

### Community 54 - "admin-orders-table.tsx"
Cohesion: 0.18
Nodes (13): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+5 more)

### Community 55 - "coupons.ts"
Cohesion: 0.18
Nodes (11): deleteCoupon(), deleteCoupons(), validateCouponCode(), AdminCouponsManager(), columns, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, useValidateCoupon(), ApplyCouponInput (+3 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.10
Nodes (23): BOTTLE_ML, DecantSource, PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), AboutPerfume(), AboutPerfumeProps (+15 more)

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
Cohesion: 0.14
Nodes (20): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+12 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "home.tsx"
Cohesion: 0.12
Nodes (21): HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+13 more)

### Community 64 - "decants/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), { createMock, revalidatePathMock, updateMock }, decant (+1 more)

### Community 65 - "coupons/actions.ts"
Cohesion: 0.22
Nodes (10): AdminCouponsPage(), POST(), getAdminList(), validateCoupon(), ApplyCouponSchema, couponFields, CreateCouponSchema, DiscountTypeEnum (+2 more)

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

### Community 71 - "auth/actions.ts"
Cohesion: 0.14
Nodes (19): GET(), GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE (+11 more)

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

### Community 79 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 90 - "discount-code-form.tsx"
Cohesion: 0.17
Nodes (10): CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useCartStore, OrderSummary(), OrderSummaryProps, FormatPriceOptions (+2 more)

### Community 91 - "decant-drafts.ts"
Cohesion: 0.18
Nodes (15): PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING, PRICING_DEFAULT_HYBRID_DECANT_BOTTLES (+7 more)

### Community 92 - "formatDate"
Cohesion: 0.15
Nodes (14): PageProps, RELATIVE_DATE_THRESHOLD_DAYS, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps (+6 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.14
Nodes (13): lato, metadata, RootLayout(), viewport, alt, contentType, size, DEFAULT_CURRENCY (+5 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "import-perfumes.ts"
Cohesion: 0.12
Nodes (23): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), perfume, CreatePerfumeInput (+15 more)

### Community 97 - "formatPrice"
Cohesion: 0.09
Nodes (37): createSupply(), deleteSupplies(), deleteSupply(), registerSupplyMovement(), updateSupply(), AdminFormSelect(), AdminFormSelectProps, AdminSuppliesManager() (+29 more)

### Community 98 - "constants/perfumes.ts"
Cohesion: 0.27
Nodes (8): FRAGRANTICA_IMAGE_BASE_URL, PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS, PERFUME_IMAGE_FILE_DIRECTORY, PERFUME_IMAGE_PUBLIC_DIRECTORY, PERFUME_IMAGE_WEBP_QUALITY, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, SIMILAR_ACCORDS_LIMIT, getFragranticaImageUrl()

### Community 99 - "perfumes/actions.ts"
Cohesion: 0.11
Nodes (18): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, HomePage(), revalidate (+10 more)

### Community 100 - "next"
Cohesion: 0.12
Nodes (8): nextConfig, next, metadata, metadata, metadata, metadata, AuthGuard(), { authState, push }

### Community 101 - "account-components.test.tsx"
Cohesion: 0.32
Nodes (9): AccountMenuItem, logout(), user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps (+1 more)

### Community 102 - "API_ROUTES"
Cohesion: 0.16
Nodes (7): API_ROUTES, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), useTags(), useVibes()

### Community 103 - "useAuth"
Cohesion: 0.16
Nodes (13): authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User, NotificationManager() (+5 more)

### Community 104 - "perfumes/[id]/route.ts"
Cohesion: 0.23
Nodes (10): DELETE(), GET(), PUT(), RouteParams, create(), getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} (+2 more)

### Community 105 - "seasons/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 106 - "blog.tsx"
Cohesion: 0.33
Nodes (6): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, post

### Community 107 - "orders/actions.ts"
Cohesion: 0.26
Nodes (11): authenticate(), GET(), POST(), notifyAdminsOnNewOrder(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders() (+3 more)

### Community 108 - "pricing-calculator/schema.ts"
Cohesion: 0.22
Nodes (9): applyCatalogPrices(), useApplyPricing(), ApplyCatalogPricingInput, calculatorNumber, priceOverride, PricingCalculatorInputDto, PricingCalculatorInputSchema, PricingDecantInputSchema (+1 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "useFavorites"
Cohesion: 0.15
Nodes (14): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike }, FavoriteButton(), FavoriteButtonProps (+6 more)

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.38
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), getMetrics()

### Community 112 - "react"
Cohesion: 0.18
Nodes (9): react, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe, Rating() (+1 more)

### Community 113 - "parsePaginationParams"
Cohesion: 0.10
Nodes (30): GET(), POST(), GET(), POST(), DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+22 more)

### Community 114 - "seed.ts"
Cohesion: 0.10
Nodes (19): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+11 more)

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 117 - "ROUTES"
Cohesion: 0.13
Nodes (13): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE (+5 more)

### Community 118 - "add-to-cart.tsx"
Cohesion: 0.26
Nodes (9): zustand, GuestCartStore, CartProduct, GuestCartItem, AppliedCoupon, AddToCart(), AddToCartProps, { addItem } (+1 more)

### Community 119 - "use-create-order.ts"
Cohesion: 0.20
Nodes (9): createOrder(), useCreateOrder(), CouponCodeSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum (+1 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 121 - "coupons/types.ts"
Cohesion: 0.36
Nodes (6): CouponData, calculateCouponDiscount(), roundCurrency(), baseCoupon, toAppliedCoupon(), getCouponValidationError()

### Community 122 - "server-only"
Cohesion: 0.12
Nodes (17): server-only, web-push, authenticate(), DELETE(), GET(), db, configureWebPush(), ensureConfigured() (+9 more)

### Community 123 - "calculate-pricing.ts"
Cohesion: 0.53
Nodes (9): buildProductResult(), buildScenario(), calculatePricing(), getMarginPercentage(), getRoiPercentage(), getSellableUnits(), getSuggestedPrice(), roundPricingValue() (+1 more)

### Community 124 - "json-ld.tsx"
Cohesion: 0.50
Nodes (3): JsonLd(), JsonLdProps, JsonLdValue

### Community 125 - "pricing-calculator.tsx"
Cohesion: 0.40
Nodes (8): PricingCalculator(), PricingComparison(), PricingComparisonProps, PricingComparison, createDefaultDecantInputs(), createInitialPricingInput(), createPerfumeDecantInputs(), distributeDecantAllocations()

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "pricing-decants-table.tsx"
Cohesion: 0.28
Nodes (7): PRICING_PERCENTAGE_BASE, PricingBottleResultProps, PricingDecantsTable(), PricingDecantsTableProps, PricingDecantInput, PricingDecantResult, PricingProductResult

### Community 128 - "admin-perfumes-table.tsx"
Cohesion: 0.09
Nodes (36): react-hot-toast, NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, createDesigner(), createPerfume(), deletePerfumes(), getPerfumes(), GetPerfumesParams (+28 more)

### Community 129 - "top-bar.tsx"
Cohesion: 0.22
Nodes (7): ShareStatus, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "orders.tsx"
Cohesion: 0.09
Nodes (29): getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+21 more)

### Community 131 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 132 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 133 - "admin-delete-perfume-modal.tsx"
Cohesion: 0.38
Nodes (5): deletePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume

### Community 134 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 136 - "breadcrumbs.tsx"
Cohesion: 0.50
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 138 - "perfumes/types.ts"
Cohesion: 0.23
Nodes (8): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, PerfumeWithAccords, rankAccordMatches()

## Knowledge Gaps
- **605 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+600 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 672 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin-perfumes-table.tsx`, `shared/components/index.ts`, `admin-coupon-form-modal.tsx`, `admin/types.ts`, `Button`, `notes/actions.ts`, `similar-accords.tsx`, `orders.tsx`, `banners/actions.ts`, `perfumes/types.ts`, `procurement/types.ts`, `package.json`, `procurement/actions.ts`, `experience.tsx`, `tags/actions.ts`, `procurement-manager.tsx`, `types/index.ts`, `zod`, `longevities/actions.ts`, `blog/[slug]/page.tsx`, `pricing-calculator/types.ts`, `isPrismaError`, `designers/actions.ts`, `reviews/actions.ts`, `sillages/actions.ts`, `cart/actions.ts`, `admin-orders-table.tsx`, `accords/actions.ts`, `home.tsx`, `auth/actions.ts`, `use-posts.ts`, `formatDate`, `categories-filter.tsx`, `import-perfumes.ts`, `formatPrice`, `constants/perfumes.ts`, `perfumes/actions.ts`, `API_ROUTES`, `seasons/actions.ts`, `blog.tsx`, `orders/actions.ts`, `database.ts`, `useFavorites`, `react`, `seed.ts`, `ROUTES`, `coupons/types.ts`, `server-only`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin-perfumes-table.tsx`, `shared/components/index.ts`, `admin-coupon-form-modal.tsx`, `admin/types.ts`, `Button`, `admin-delete-perfume-modal.tsx`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `api/auth.ts`, `perfumes/types.ts`, `top-bar.tsx`, `breadcrumbs.tsx`, `package.json`, `cart.tsx`, `auth/components/index.ts`, `experience.tsx`, `image-upload.tsx`, `procurement-manager.tsx`, `vitest`, `admin-navbar-components.test.tsx`, `lucide-react`, `cn`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `pricing-calculator/types.ts`, `cart-item.tsx`, `reviews/actions.ts`, `constants/index.ts`, `admin-orders-table.tsx`, `coupons.ts`, `perfume.tsx`, `home.tsx`, `discount-code-form.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `formatPrice`, `perfumes/actions.ts`, `next`, `account-components.test.tsx`, `useAuth`, `blog.tsx`, `useFavorites`, `bottom-nav.tsx`, `table-pagination.tsx`, `ROUTES`, `add-to-cart.tsx`, `perfume/[slug]/opengraph-image.tsx`, `json-ld.tsx`, `pricing-calculator.tsx`, `pricing-decants-table.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin/types.ts`, `shared/components/index.ts`, `admin-coupon-form-modal.tsx`, `Button`, `notes/actions.ts`, `admin-delete-perfume-modal.tsx`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `api/auth.ts`, `perfumes/types.ts`, `procurement/types.ts`, `admin-bulk-delete.ts`, `package.json`, `cart.tsx`, `auth/components/index.ts`, `procurement/actions.ts`, `top-bar.tsx`, `experience.tsx`, `procurement/schema.ts`, `image-upload.tsx`, `types/index.ts`, `admin-navbar-components.test.tsx`, `lucide-react`, `pricing-calculator/actions.ts`, `cn`, `blog/[slug]/page.tsx`, `breadcrumbs.tsx`, `isPrismaError`, `cart-item.tsx`, `designers/actions.ts`, `reviews/actions.ts`, `constants/index.ts`, `coupons.ts`, `perfume.tsx`, `home.tsx`, `decants/[id]/route.ts`, `auth/actions.ts`, `discount-code-form.tsx`, `formatDate`, `categories-filter.tsx`, `import-perfumes.ts`, `formatPrice`, `constants/perfumes.ts`, `perfumes/actions.ts`, `next`, `account-components.test.tsx`, `useAuth`, `perfumes/[id]/route.ts`, `blog.tsx`, `useFavorites`, `react`, `parsePaginationParams`, `bottom-nav.tsx`, `table-pagination.tsx`, `ROUTES`, `add-to-cart.tsx`, `perfume/[slug]/opengraph-image.tsx`, `coupons/types.ts`, `calculate-pricing.ts`, `json-ld.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _605 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `shared/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07180851063829788 - nodes in this community are weakly interconnected._
- **Should `admin-coupon-form-modal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.146218487394958 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.1282051282051282 - nodes in this community are weakly interconnected._