# Graph Report - aura  (2027-01-01)

## Corpus Check
- 728 files · ~2,350,491 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2515 nodes · 7228 edges · 144 communities (130 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01902682`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-sidebar-components.test.tsx
- admin/components/index.ts
- admin-perfumes-table.tsx
- framer-motion
- isPrismaError
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- zod
- ROUTES
- reviews/actions.ts
- map-procurement.ts
- orders.tsx
- package.json
- cart.tsx
- perfumes/actions.ts
- admin/layout.tsx
- dependencies
- experience.tsx
- longevities/actions.ts
- procurement/actions.ts
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- api/procurement.ts
- vitest
- posts/[id]/route.ts
- feelings/actions.ts
- admin-coupon-form-modal.tsx
- procurement/schema.ts
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- admin-auth.ts
- cn
- perfume/[slug]/page.tsx
- Aura
- getDesignerImagePath
- blog/[slug]/page.tsx
- cart-button.tsx
- authenticateAdmin
- Estrategia SEO de Aura
- admin-orders-table.tsx
- admin-bulk-delete.ts
- calculateCouponDiscount
- sillages/actions.ts
- account-components.test.tsx
- favorites/route.ts
- constants/index.ts
- coupons/schema.ts
- coupons/actions.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- decants/[id]/route.ts
- use-create-order.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- explorer.tsx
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
- checkout-summary.test.tsx
- pricing-calculator.tsx
- formatDate
- app/layout.tsx
- categories-filter.tsx
- perfumes/schema.ts
- lucide-react
- admin-navbar-components.test.tsx
- note-perfumes.tsx
- auth-guard.tsx
- next
- vibes/schema.ts
- useAuth
- import-perfumes.ts
- seasons/actions.ts
- home.tsx
- app/opengraph-image.tsx
- reviews/[id]/route.ts
- database.ts
- useFavorites
- perfumes/page.tsx
- find-your-vibe.test.tsx
- parsePaginationParams
- seed.ts
- bottom-nav.tsx
- normalizeNoteName
- web-push.ts
- discount-code-form.tsx
- auth-cookie.ts
- perfume/[slug]/opengraph-image.tsx
- perfume-detail-sections.test.tsx
- @prisma/client
- unsubscribe/route.ts
- generate-icons.mjs
- format-price.ts
- perfumes/[id]/vote/route.ts
- designers/[id]/route.ts
- admin/types.ts
- top-bar.tsx
- order-card.tsx
- reviews/route.ts
- use-banners.ts
- use-vibes.ts
- orders/[id]/route.ts
- eslint.config.mjs
- admin.ts
- orders/actions.ts
- react
- use-orders.ts
- dropdown.tsx
- blog/page.tsx
- use-tags.ts
- breadcrumbs.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 204 edges
2. `vitest` - 138 edges
3. `@testing-library/react` - 100 edges
4. `@prisma/client` - 95 edges
5. `lucide-react` - 83 edges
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

## Communities (144 total, 11 thin omitted)

### Community 0 - "admin-sidebar-components.test.tsx"
Cohesion: 0.19
Nodes (17): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+9 more)

### Community 1 - "admin/components/index.ts"
Cohesion: 0.09
Nodes (26): deleteDesigner(), deleteDesigners(), updateDesigner(), AdminAccordsManager(), columns, decant, designer, perfume (+18 more)

### Community 2 - "admin-perfumes-table.tsx"
Cohesion: 0.11
Nodes (21): react-hot-toast, ADMIN_ALL_FILTER_VALUE, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_PAGE_SIZE_OPTIONS, AdminPerfumesTable(), createColumns(), features, GenderFilter (+13 more)

### Community 3 - "framer-motion"
Cohesion: 0.24
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 4 - "isPrismaError"
Cohesion: 0.17
Nodes (18): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+10 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (22): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+14 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.11
Nodes (31): metadata, CartItemData, Checkout(), CheckoutOrderSummaryProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps (+23 more)

### Community 9 - "zod"
Cohesion: 0.18
Nodes (14): zod, GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne() (+6 more)

### Community 10 - "ROUTES"
Cohesion: 0.19
Nodes (15): ROUTES, completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent() (+7 more)

### Community 11 - "reviews/actions.ts"
Cohesion: 0.06
Nodes (54): @tanstack/react-query, getAccords(), createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), useAccords() (+46 more)

### Community 12 - "map-procurement.ts"
Cohesion: 0.43
Nodes (5): PurchaseOrderWithRelations, baseItem, ItemWithRelations, toPurchaseItemData(), toPurchaseOrderData()

### Community 13 - "orders.tsx"
Cohesion: 0.16
Nodes (11): metadata, OrderCardSkeleton(), OrderCardSkeletonProps, OrdersPage(), StatusKey, TAB_LABELS, OrdersTab, OrdersTabs() (+3 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (29): name, private, version, @boxicons/react, date-fns, dotenv, eslint, eslint-config-next (+21 more)

### Community 15 - "cart.tsx"
Cohesion: 0.12
Nodes (21): CartAuraPlusCard(), Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItem(), CartItemProps (+13 more)

### Community 16 - "perfumes/actions.ts"
Cohesion: 0.08
Nodes (30): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+22 more)

### Community 17 - "admin/layout.tsx"
Cohesion: 0.13
Nodes (12): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS, initialize(), AdminGuard(), { authState, replace }, AuthInitializer() (+4 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.10
Nodes (25): getPerfumes(), GetPerfumesParams, ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS (+17 more)

### Community 20 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 21 - "procurement/actions.ts"
Cohesion: 0.11
Nodes (34): AdminProcurementPage(), POST(), RouteParams, POST(), RouteParams, DELETE(), GET(), PUT() (+26 more)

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
Cohesion: 0.12
Nodes (25): createPurchaseOrder(), receivePurchaseOrder(), updatePurchaseOrder(), ItemDraft, ProcurementFormModal(), ProcurementFormModalProps, ProcurementItemImage(), ProcurementItemImageProps (+17 more)

### Community 26 - "api/procurement.ts"
Cohesion: 0.08
Nodes (45): API_ROUTES, deleteAccord(), deleteAccords(), getAuthHeaders(), createResource(), deleteResource(), deleteResources(), requestDelete() (+37 more)

### Community 27 - "vitest"
Cohesion: 0.07
Nodes (24): @testing-library/react, @testing-library/user-event, vitest, options, { pathname, push }, submenu, item, { replace, createOrder, cartState, orderState } (+16 more)

### Community 28 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 29 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 30 - "admin-coupon-form-modal.tsx"
Cohesion: 0.11
Nodes (28): createAccord(), updateAccord(), createCoupon(), deleteCoupon(), deleteCoupons(), updateCoupon(), createNote(), updateNote() (+20 more)

### Community 31 - "procurement/schema.ts"
Cohesion: 0.09
Nodes (21): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX, CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum (+13 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.14
Nodes (22): ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts() (+14 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "admin-auth.ts"
Cohesion: 0.16
Nodes (9): GET(), POST(), { authenticateAdminMock, applyCatalogPricingMock }, getAdminById(), getGoogleAuthUrl(), UserWithoutPassword, applyCatalogPricing(), CatalogPricingError (+1 more)

### Community 39 - "cn"
Cohesion: 0.08
Nodes (26): class-variance-authority, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminNoteStageSelect(), PaymentNotice(), PaymentNoticeProps, SizeOptionProps, Avatar() (+18 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "getDesignerImagePath"
Cohesion: 0.31
Nodes (5): DESIGNER_DEFAULT_IMAGE_SLUG, DESIGNER_IMAGE_DIRECTORY, getDesignerImagePath(), DesignerMarquee(), DesignerMarqueeProps

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 44 - "cart-button.tsx"
Cohesion: 0.13
Nodes (13): getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants (+5 more)

### Community 45 - "authenticateAdmin"
Cohesion: 0.09
Nodes (39): AdminSuppliesPage(), GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE() (+31 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-orders-table.tsx"
Cohesion: 0.19
Nodes (12): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding() (+4 more)

### Community 48 - "admin-bulk-delete.ts"
Cohesion: 0.16
Nodes (16): DELETE(), GET(), POST(), DELETE(), GET(), POST(), handleAdminBulkDelete(), RemoveMany (+8 more)

### Community 49 - "calculateCouponDiscount"
Cohesion: 0.28
Nodes (8): CreateCouponSchema, CouponData, calculateCouponDiscount(), roundCurrency(), baseCoupon, toAppliedCoupon(), getCouponValidationError(), formatUsd()

### Community 50 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 51 - "account-components.test.tsx"
Cohesion: 0.25
Nodes (11): AccountMenuItem, SOCIAL_LINKS, logout(), user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection() (+3 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "constants/index.ts"
Cohesion: 0.16
Nodes (11): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE (+3 more)

### Community 54 - "coupons/schema.ts"
Cohesion: 0.18
Nodes (9): validateCouponCode(), useValidateCoupon(), ApplyCouponInput, ApplyCouponSchema, couponFields, CreateCouponInput, DiscountTypeEnum, UpdateCouponInput (+1 more)

### Community 55 - "coupons/actions.ts"
Cohesion: 0.18
Nodes (18): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+10 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.17
Nodes (15): BOTTLE_ML, DecantSource, PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume(), PerfumeProps (+7 more)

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
Cohesion: 0.20
Nodes (15): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+7 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.14
Nodes (19): HomePageData, HomeProps, NewPerfumesProps, BestSellers(), BestSellersProps, GenderCards(), GENDERS, PerfumeBadge() (+11 more)

### Community 64 - "decants/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), { createMock, revalidatePathMock, updateMock }, decant (+1 more)

### Community 65 - "use-create-order.ts"
Cohesion: 0.20
Nodes (9): createOrder(), useCreateOrder(), CouponCodeSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum (+1 more)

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

### Community 71 - "explorer.tsx"
Cohesion: 0.27
Nodes (5): ExplorerPage(), PageProps, Explorer(), ExplorerProps, { push, toggleLike }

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

### Community 90 - "checkout-summary.test.tsx"
Cohesion: 0.15
Nodes (11): CheckoutOrderSummary(), item, { push }, OrderItemSummary(), OrderItemSummaryProps, OrderSuccessModal(), OrderSuccessModalProps, OrderSummary() (+3 more)

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.06
Nodes (67): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+59 more)

### Community 92 - "formatDate"
Cohesion: 0.17
Nodes (14): columns, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+6 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "perfumes/schema.ts"
Cohesion: 0.14
Nodes (13): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumeSchema (+5 more)

### Community 97 - "lucide-react"
Cohesion: 0.10
Nodes (35): lucide-react, createSupply(), updateSupply(), AdminFormSelect(), AdminFormSelectProps, AdminResourceDeleteModal(), AdminSuppliesManagerProps, AdminSupplyFormModal() (+27 more)

### Community 98 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 99 - "note-perfumes.tsx"
Cohesion: 0.21
Nodes (8): NotePerfumes(), NotePerfumesProps, assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote

### Community 100 - "auth-guard.tsx"
Cohesion: 0.27
Nodes (4): metadata, metadata, AuthGuard(), { authState, push }

### Community 101 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 102 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 103 - "useAuth"
Cohesion: 0.17
Nodes (13): authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User, NotificationManager() (+5 more)

### Community 104 - "import-perfumes.ts"
Cohesion: 0.19
Nodes (13): @prisma/adapter-pg, findOrCreateAccord(), findOrCreateDesigner(), importPerfume(), ImportResult, main(), NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS (+5 more)

### Community 105 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 106 - "home.tsx"
Cohesion: 0.19
Nodes (11): HomePage(), revalidate, getHomePageData(), AuraPlus(), ITEMS, Blog(), Designers, Home() (+3 more)

### Community 107 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 108 - "reviews/[id]/route.ts"
Cohesion: 0.35
Nodes (10): authenticate(), DELETE(), PUT(), RouteParams, create(), remove(), syncPerfumeRating(), syncReviewVoteCounts() (+2 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "useFavorites"
Cohesion: 0.32
Nodes (7): addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, useFavorites()

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.22
Nodes (12): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminDecantRows(), toAdminOrderRows(), toAdminPerfumeRows(), getAdminList() (+4 more)

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.10
Nodes (30): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+22 more)

### Community 114 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.17
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "normalizeNoteName"
Cohesion: 0.48
Nodes (4): main(), findOrCreateNote(), getNoteImagePath(), normalizeNoteName()

### Community 117 - "web-push.ts"
Cohesion: 0.32
Nodes (6): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), notifyAdminsOnNewOrder()

### Community 118 - "discount-code-form.tsx"
Cohesion: 0.17
Nodes (15): zustand, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore, useCartStore, CartData, CartProduct (+7 more)

### Community 119 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 121 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

### Community 122 - "@prisma/client"
Cohesion: 0.09
Nodes (30): @prisma/client, server-only, AdminDesignersPage(), POST(), GET(), db, AdminResourceDeleteModalProps, AdminResourceManagerProps (+22 more)

### Community 123 - "unsubscribe/route.ts"
Cohesion: 0.36
Nodes (6): authenticate(), DELETE(), unsubscribeUser(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 125 - "format-price.ts"
Cohesion: 0.27
Nodes (5): DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_URL, FormatPriceOptions, PriceValue

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 128 - "admin/types.ts"
Cohesion: 0.11
Nodes (28): createDesigner(), createPerfume(), deletePerfume(), updatePerfume(), catalogPurchaseItem(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock } (+20 more)

### Community 129 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "order-card.tsx"
Cohesion: 0.15
Nodes (18): OrderCard(), OrderCardProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps, STATUS_CLASSES (+10 more)

### Community 131 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 134 - "orders/[id]/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), GET(), getOrderById()

### Community 136 - "admin.ts"
Cohesion: 0.25
Nodes (7): ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_NOTIFICATIONS, ADMIN_ORDER_STATUSES, SUPPLY_HISTORY_LIMIT

### Community 137 - "orders/actions.ts"
Cohesion: 0.31
Nodes (9): authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders(), InvalidCouponError (+1 more)

### Community 138 - "react"
Cohesion: 0.17
Nodes (7): react, Favorites(), CollapsibleSection(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }

### Community 140 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 141 - "blog/page.tsx"
Cohesion: 0.50
Nodes (3): BlogPage(), PageProps, getAll()

### Community 143 - "breadcrumbs.tsx"
Cohesion: 0.50
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

## Knowledge Gaps
- **603 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+598 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 669 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin/types.ts`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `framer-motion`, `use-banners.ts`, `use-vibes.ts`, `similar-accords.tsx`, `isPrismaError`, `admin.ts`, `zod`, `orders/actions.ts`, `order-card.tsx`, `reviews/actions.ts`, `orders.tsx`, `package.json`, `use-tags.ts`, `perfumes/actions.ts`, `experience.tsx`, `longevities/actions.ts`, `procurement/actions.ts`, `tags/actions.ts`, `procurement-manager.tsx`, `api/procurement.ts`, `feelings/actions.ts`, `admin-coupon-form-modal.tsx`, `admin-auth.ts`, `getDesignerImagePath`, `blog/[slug]/page.tsx`, `authenticateAdmin`, `admin-orders-table.tsx`, `calculateCouponDiscount`, `sillages/actions.ts`, `accords/actions.ts`, `PerfumeCard`, `use-posts.ts`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `perfumes/schema.ts`, `lucide-react`, `note-perfumes.tsx`, `import-perfumes.ts`, `seasons/actions.ts`, `home.tsx`, `database.ts`, `find-your-vibe.test.tsx`, `seed.ts`, `discount-code-form.tsx`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin/types.ts`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `admin-sidebar-components.test.tsx`, `framer-motion`, `order-card.tsx`, `similar-accords.tsx`, `ui/index.ts`, `checkout.tsx`, `top-bar.tsx`, `ROUTES`, `reviews/actions.ts`, `dropdown.tsx`, `blog/page.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `admin/layout.tsx`, `orders.tsx`, `experience.tsx`, `breadcrumbs.tsx`, `image-upload.tsx`, `procurement-manager.tsx`, `vitest`, `admin-coupon-form-modal.tsx`, `admin-dashboard.tsx`, `cn`, `perfume/[slug]/page.tsx`, `getDesignerImagePath`, `blog/[slug]/page.tsx`, `cart-button.tsx`, `admin-orders-table.tsx`, `account-components.test.tsx`, `constants/index.ts`, `perfume.tsx`, `PerfumeCard`, `explorer.tsx`, `checkout-summary.test.tsx`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `lucide-react`, `admin-navbar-components.test.tsx`, `note-perfumes.tsx`, `auth-guard.tsx`, `useAuth`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `bottom-nav.tsx`, `discount-code-form.tsx`, `perfume/[slug]/opengraph-image.tsx`, `perfume-detail-sections.test.tsx`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin/types.ts`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `admin-sidebar-components.test.tsx`, `framer-motion`, `isPrismaError`, `similar-accords.tsx`, `order-card.tsx`, `checkout.tsx`, `ui/index.ts`, `ROUTES`, `react`, `map-procurement.ts`, `orders.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `admin/layout.tsx`, `reviews/actions.ts`, `experience.tsx`, `breadcrumbs.tsx`, `procurement/actions.ts`, `image-upload.tsx`, `procurement-manager.tsx`, `api/procurement.ts`, `admin-coupon-form-modal.tsx`, `procurement/schema.ts`, `admin-dashboard.tsx`, `admin-auth.ts`, `cn`, `perfume/[slug]/page.tsx`, `getDesignerImagePath`, `blog/[slug]/page.tsx`, `cart-button.tsx`, `authenticateAdmin`, `admin-orders-table.tsx`, `admin-bulk-delete.ts`, `calculateCouponDiscount`, `account-components.test.tsx`, `top-bar.tsx`, `perfume.tsx`, `PerfumeCard`, `decants/[id]/route.ts`, `dropdown.tsx`, `explorer.tsx`, `checkout-summary.test.tsx`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `perfumes/schema.ts`, `lucide-react`, `admin-navbar-components.test.tsx`, `note-perfumes.tsx`, `auth-guard.tsx`, `useAuth`, `import-perfumes.ts`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `bottom-nav.tsx`, `normalizeNoteName`, `discount-code-form.tsx`, `auth-cookie.ts`, `perfume/[slug]/opengraph-image.tsx`, `perfume-detail-sections.test.tsx`, `format-price.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _603 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09230769230769231 - nodes in this community are weakly interconnected._
- **Should `admin-perfumes-table.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._
- **Should `ui/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10121951219512196 - nodes in this community are weakly interconnected._