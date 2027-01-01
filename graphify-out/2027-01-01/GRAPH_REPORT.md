# Graph Report - aura  (2026-12-31)

## Corpus Check
- 727 files · ~2,350,098 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2515 nodes · 7225 edges · 139 communities (127 shown, 9 thin omitted)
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
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews.ts
- map-procurement.ts
- payment-components.test.tsx
- package.json
- cart.tsx
- perfumes/actions.ts
- auth/components/index.ts
- dependencies
- experience.tsx
- longevities/actions.ts
- procurement/actions.ts
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- constants/index.ts
- vitest
- types/index.ts
- isPrismaError
- shared/components/index.ts
- procurement/schema.ts
- compilerOptions
- devDependencies
- lucide-react
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- reviews/actions.ts
- cn
- perfume/[slug]/page.tsx
- Aura
- designers/schema.ts
- blog/[slug]/page.tsx
- cart-button.tsx
- authenticateAdmin
- Estrategia SEO de Aura
- perfume-box.tsx
- designers/actions.ts
- coupons/types.ts
- reviews/types.ts
- account-components.test.tsx
- favorites/route.ts
- account.ts
- discount-code-form.tsx
- coupons/actions.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- @prisma/client
- orders/schema.ts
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
- Button
- pricing-calculator.tsx
- formatDate
- app/layout.tsx
- categories-filter.tsx
- perfumes/schema.ts
- admin-supplies-manager.tsx
- admin-navbar-components.test.tsx
- rating-summary.tsx
- auth-guard.tsx
- next
- vibes/schema.ts
- useAuth
- import-perfumes.ts
- seasons/actions.ts
- home.tsx
- constants/seo.ts
- reviews/[id]/route.ts
- database.ts
- favorite-button.tsx
- perfumes/page.tsx
- find-your-vibe.test.tsx
- parsePaginationParams
- seed.ts
- bottom-nav.tsx
- normalizeNoteName
- web-push.ts
- add-to-cart.tsx
- auth-cookie.ts
- perfume/[slug]/opengraph-image.tsx
- perfume-detail-sections.test.tsx
- ApiResult
- unsubscribe/route.ts
- generate-icons.mjs
- ROUTES
- perfumes/[id]/vote/route.ts
- admin-coupons-manager.tsx
- admin-perfume-form-modal.tsx
- top-bar.tsx
- orders.tsx
- reviews/route.ts
- use-banners.ts
- use-vibes.ts
- orders/[id]/route.ts
- eslint.config.mjs
- orders/actions.ts
- react
- @tanstack/react-query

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

## Communities (139 total, 9 thin omitted)

### Community 0 - "admin-sidebar-components.test.tsx"
Cohesion: 0.19
Nodes (17): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+9 more)

### Community 1 - "admin/components/index.ts"
Cohesion: 0.07
Nodes (35): @tanstack/react-table, updateDesigner(), AdminAccordsManager(), columns, AdminBrand(), AdminBrandProps, decant, designer (+27 more)

### Community 2 - "admin-perfumes-table.tsx"
Cohesion: 0.10
Nodes (24): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_NOTIFICATIONS, ADMIN_ORDER_STATUSES (+16 more)

### Community 3 - "framer-motion"
Cohesion: 0.24
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.14
Nodes (18): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, POST(), toAdminNoteRows(), create() (+10 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (22): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+14 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.15
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), POST() (+11 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.11
Nodes (29): metadata, CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, item (+21 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.19
Nodes (15): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), Register() (+7 more)

### Community 11 - "reviews.ts"
Cohesion: 0.19
Nodes (15): createReview(), deleteReview(), updateReview(), voteReview(), ReviewCard(), ReviewForm(), reviewsKeys, useCreateReview() (+7 more)

### Community 12 - "map-procurement.ts"
Cohesion: 0.43
Nodes (5): PurchaseOrderWithRelations, baseItem, ItemWithRelations, toPurchaseItemData(), toPurchaseOrderData()

### Community 13 - "payment-components.test.tsx"
Cohesion: 0.19
Nodes (15): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+7 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (29): name, private, version, @boxicons/react, date-fns, dotenv, eslint, eslint-config-next (+21 more)

### Community 15 - "cart.tsx"
Cohesion: 0.12
Nodes (18): Cart(), CartDrawer(), CartHeader(), CartItem(), CartItemProps, CartItemSkeleton(), CartItemSkeletonProps, item (+10 more)

### Community 16 - "perfumes/actions.ts"
Cohesion: 0.09
Nodes (29): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+21 more)

