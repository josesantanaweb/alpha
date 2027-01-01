# Graph Report - aura  (2027-01-01)

## Corpus Check
- 734 files · ~3,171,640 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2535 nodes · 7287 edges · 155 communities (138 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `467434bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-sidebar-components.test.tsx
- admin-resource-manager.tsx
- shared/components/index.ts
- framer-motion
- notes/[id]/route.ts
- filter-sheet.tsx
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/[id]/route.ts
- api/auth.ts
- reviews/[id]/route.ts
- procurement/page.tsx
- admin-bulk-delete.ts
- package.json
- cart.tsx
- auth/components/index.ts
- procurement/actions.ts
- dependencies
- experience.tsx
- posts/[id]/route.ts
- procurement/schema.ts
- tags/[id]/route.ts
- uploads/actions.ts
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- notes.ts
- vitest
- admin-navbar-components.test.tsx
- feelings/[id]/route.ts
- authenticateAdmin
- decants.ts
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- apply/route.ts
- react
- perfume/[slug]/page.tsx
- Aura
- longevities/[id]/route.ts
- blog/[slug]/page.tsx
- payment-components.test.tsx
- supplies/actions.ts
- Estrategia SEO de Aura
- cart-item.tsx
- getSupplyImagePath
- rating-summary.tsx
- sillages/[id]/route.ts
- zod
- favorites/route.ts
- constants/index.ts
- admin-orders-table.tsx
- coupons.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/[id]/route.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- decants/[id]/route.ts
- coupons/actions.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- auth-cookie.ts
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
- pricing-calculator.tsx
- formatDate
- constants/seo.ts
- categories-filter.tsx
- notes/actions.ts
- admin/types.ts
- constants/perfumes.ts
- perfume-box.tsx
- next
- account-components.test.tsx
- @tanstack/react-query
- useAuth
- perfumes/actions.ts
- seasons/[id]/route.ts
- home.tsx
- orders/route.ts
- cart-button.tsx
- database.ts
- useFavorites
- perfumes/page.tsx
- find-your-vibe.test.tsx
- parsePaginationParams
- rating-components.test.tsx
- bottom-nav.tsx
- supplies/page.tsx
- checkout-summary.test.tsx
- cart-checkout-panel.tsx
- coupons/schema.ts
- perfume/[slug]/opengraph-image.tsx
- orders/actions.ts
- @prisma/client
- accords.ts
- app/layout.tsx
- reviews/actions.ts
- perfumes/[id]/vote/route.ts
- review-card.tsx
- admin-perfumes-table.tsx
- top-bar.tsx
- orders.tsx
- isPrismaError
- reviews/route.ts
- api/supplies.ts
- api/designers.ts
- eslint.config.mjs
- breadcrumbs.tsx
- api/procurement.ts
- note-perfumes.tsx
- review-components.test.tsx
- unsubscribe/route.ts
- checkout.test.tsx
- web-push.ts
- config.ts
- crud.ts
- use-tags.ts
- use-vibes.ts
- admin-perfume-form-modal.test.tsx
- admin-perfumes-table.test.tsx
- vibes/schema.ts
- size-selector.test.tsx
- accords/page.tsx
- google/route.ts
- favoritos/route.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 206 edges
2. `vitest` - 139 edges
3. `@testing-library/react` - 100 edges
4. `@prisma/client` - 95 edges
5. `lucide-react` - 84 edges
6. `authenticateAdmin()` - 81 edges
7. `@testing-library/user-event` - 75 edges
8. `isPrismaError()` - 71 edges
9. `cn()` - 70 edges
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

## Communities (155 total, 13 thin omitted)

### Community 0 - "admin-sidebar-components.test.tsx"
Cohesion: 0.18
Nodes (18): clsx, logout(), AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps (+10 more)

### Community 1 - "admin-resource-manager.tsx"
Cohesion: 0.08
Nodes (26): updateDesigner(), AdminAccordsManager(), columns, decant, designer, perfume, {
  refreshMock,
  toastSuccessMock,
  toastErrorMock,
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
}, AdminDecantsManager() (+18 more)

### Community 2 - "shared/components/index.ts"
Cohesion: 0.15
Nodes (26): createAccord(), createCoupon(), createDecant(), createDesigner(), createNote(), AdminAccordFormModal(), success, AdminCouponFormModal() (+18 more)

### Community 3 - "framer-motion"
Cohesion: 0.24
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 4 - "notes/[id]/route.ts"
Cohesion: 0.38
Nodes (6): DELETE(), GET(), PUT(), RouteParams, getOne(), remove()

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.14
Nodes (18): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+10 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.17
Nodes (20): jose, AdminLayout(), POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate() (+12 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.21
Nodes (16): ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, SHIPPING_CARRIERS, ShippingAddressForm(), ShippingAddressFormProps, CheckoutFormData (+8 more)

### Community 9 - "banners/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 10 - "api/auth.ts"
Cohesion: 0.17
Nodes (16): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), Register() (+8 more)

### Community 11 - "reviews/[id]/route.ts"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, create() (+5 more)

### Community 12 - "procurement/page.tsx"
Cohesion: 0.16
Nodes (13): AdminProcurementPage(), ADMIN_NOTE_OPTIONS_LIMIT, getAdminList(), PurchaseOrderWithRelations, PurchaseStatus, PurchaseTotals, baseItem, ItemWithRelations (+5 more)

### Community 13 - "admin-bulk-delete.ts"
Cohesion: 0.18
Nodes (15): DELETE(), GET(), POST(), DELETE(), GET(), POST(), handleAdminBulkDelete(), RemoveMany (+7 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (27): name, private, version, @boxicons/react, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports (+19 more)

### Community 15 - "cart.tsx"
Cohesion: 0.23
Nodes (11): Cart(), CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, item, { push, increase, decrease, remove, cartState }, AppLayout() (+3 more)

### Community 16 - "auth/components/index.ts"
Cohesion: 0.16
Nodes (8): metadata, initialize(), AuthGuard(), { authState, push }, AuthInitializer(), GuestGuard(), { authState, push }, Login()

### Community 17 - "procurement/actions.ts"
Cohesion: 0.19
Nodes (22): DELETE(), GET(), PUT(), RouteParams, unauthorized(), createPerfumeRecord(), actionError(), catalogItem() (+14 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 21 - "procurement/schema.ts"
Cohesion: 0.09
Nodes (21): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX, CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum (+13 more)

### Community 22 - "tags/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 23 - "uploads/actions.ts"
Cohesion: 0.22
Nodes (9): cloudinary, POST(), { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles(), ALLOWED_MIME_TYPES, MAX_FILE_SIZE (+1 more)

### Community 24 - "Plan de Compras y Abastecimiento"
Cohesion: 0.13
Nodes (14): API, Decisión de arquitectura, Estado, Fase 3 pendiente, Flujo de estados, Incorporación al catálogo, Interfaz administrativa, Modelo de datos (+6 more)

### Community 25 - "procurement-manager.tsx"
Cohesion: 0.18
Nodes (17): getPerfumeImagePath(), ItemDraft, ProcurementFormModal(), ProcurementFormModalProps, ProcurementItemImage(), ProcurementItemImageProps, ProcurementManagerProps, ProcurementView (+9 more)

### Community 26 - "notes.ts"
Cohesion: 0.19
Nodes (11): deleteResource(), requestDelete(), deleteDecant(), deleteDesigner(), deleteNote(), deleteSupply(), CreateNoteInput, CreateNoteSchema (+3 more)

### Community 27 - "vitest"
Cohesion: 0.06
Nodes (26): @testing-library/react, @testing-library/user-event, vitest, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, { deletePerfumeMock }, perfume, options (+18 more)

### Community 28 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (10): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, Avatar(), AvatarProps (+2 more)

### Community 29 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "authenticateAdmin"
Cohesion: 0.14
Nodes (20): POST(), POST(), RouteParams, POST(), RouteParams, POST(), RouteParams, DELETE() (+12 more)

### Community 31 - "decants.ts"
Cohesion: 0.21
Nodes (10): updateAccord(), updateResource(), updateDecant(), updateNote(), updatePurchaseOrder(), CreateDecantInput, CreateDecantSchema, UpdateDecantInput (+2 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.08
Nodes (39): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTIFICATIONS (+31 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "apply/route.ts"
Cohesion: 0.24
Nodes (5): POST(), { authenticateAdminMock, applyCatalogPricingMock }, applyCatalogPricing(), CatalogPricingError, { dbMock, revalidatePathMock, tx }

### Community 39 - "react"
Cohesion: 0.07
Nodes (39): class-variance-authority, date-fns, lucide-react, react, react-day-picker, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminRowActionsProps (+31 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), getPerfume, PageProps, PerfumePage(), META_DESCRIPTION_MAX_LENGTH, getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription() (+3 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "longevities/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 44 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 45 - "supplies/actions.ts"
Cohesion: 0.17
Nodes (18): create(), movementInclude, registerMovement(), remove(), removeMany(), revalidateSupplies(), SupplyActionError, {
  countMovementsMock,
  createMovementMock,
  createSupplyMock,
  deleteManyMovementsMock,
  deleteManySuppliesMock,
  deleteSupplyMock,
  findManySupplyMock,
  findUniqueSupplyMock,
  groupByMock,
  revalidatePathMock,
  transactionMock,
  updateSupplyMock,
} (+10 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 48 - "getSupplyImagePath"
Cohesion: 0.17
Nodes (9): DESIGNER_DEFAULT_IMAGE_SLUG, DESIGNER_IMAGE_DIRECTORY, SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, createSlug() (+1 more)

### Community 49 - "rating-summary.tsx"
Cohesion: 0.17
Nodes (18): createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingSummary(), RatingSummaryProps, ReviewForm() (+10 more)

### Community 50 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 51 - "zod"
Cohesion: 0.05
Nodes (33): zod, CreateBannerInput, CreateBannerSchema, UpdateBannerInput, UpdateBannerSchema, CreatePostInput, CreatePostSchema, CreatePostSchemaBase (+25 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "constants/index.ts"
Cohesion: 0.16
Nodes (10): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, ROUTES, AdminBrand(), AdminBrandProps (+2 more)

### Community 54 - "admin-orders-table.tsx"
Cohesion: 0.15
Nodes (12): @tanstack/react-table, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding(), helper, TablePagination(), TablePaginationProps (+4 more)

### Community 55 - "coupons.ts"
Cohesion: 0.24
Nodes (9): deleteAccords(), deleteCoupon(), deleteCoupons(), updateCoupon(), deleteResources(), deleteDecants(), deleteNotes(), deleteSupplies() (+1 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.11
Nodes (19): BOTTLE_ML, CartWithItems, DecantSource, PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), AboutPerfume() (+11 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "accords/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.14
Nodes (16): ExplorerPage(), PageProps, Explorer(), ExplorerProps, HomePageData, BestSellers(), BestSellersProps, GenderCards() (+8 more)

### Community 64 - "decants/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), { createMock, revalidatePathMock, updateMock }, decant (+1 more)

### Community 65 - "coupons/actions.ts"
Cohesion: 0.18
Nodes (18): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+10 more)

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

### Community 71 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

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
Cohesion: 0.12
Nodes (18): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore, useCartStore, CartData, CartProduct (+10 more)

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.05
Nodes (70): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+62 more)

### Community 92 - "formatDate"
Cohesion: 0.12
Nodes (19): GET(), BlogPage(), PageProps, columns, AdminSupplyHistoryModal(), getAll(), post, { push } (+11 more)

### Community 93 - "constants/seo.ts"
Cohesion: 0.22
Nodes (7): alt, contentType, size, DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_NAME, SITE_URL

### Community 95 - "categories-filter.tsx"
Cohesion: 0.27
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "notes/actions.ts"
Cohesion: 0.09
Nodes (33): @prisma/adapter-pg, findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), DELETE() (+25 more)

### Community 97 - "admin/types.ts"
Cohesion: 0.09
Nodes (31): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, createSupply(), updateSupply(), AdminPerfumeDetailModal(), AdminPerfumeDetailModalProps, createColumns(), AdminSuppliesManager() (+23 more)

### Community 98 - "constants/perfumes.ts"
Cohesion: 0.17
Nodes (12): sharp, __dirname, jobs, OUT, FRAGRANTICA_IMAGE_BASE_URL, PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS, PERFUME_IMAGE_FILE_DIRECTORY, PERFUME_IMAGE_PUBLIC_DIRECTORY (+4 more)

### Community 99 - "perfume-box.tsx"
Cohesion: 0.20
Nodes (10): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, LikeButton() (+2 more)

### Community 100 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next, metadata

### Community 101 - "account-components.test.tsx"
Cohesion: 0.26
Nodes (10): AccountMenuItem, SOCIAL_LINKS, user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps (+2 more)

### Community 102 - "@tanstack/react-query"
Cohesion: 0.17
Nodes (7): @tanstack/react-query, getActiveBanners(), useBanners(), response, QueryProvider(), QueryProviderProps, reviewFixture

### Community 103 - "useAuth"
Cohesion: 0.16
Nodes (14): zustand, authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User (+6 more)

### Community 104 - "perfumes/actions.ts"
Cohesion: 0.09
Nodes (27): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+19 more)

### Community 105 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "home.tsx"
Cohesion: 0.20
Nodes (11): HomePage(), revalidate, getHomePageData(), AuraPlus(), Blog(), Designers, Home(), HomeProps (+3 more)

### Community 107 - "orders/route.ts"
Cohesion: 0.70
Nodes (4): authenticate(), GET(), POST(), getOrders()

### Community 108 - "cart-button.tsx"
Cohesion: 0.17
Nodes (11): getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, useCart() (+3 more)

### Community 109 - "database.ts"
Cohesion: 0.06
Nodes (58): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+50 more)

### Community 110 - "useFavorites"
Cohesion: 0.27
Nodes (8): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, Favorites(), useFavorites()

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.16
Nodes (15): AdminDecantsPage(), AdminNotesPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminDecantRows(), toAdminNoteRows(), toAdminOrderRows() (+7 more)

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.11
Nodes (27): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+19 more)

### Community 114 - "rating-components.test.tsx"
Cohesion: 0.20
Nodes (8): RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), ReviewCardSkeleton(), StarRating()

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.17
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "supplies/page.tsx"
Cohesion: 0.26
Nodes (10): AdminSuppliesPage(), GET(), POST(), RouteParams, toAdminOrderOptions(), toAdminSupplyMovementRows(), toAdminSupplyRows(), getAdminList() (+2 more)

### Community 117 - "checkout-summary.test.tsx"
Cohesion: 0.24
Nodes (9): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, OrderSuccessModal() (+1 more)

### Community 118 - "cart-checkout-panel.tsx"
Cohesion: 0.23
Nodes (7): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, CartProgress(), CartProgressProps, OrderSummary(), OrderSummaryProps

### Community 119 - "coupons/schema.ts"
Cohesion: 0.11
Nodes (16): createOrder(), useCreateOrder(), ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, CreateCouponSchema, DiscountTypeEnum (+8 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 121 - "orders/actions.ts"
Cohesion: 0.19
Nodes (14): columns, CouponData, DiscountType, calculateCouponDiscount(), roundCurrency(), baseCoupon, toAppliedCoupon(), getCouponValidationError() (+6 more)

### Community 122 - "@prisma/client"
Cohesion: 0.16
Nodes (20): @prisma/client, server-only, GET(), GET(), db, AdminResourceDeleteModalProps, AdminResourceManagerProps, UserWithoutPassword (+12 more)

### Community 123 - "accords.ts"
Cohesion: 0.25
Nodes (7): deleteAccord(), getAccords(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema

### Community 124 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 125 - "reviews/actions.ts"
Cohesion: 0.31
Nodes (8): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "review-card.tsx"
Cohesion: 0.33
Nodes (7): HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, ReviewListProps, useVoteReview(), ReviewWithVote

### Community 128 - "admin-perfumes-table.tsx"
Cohesion: 0.10
Nodes (29): react-hot-toast, updatePerfume(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, AdminNoteStageSelect() (+21 more)

### Community 129 - "top-bar.tsx"
Cohesion: 0.21
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "orders.tsx"
Cohesion: 0.08
Nodes (29): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+21 more)

### Community 131 - "isPrismaError"
Cohesion: 0.19
Nodes (17): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+9 more)

### Community 132 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 133 - "api/supplies.ts"
Cohesion: 0.20
Nodes (11): API_ROUTES, getAuthHeaders(), createPerfume(), deletePerfume(), deletePerfumes(), getPerfumes(), GetPerfumesParams, registerSupplyMovement() (+3 more)

### Community 134 - "api/designers.ts"
Cohesion: 0.28
Nodes (7): deleteDesigners(), CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema

### Community 136 - "breadcrumbs.tsx"
Cohesion: 0.40
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 137 - "api/procurement.ts"
Cohesion: 0.36
Nodes (8): catalogPurchaseItem(), createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder(), updatePurchaseOrderStatus(), ProcurementManager()

### Community 138 - "note-perfumes.tsx"
Cohesion: 0.14
Nodes (13): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps, assignment, note (+5 more)

### Community 139 - "review-components.test.tsx"
Cohesion: 0.33
Nodes (7): { remove, vote, create, update }, ReviewList(), ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, ReviewSort

### Community 140 - "unsubscribe/route.ts"
Cohesion: 0.36
Nodes (6): authenticate(), DELETE(), unsubscribeUser(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema

### Community 141 - "checkout.test.tsx"
Cohesion: 0.25
Nodes (5): metadata, Checkout(), item, { replace, createOrder, cartState, orderState }, user

### Community 142 - "web-push.ts"
Cohesion: 0.38
Nodes (5): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification()

### Community 143 - "config.ts"
Cohesion: 0.29
Nodes (6): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 144 - "crud.ts"
Cohesion: 0.50
Nodes (3): createResource(), requestResource(), fetchMock

### Community 147 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers, notes, perfume

### Community 148 - "admin-perfumes-table.test.tsx"
Cohesion: 0.40
Nodes (3): {
  deletePerfumesMock,
  refreshMock,
  toastSuccessMock,
  toastErrorMock,
  updatePerfumeMock,
}, designers, perfume

### Community 149 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

## Knowledge Gaps
- **605 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+600 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 672 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin-perfumes-table.tsx`, `admin-resource-manager.tsx`, `shared/components/index.ts`, `isPrismaError`, `framer-motion`, `api/supplies.ts`, `api/designers.ts`, `similar-accords.tsx`, `orders.tsx`, `note-perfumes.tsx`, `package.json`, `use-tags.ts`, `use-vibes.ts`, `experience.tsx`, `procurement/actions.ts`, `procurement-manager.tsx`, `notes.ts`, `vitest`, `decants.ts`, `admin-dashboard.tsx`, `blog/[slug]/page.tsx`, `supplies/actions.ts`, `rating-summary.tsx`, `admin-orders-table.tsx`, `PerfumeCard`, `use-posts.ts`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `notes/actions.ts`, `admin/types.ts`, `constants/perfumes.ts`, `@tanstack/react-query`, `perfumes/actions.ts`, `home.tsx`, `database.ts`, `perfumes/page.tsx`, `find-your-vibe.test.tsx`, `supplies/page.tsx`, `orders/actions.ts`, `accords.ts`, `reviews/actions.ts`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin-perfumes-table.tsx`, `admin-resource-manager.tsx`, `shared/components/index.ts`, `admin-sidebar-components.test.tsx`, `framer-motion`, `orders.tsx`, `similar-accords.tsx`, `filter-sheet.tsx`, `checkout.tsx`, `top-bar.tsx`, `note-perfumes.tsx`, `api/auth.ts`, `review-components.test.tsx`, `checkout.test.tsx`, `package.json`, `cart.tsx`, `auth/components/index.ts`, `breadcrumbs.tsx`, `experience.tsx`, `procurement-manager.tsx`, `use-debounce.ts`, `vitest`, `admin-navbar-components.test.tsx`, `admin-dashboard.tsx`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `payment-components.test.tsx`, `cart-item.tsx`, `rating-summary.tsx`, `constants/index.ts`, `admin-orders-table.tsx`, `perfume.tsx`, `PerfumeCard`, `discount-code-form.tsx`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `admin/types.ts`, `perfume-box.tsx`, `account-components.test.tsx`, `@tanstack/react-query`, `useAuth`, `home.tsx`, `cart-button.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `rating-components.test.tsx`, `bottom-nav.tsx`, `checkout-summary.test.tsx`, `cart-checkout-panel.tsx`, `perfume/[slug]/opengraph-image.tsx`, `orders/actions.ts`, `app/layout.tsx`, `reviews/actions.ts`, `review-card.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin-sidebar-components.test.tsx`, `admin-resource-manager.tsx`, `shared/components/index.ts`, `isPrismaError`, `framer-motion`, `api/supplies.ts`, `similar-accords.tsx`, `filter-sheet.tsx`, `checkout.tsx`, `top-bar.tsx`, `api/auth.ts`, `note-perfumes.tsx`, `procurement/page.tsx`, `checkout.test.tsx`, `package.json`, `cart.tsx`, `crud.ts`, `auth/components/index.ts`, `procurement/actions.ts`, `admin-perfume-form-modal.test.tsx`, `admin-perfumes-table.test.tsx`, `experience.tsx`, `size-selector.test.tsx`, `procurement/schema.ts`, `uploads/actions.ts`, `procurement-manager.tsx`, `admin-navbar-components.test.tsx`, `admin-dashboard.tsx`, `apply/route.ts`, `perfume/[slug]/page.tsx`, `payment-components.test.tsx`, `breadcrumbs.tsx`, `supplies/actions.ts`, `cart-item.tsx`, `getSupplyImagePath`, `constants/index.ts`, `perfume.tsx`, `review-components.test.tsx`, `PerfumeCard`, `decants/[id]/route.ts`, `auth-cookie.ts`, `discount-code-form.tsx`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `notes/actions.ts`, `admin/types.ts`, `constants/perfumes.ts`, `perfume-box.tsx`, `account-components.test.tsx`, `@tanstack/react-query`, `useAuth`, `perfumes/actions.ts`, `home.tsx`, `cart-button.tsx`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `rating-components.test.tsx`, `bottom-nav.tsx`, `checkout-summary.test.tsx`, `cart-checkout-panel.tsx`, `perfume/[slug]/opengraph-image.tsx`, `orders/actions.ts`, `app/layout.tsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _605 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-resource-manager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08076923076923077 - nodes in this community are weakly interconnected._
- **Should `filter-sheet.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._