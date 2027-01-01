# Graph Report - aura  (2027-01-01)

## Corpus Check
- 732 files · ~3,170,116 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2524 nodes · 7249 edges · 140 communities (125 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a04f64b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-sidebar-components.test.tsx
- admin/components/index.ts
- admin-perfumes-table.tsx
- Button
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews/actions.ts
- procurement/page.tsx
- perfume-box.tsx
- package.json
- cart.tsx
- perfumes/actions.ts
- auth/components/index.ts
- dependencies
- experience.tsx
- zod
- procurement/actions.ts
- tags/[id]/route.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- cn
- admin-catalog-form-modals.test.tsx
- vitest
- posts/[id]/route.ts
- feelings/[id]/route.ts
- shared/components/index.ts
- review-card.tsx
- compilerOptions
- devDependencies
- lucide-react
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- pricing-calculator/actions.ts
- date-picker.tsx
- perfume/[slug]/page.tsx
- Aura
- getDesignerImagePath
- blog/[slug]/page.tsx
- payment-components.test.tsx
- supplies/actions.ts
- Estrategia SEO de Aura
- admin-orders-table.tsx
- isPrismaError
- rating-summary.tsx
- sillages/[id]/route.ts
- account-components.test.tsx
- favorites/route.ts
- constants/index.ts
- coupons/schema.ts
- authenticateAdmin
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/[id]/route.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- decants/[id]/route.ts
- rating-components.test.tsx
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- admin/layout.tsx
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
- cart-item.tsx
- pricing-calculator.tsx
- blog-components.test.tsx
- app/layout.tsx
- categories-filter.tsx
- perfumes/schema.ts
- formatPrice
- constants/perfumes.ts
- [id]/page.tsx
- auth-guard.tsx
- next
- rating-summary.test.tsx
- useAuth
- import-perfumes.ts
- seasons/[id]/route.ts
- home.tsx
- app/opengraph-image.tsx
- reviews/[id]/route.ts
- database.ts
- useFavorites
- perfumes/page.tsx
- find-your-vibe.test.tsx
- parsePaginationParams
- seed.ts
- react
- table-pagination.tsx
- decants/schema.ts
- discount-code-form.tsx
- auth/actions.ts
- perfume/[slug]/opengraph-image.tsx
- use-accords.ts
- @prisma/client
- avatar.tsx
- generate-icons.mjs
- format-price.ts
- perfumes/[id]/vote/route.ts
- admin-perfume-form-modal.tsx
- top-bar.tsx
- orders.tsx
- reviews/route.ts
- use-banners.ts
- use-vibes.ts
- eslint.config.mjs
- admin.ts
- orders/route.ts
- notes.tsx
- use-create-order.ts
- posts/route.ts
- use-tags.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 204 edges
2. `vitest` - 139 edges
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

## Communities (140 total, 12 thin omitted)

### Community 0 - "admin-sidebar-components.test.tsx"
Cohesion: 0.10
Nodes (28): clsx, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps (+20 more)

### Community 1 - "admin/components/index.ts"
Cohesion: 0.08
Nodes (29): react-hot-toast, deleteCoupon(), deleteCoupons(), updateDesigner(), AdminAccordsManager(), columns, AdminBrand(), decant (+21 more)

### Community 2 - "admin-perfumes-table.tsx"
Cohesion: 0.14
Nodes (18): @tanstack/react-table, deletePerfume(), deletePerfumes(), getPerfumes(), GetPerfumesParams, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, AdminPerfumesTable() (+10 more)

### Community 3 - "Button"
Cohesion: 0.16
Nodes (15): framer-motion, CartAuraPlusCard(), SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome() (+7 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.15
Nodes (17): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, toAdminNoteRows(), create(), getAdminList() (+9 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.12
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+14 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.13
Nodes (25): CartItemData, Checkout(), CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, ContactForm(), ContactFormProps (+17 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.18
Nodes (14): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), RegisterContent() (+6 more)

### Community 11 - "reviews/actions.ts"
Cohesion: 0.20
Nodes (15): voteReview(), userSelect, ReviewFormProps, useVoteReview(), VoteVariables, CreateReviewInput, CreateReviewSchema, UpdateReviewInput (+7 more)

### Community 12 - "procurement/page.tsx"
Cohesion: 0.24
Nodes (8): AdminProcurementPage(), ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, PurchaseOrderWithRelations, baseItem, ItemWithRelations, toPurchaseItemData(), toPurchaseOrderData()

### Community 13 - "perfume-box.tsx"
Cohesion: 0.15
Nodes (12): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps (+4 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.10
Nodes (22): getCart(), AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartDrawer() (+14 more)

### Community 16 - "perfumes/actions.ts"
Cohesion: 0.08
Nodes (32): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock } (+24 more)

### Community 17 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "zod"
Cohesion: 0.05
Nodes (33): zod, CreatePostInput, CreatePostSchema, CreatePostSchemaBase, createSlug(), UpdatePostInput, UpdatePostSchema, AddCartItemInput (+25 more)

### Community 21 - "procurement/actions.ts"
Cohesion: 0.06
Nodes (52): POST(), RouteParams, POST(), RouteParams, DELETE(), GET(), PUT(), RouteParams (+44 more)

### Community 22 - "tags/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 23 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 24 - "Plan de Compras y Abastecimiento"
Cohesion: 0.13
Nodes (14): API, Decisión de arquitectura, Estado, Fase 3 pendiente, Flujo de estados, Incorporación al catálogo, Interfaz administrativa, Modelo de datos (+6 more)

### Community 25 - "cn"
Cohesion: 0.07
Nodes (46): @boxicons/react, catalogPurchaseItem(), createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder(), updatePurchaseOrder() (+38 more)

### Community 26 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.11
Nodes (36): API_ROUTES, createAccord(), deleteAccord(), deleteAccords(), updateAccord(), getAuthHeaders(), createCoupon(), updateCoupon() (+28 more)

### Community 27 - "vitest"
Cohesion: 0.06
Nodes (31): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, options, orders, {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
} (+23 more)

### Community 28 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 29 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "shared/components/index.ts"
Cohesion: 0.21
Nodes (17): createSupply(), updateSupply(), DISCOUNT_TYPE_OPTIONS, AdminDecantFormModalProps, AdminFormModal(), AdminFormModalProps, AdminFormSelect(), AdminFormSelectProps (+9 more)

### Community 31 - "review-card.tsx"
Cohesion: 0.17
Nodes (15): deleteReview(), HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps (+7 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.14
Nodes (27): lucide-react, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts() (+19 more)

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
Cohesion: 0.27
Nodes (5): POST(), { authenticateAdminMock, applyCatalogPricingMock }, applyCatalogPricing(), CatalogPricingError, { dbMock, revalidatePathMock, tx }

### Community 39 - "date-picker.tsx"
Cohesion: 0.33
Nodes (6): class-variance-authority, date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "getDesignerImagePath"
Cohesion: 0.18
Nodes (10): DESIGNER_DEFAULT_IMAGE_SLUG, DESIGNER_IMAGE_DIRECTORY, SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, getDesignerImagePath() (+2 more)

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 44 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 45 - "supplies/actions.ts"
Cohesion: 0.11
Nodes (29): GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE(), GET() (+21 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-orders-table.tsx"
Cohesion: 0.25
Nodes (10): AdminOrdersTable(), AdminOrdersTableProps, columns, features, getCellPadding(), getHeaderPadding(), helper, AdminSupplyHistoryModal() (+2 more)

### Community 48 - "isPrismaError"
Cohesion: 0.13
Nodes (24): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+16 more)

### Community 49 - "rating-summary.tsx"
Cohesion: 0.24
Nodes (11): @tanstack/react-query, createReview(), getReviews(), updateReview(), RatingSummary(), RatingSummaryProps, ReviewForm(), reviewsKeys (+3 more)

### Community 50 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 51 - "account-components.test.tsx"
Cohesion: 0.32
Nodes (9): AccountMenuItem, logout(), user, AccountHeader(), AccountMenuItem(), AccountMenuItemProps, AccountMenuSection(), AccountMenuSectionProps (+1 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "constants/index.ts"
Cohesion: 0.15
Nodes (13): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, SHIPPING_FEE (+5 more)

### Community 54 - "coupons/schema.ts"
Cohesion: 0.11
Nodes (16): validateCouponCode(), useValidateCoupon(), ApplyCouponInput, ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, DiscountTypeEnum (+8 more)

### Community 55 - "authenticateAdmin"
Cohesion: 0.09
Nodes (39): AdminCouponsPage(), DELETE(), GET(), POST(), DELETE(), GET(), PUT(), RouteParams (+31 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.10
Nodes (25): BOTTLE_ML, CartWithItems, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath() (+17 more)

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
Nodes (15): HomePageData, HomeProps, NotePerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+7 more)

### Community 64 - "decants/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), { createMock, revalidatePathMock, updateMock }, decant (+1 more)

### Community 65 - "rating-components.test.tsx"
Cohesion: 0.17
Nodes (9): RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), ReviewCardSkeleton(), StarRating() (+1 more)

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

### Community 71 - "admin/layout.tsx"
Cohesion: 0.24
Nodes (8): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE, clearAuthSessionCookie(), getAdminById()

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

### Community 90 - "cart-item.tsx"
Cohesion: 0.21
Nodes (8): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, SizeBadge(), SizeBadgeProps

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.06
Nodes (68): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+60 more)

### Community 92 - "blog-components.test.tsx"
Cohesion: 0.16
Nodes (12): RELATIVE_DATE_THRESHOLD_DAYS, post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard() (+4 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "perfumes/schema.ts"
Cohesion: 0.13
Nodes (16): perfume, CreatePerfumeInput, CreatePerfumeSchema, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput (+8 more)

### Community 97 - "formatPrice"
Cohesion: 0.11
Nodes (27): deleteSupplies(), deleteSupply(), registerSupplyMovement(), AdminSuppliesManager(), AdminSuppliesManagerProps, secondarySupply, supply, AdminSupplyHistoryModalProps (+19 more)

### Community 98 - "constants/perfumes.ts"
Cohesion: 0.22
Nodes (10): FRAGRANTICA_IMAGE_BASE_URL, NOTE_STAGE_LABELS, PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS, PERFUME_IMAGE_FILE_DIRECTORY, PERFUME_IMAGE_PUBLIC_DIRECTORY, PERFUME_IMAGE_WEBP_QUALITY, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS (+2 more)

### Community 99 - "[id]/page.tsx"
Cohesion: 0.38
Nodes (5): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes()

### Community 100 - "auth-guard.tsx"
Cohesion: 0.24
Nodes (5): metadata, metadata, AuthGuard(), { authState, push }, OrdersPage()

### Community 101 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 102 - "rating-summary.test.tsx"
Cohesion: 0.27
Nodes (4): response, QueryProvider(), QueryProviderProps, reviewFixture

### Community 103 - "useAuth"
Cohesion: 0.15
Nodes (14): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthState, useAuth, NotificationManager() (+6 more)

### Community 104 - "import-perfumes.ts"
Cohesion: 0.32
Nodes (9): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), getNoteImagePath(), normalizeNoteName() (+1 more)

### Community 105 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "home.tsx"
Cohesion: 0.32
Nodes (7): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post

### Community 107 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 108 - "reviews/[id]/route.ts"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, create() (+5 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "useFavorites"
Cohesion: 0.13
Nodes (14): ExplorerPage(), PageProps, metadata, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps (+6 more)

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.18
Nodes (16): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminSuppliesPage(), toAdminDecantRows(), toAdminOrderRows(), toAdminPerfumeRows() (+8 more)

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.11
Nodes (27): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+19 more)

### Community 114 - "seed.ts"
Cohesion: 0.10
Nodes (19): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+11 more)

### Community 115 - "react"
Cohesion: 0.08
Nodes (18): react, metadata, CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps, BottomNav(), NavButton (+10 more)

### Community 116 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 117 - "decants/schema.ts"
Cohesion: 0.33
Nodes (5): CreateDecantInput, CreateDecantSchema, UpdateDecantInput, UpdateDecantPayload, UpdateDecantSchema

### Community 118 - "discount-code-form.tsx"
Cohesion: 0.12
Nodes (23): zustand, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore, useCartStore, CartProduct (+15 more)

### Community 119 - "auth/actions.ts"
Cohesion: 0.17
Nodes (15): GET(), GET(), POST(), { loginMock }, GET(), POST(), setAuthSessionCookie(), getGoogleAuthUrl() (+7 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 122 - "@prisma/client"
Cohesion: 0.10
Nodes (29): @prisma/client, server-only, web-push, AdminAccordsPage(), POST(), db, configureWebPush(), ensureConfigured() (+21 more)

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 125 - "format-price.ts"
Cohesion: 0.27
Nodes (5): DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_URL, FormatPriceOptions, PriceValue

### Community 126 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 128 - "admin-perfume-form-modal.tsx"
Cohesion: 0.12
Nodes (24): createDesigner(), createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, AdminNoteStageSelect(), AdminNoteStageSelectProps (+16 more)

### Community 129 - "top-bar.tsx"
Cohesion: 0.14
Nodes (11): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, BreadcrumbItem, Breadcrumbs() (+3 more)

### Community 130 - "orders.tsx"
Cohesion: 0.11
Nodes (26): OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge() (+18 more)

### Community 131 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 136 - "admin.ts"
Cohesion: 0.18
Nodes (10): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_ORDER_STATUSES, ADMIN_PAGE_SIZE_OPTIONS (+2 more)

### Community 137 - "orders/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), createOrder(), getOrders(), InvalidCouponError

### Community 138 - "notes.tsx"
Cohesion: 0.14
Nodes (11): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, CollapsibleSection(), CollapsibleSectionProps (+3 more)

### Community 139 - "use-create-order.ts"
Cohesion: 0.29
Nodes (4): createOrder(), getOrders(), useCreateOrder(), useOrders()

### Community 141 - "posts/route.ts"
Cohesion: 0.33
Nodes (6): GET(), POST(), BlogPage(), PageProps, create(), getAll()

## Knowledge Gaps
- **603 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+598 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 669 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin-perfume-form-modal.tsx`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `Button`, `use-banners.ts`, `use-vibes.ts`, `similar-accords.tsx`, `notes/actions.ts`, `admin.ts`, `banners/actions.ts`, `orders.tsx`, `reviews/actions.ts`, `package.json`, `use-tags.ts`, `perfumes/actions.ts`, `experience.tsx`, `procurement/actions.ts`, `cn`, `admin-catalog-form-modals.test.tsx`, `shared/components/index.ts`, `lucide-react`, `blog/[slug]/page.tsx`, `supplies/actions.ts`, `admin-orders-table.tsx`, `isPrismaError`, `PerfumeCard`, `use-posts.ts`, `pricing-calculator.tsx`, `blog-components.test.tsx`, `categories-filter.tsx`, `perfumes/schema.ts`, `formatPrice`, `constants/perfumes.ts`, `import-perfumes.ts`, `home.tsx`, `database.ts`, `perfumes/page.tsx`, `find-your-vibe.test.tsx`, `seed.ts`, `discount-code-form.tsx`, `auth/actions.ts`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin-sidebar-components.test.tsx`, `admin/components/index.ts`, `admin-perfumes-table.tsx`, `admin-perfume-form-modal.tsx`, `Button`, `orders.tsx`, `similar-accords.tsx`, `ui/index.ts`, `checkout.tsx`, `top-bar.tsx`, `api/auth.ts`, `notes.tsx`, `reviews/actions.ts`, `posts/route.ts`, `package.json`, `cart.tsx`, `perfume-box.tsx`, `auth/components/index.ts`, `experience.tsx`, `image-upload.tsx`, `cn`, `vitest`, `shared/components/index.ts`, `review-card.tsx`, `lucide-react`, `date-picker.tsx`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `payment-components.test.tsx`, `admin-orders-table.tsx`, `rating-summary.tsx`, `account-components.test.tsx`, `constants/index.ts`, `perfume.tsx`, `PerfumeCard`, `rating-components.test.tsx`, `admin/layout.tsx`, `cart-item.tsx`, `pricing-calculator.tsx`, `blog-components.test.tsx`, `app/layout.tsx`, `categories-filter.tsx`, `formatPrice`, `[id]/page.tsx`, `auth-guard.tsx`, `rating-summary.test.tsx`, `useAuth`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `table-pagination.tsx`, `discount-code-form.tsx`, `perfume/[slug]/opengraph-image.tsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin-sidebar-components.test.tsx`, `admin/components/index.ts`, `orders.tsx`, `Button`, `notes/actions.ts`, `ui/index.ts`, `similar-accords.tsx`, `top-bar.tsx`, `checkout.tsx`, `api/auth.ts`, `notes.tsx`, `procurement/page.tsx`, `perfume-box.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `auth/components/index.ts`, `experience.tsx`, `procurement/actions.ts`, `image-upload.tsx`, `cn`, `admin-catalog-form-modals.test.tsx`, `shared/components/index.ts`, `review-card.tsx`, `lucide-react`, `pricing-calculator/actions.ts`, `perfume/[slug]/page.tsx`, `getDesignerImagePath`, `blog/[slug]/page.tsx`, `payment-components.test.tsx`, `supplies/actions.ts`, `isPrismaError`, `account-components.test.tsx`, `constants/index.ts`, `perfume.tsx`, `PerfumeCard`, `decants/[id]/route.ts`, `rating-components.test.tsx`, `admin/layout.tsx`, `cart-item.tsx`, `pricing-calculator.tsx`, `blog-components.test.tsx`, `app/layout.tsx`, `categories-filter.tsx`, `perfumes/schema.ts`, `formatPrice`, `constants/perfumes.ts`, `auth-guard.tsx`, `rating-summary.test.tsx`, `useAuth`, `import-perfumes.ts`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `react`, `table-pagination.tsx`, `discount-code-form.tsx`, `auth/actions.ts`, `perfume/[slug]/opengraph-image.tsx`, `avatar.tsx`, `format-price.ts`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _603 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-sidebar-components.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10256410256410256 - nodes in this community are weakly interconnected._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07716701902748414 - nodes in this community are weakly interconnected._
- **Should `admin-perfumes-table.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._