### Community 17 - "auth/components/index.ts"
Cohesion: 0.26
Nodes (5): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login()

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.10
Nodes (25): getPerfumes(), GetPerfumesParams, ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS (+17 more)

### Community 20 - "longevities/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 21 - "procurement/actions.ts"
Cohesion: 0.11
Nodes (34): AdminProcurementPage(), POST(), RouteParams, POST(), RouteParams, DELETE(), GET(), PUT() (+26 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 24 - "Plan de Compras y Abastecimiento"
Cohesion: 0.13
Nodes (14): API, Decisión de arquitectura, Estado, Fase 3 pendiente, Flujo de estados, Incorporación al catálogo, Interfaz administrativa, Modelo de datos (+6 more)

### Community 25 - "procurement-manager.tsx"
Cohesion: 0.13
Nodes (29): createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder(), updatePurchaseOrder(), updatePurchaseOrderStatus(), AdminPerfumeDesignerOption (+21 more)

### Community 26 - "constants/index.ts"
Cohesion: 0.12
Nodes (33): API_ROUTES, createAccord(), deleteAccord(), deleteAccords(), updateAccord(), getAuthHeaders(), createCoupon(), updateCoupon() (+25 more)

### Community 27 - "vitest"
Cohesion: 0.08
Nodes (22): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, options, { pathname, push }, submenu (+14 more)

### Community 28 - "types/index.ts"
Cohesion: 0.13
Nodes (19): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreatePostInput (+11 more)

### Community 29 - "isPrismaError"
Cohesion: 0.11
Nodes (28): zod, DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT() (+20 more)

### Community 30 - "shared/components/index.ts"
Cohesion: 0.19
Nodes (17): registerSupplyMovement(), DISCOUNT_TYPE_OPTIONS, AdminDecantFormModalProps, AdminFormModal(), AdminFormModalProps, AdminFormSelect(), AdminFormSelectProps, AdminResourceFormProps (+9 more)

### Community 31 - "procurement/schema.ts"
Cohesion: 0.09
Nodes (21): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX, CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum (+13 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.10
Nodes (38): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, deletePerfume(), AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard() (+30 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "reviews/actions.ts"
Cohesion: 0.31
Nodes (8): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 39 - "cn"
Cohesion: 0.08
Nodes (25): class-variance-authority, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminNoteStageSelect(), SizeOptionProps, Avatar(), AvatarProps, DatePicker (+17 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), getPerfume, PageProps, PerfumePage(), META_DESCRIPTION_MAX_LENGTH, getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription() (+3 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "designers/schema.ts"
Cohesion: 0.11
Nodes (15): DESIGNER_DEFAULT_IMAGE_SLUG, DESIGNER_IMAGE_DIRECTORY, SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, CreateDesignerInput (+7 more)

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 44 - "cart-button.tsx"
Cohesion: 0.13
Nodes (13): getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants (+5 more)

### Community 45 - "authenticateAdmin"
Cohesion: 0.10
Nodes (34): AdminSuppliesPage(), GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE() (+26 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "perfume-box.tsx"
Cohesion: 0.26
Nodes (8): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 48 - "designers/actions.ts"
Cohesion: 0.19
Nodes (16): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+8 more)

### Community 49 - "coupons/types.ts"
Cohesion: 0.38
Nodes (6): CouponData, DiscountType, calculateCouponDiscount(), roundCurrency(), baseCoupon, toAppliedCoupon()

### Community 50 - "reviews/types.ts"
Cohesion: 0.17
Nodes (15): HelpfulButton(), HelpfulButtonProps, ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, ReviewSortMenu(), ReviewSortMenuProps (+7 more)

### Community 51 - "account-components.test.tsx"
Cohesion: 0.25
Nodes (11): AccountMenuItem, SOCIAL_LINKS, logout(), user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection() (+3 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "account.ts"
Cohesion: 0.18
Nodes (10): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE (+2 more)

### Community 54 - "discount-code-form.tsx"
Cohesion: 0.17
Nodes (9): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useValidateCoupon(), ApplyCouponInput, FormatPriceOptions, formatUsd() (+1 more)

### Community 55 - "coupons/actions.ts"
Cohesion: 0.12
Nodes (24): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), POST() (+16 more)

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
Nodes (13): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, getAdminList(), getOne(), remove() (+5 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.11
Nodes (22): HomePageData, HomeProps, NotePerfumes(), NotePerfumesProps, assignment, note, BestSellers(), BestSellersProps (+14 more)

### Community 64 - "@prisma/client"
Cohesion: 0.12
Nodes (21): @prisma/client, AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, POST(), toAdminDecantRows() (+13 more)

### Community 65 - "orders/schema.ts"
Cohesion: 0.25
Nodes (7): CouponCodeSchema, CreateOrderInput, CreateOrderSchema, DeliveryMethodEnum, orderItemSchema, PaymentCurrencyEnum, PaymentProviderEnum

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

### Community 90 - "Button"
Cohesion: 0.20
Nodes (8): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps, Button, ButtonProps, buttonVariants

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.06
Nodes (67): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+59 more)

### Community 92 - "formatDate"
Cohesion: 0.11
Nodes (19): BlogPage(), PageProps, columns, getAll(), post, { push }, BlogDetail(), BlogDetailProps (+11 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "perfumes/schema.ts"
Cohesion: 0.14
Nodes (13): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumeSchema (+5 more)

### Community 97 - "admin-supplies-manager.tsx"
Cohesion: 0.10
Nodes (27): react-hot-toast, createSupply(), deleteSupplies(), deleteSupply(), updateSupply(), AdminSuppliesManager(), AdminSuppliesManagerProps, secondarySupply (+19 more)

### Community 98 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 99 - "rating-summary.tsx"
Cohesion: 0.16
Nodes (11): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+3 more)

### Community 100 - "auth-guard.tsx"
Cohesion: 0.27
Nodes (4): metadata, metadata, AuthGuard(), { authState, push }

### Community 101 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next, metadata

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
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 106 - "home.tsx"
Cohesion: 0.16
Nodes (15): HomePage(), revalidate, addFavorite(), getFavorites(), removeFavorite(), useFavorites(), getHomePageData(), AuraPlus() (+7 more)

### Community 107 - "constants/seo.ts"
Cohesion: 0.22
Nodes (7): alt, contentType, size, DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_NAME, SITE_URL

### Community 108 - "reviews/[id]/route.ts"
Cohesion: 0.35
Nodes (10): authenticate(), DELETE(), PUT(), RouteParams, create(), remove(), syncPerfumeRating(), syncReviewVoteCounts() (+2 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "favorite-button.tsx"
Cohesion: 0.47
Nodes (3): FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.27
Nodes (10): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_DESIGNER_OPTIONS_LIMIT, toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList() (+2 more)

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.10
Nodes (31): DELETE(), GET(), POST(), GET(), POST(), DELETE(), GET(), GET() (+23 more)

### Community 114 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "normalizeNoteName"
Cohesion: 0.48
Nodes (4): main(), findOrCreateNote(), getNoteImagePath(), normalizeNoteName()

### Community 117 - "web-push.ts"
Cohesion: 0.38
Nodes (5): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification()

### Community 118 - "add-to-cart.tsx"
Cohesion: 0.19
Nodes (13): zustand, createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder() (+5 more)

### Community 119 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 121 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

### Community 122 - "ApiResult"
Cohesion: 0.09
Nodes (23): server-only, GET(), POST(), POST(), { authenticateAdminMock, applyCatalogPricingMock }, GET(), db, AdminResourceDeleteModalProps (+15 more)

### Community 123 - "unsubscribe/route.ts"
Cohesion: 0.36
Nodes (6): authenticate(), DELETE(), unsubscribeUser(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 125 - "ROUTES"
Cohesion: 0.24
Nodes (7): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS, ROUTES, AdminGuard(), { authState, replace }

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 127 - "admin-coupons-manager.tsx"
Cohesion: 0.25
Nodes (7): AdminCouponsPage(), deleteCoupon(), deleteCoupons(), AdminCouponsManager(), columns, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, getAdminList()

### Community 128 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (19): createPerfume(), updatePerfume(), catalogPurchaseItem(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers (+11 more)

### Community 129 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "orders.tsx"
Cohesion: 0.08
Nodes (31): metadata, getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard() (+23 more)

### Community 131 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 134 - "orders/[id]/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), GET(), getOrderById()

### Community 137 - "orders/actions.ts"
Cohesion: 0.29
Nodes (10): authenticate(), GET(), POST(), notifyAdminsOnNewOrder(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders() (+2 more)

### Community 138 - "react"
Cohesion: 0.13
Nodes (9): react, Favorites(), CollapsibleSection(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }, SizeBadge() (+1 more)

### Community 142 - "@tanstack/react-query"
Cohesion: 0.18
Nodes (7): @tanstack/react-query, getAccords(), getTags(), useAccords(), QueryProvider(), QueryProviderProps, useTags()

## Knowledge Gaps
- **603 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+598 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 669 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin-perfume-form-modal.tsx`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `framer-motion`, `use-banners.ts`, `use-vibes.ts`, `similar-accords.tsx`, `notes/actions.ts`, `orders.tsx`, `banners/actions.ts`, `orders/actions.ts`, `package.json`, `@tanstack/react-query`, `perfumes/actions.ts`, `experience.tsx`, `longevities/actions.ts`, `procurement/actions.ts`, `tags/actions.ts`, `procurement-manager.tsx`, `constants/index.ts`, `types/index.ts`, `isPrismaError`, `shared/components/index.ts`, `lucide-react`, `reviews/actions.ts`, `blog/[slug]/page.tsx`, `authenticateAdmin`, `designers/actions.ts`, `coupons/types.ts`, `reviews/types.ts`, `accords/actions.ts`, `PerfumeCard`, `use-posts.ts`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `perfumes/schema.ts`, `admin-supplies-manager.tsx`, `import-perfumes.ts`, `seasons/actions.ts`, `home.tsx`, `database.ts`, `find-your-vibe.test.tsx`, `seed.ts`, `ApiResult`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin-perfume-form-modal.tsx`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `admin-sidebar-components.test.tsx`, `framer-motion`, `orders.tsx`, `similar-accords.tsx`, `ui/index.ts`, `checkout.tsx`, `top-bar.tsx`, `api/auth.ts`, `payment-components.test.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `auth/components/index.ts`, `@tanstack/react-query`, `experience.tsx`, `image-upload.tsx`, `procurement-manager.tsx`, `vitest`, `shared/components/index.ts`, `lucide-react`, `reviews/actions.ts`, `cn`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `cart-button.tsx`, `perfume-box.tsx`, `reviews/types.ts`, `account-components.test.tsx`, `discount-code-form.tsx`, `perfume.tsx`, `PerfumeCard`, `explorer.tsx`, `Button`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `admin-supplies-manager.tsx`, `admin-navbar-components.test.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `useAuth`, `home.tsx`, `favorite-button.tsx`, `find-your-vibe.test.tsx`, `bottom-nav.tsx`, `add-to-cart.tsx`, `perfume/[slug]/opengraph-image.tsx`, `perfume-detail-sections.test.tsx`, `ROUTES`, `admin-coupons-manager.tsx`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin-perfume-form-modal.tsx`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `admin-sidebar-components.test.tsx`, `framer-motion`, `notes/actions.ts`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `api/auth.ts`, `react`, `map-procurement.ts`, `payment-components.test.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `auth/components/index.ts`, `top-bar.tsx`, `experience.tsx`, `@tanstack/react-query`, `procurement/actions.ts`, `image-upload.tsx`, `procurement-manager.tsx`, `constants/index.ts`, `shared/components/index.ts`, `procurement/schema.ts`, `lucide-react`, `cn`, `perfume/[slug]/page.tsx`, `designers/schema.ts`, `cart-button.tsx`, `authenticateAdmin`, `perfume-box.tsx`, `designers/actions.ts`, `coupons/types.ts`, `reviews/types.ts`, `account-components.test.tsx`, `discount-code-form.tsx`, `perfume.tsx`, `PerfumeCard`, `@prisma/client`, `explorer.tsx`, `Button`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `perfumes/schema.ts`, `admin-supplies-manager.tsx`, `admin-navbar-components.test.tsx`, `rating-summary.tsx`, `auth-guard.tsx`, `useAuth`, `import-perfumes.ts`, `home.tsx`, `favorite-button.tsx`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `bottom-nav.tsx`, `normalizeNoteName`, `add-to-cart.tsx`, `auth-cookie.ts`, `perfume/[slug]/opengraph-image.tsx`, `perfume-detail-sections.test.tsx`, `ApiResult`, `ROUTES`, `admin-coupons-manager.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _603 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07450980392156863 - nodes in this community are weakly interconnected._
- **Should `admin-perfumes-table.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `notes/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._