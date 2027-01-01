# Graph Report - aura  (2026-12-31)

## Corpus Check
- 719 files · ~2,346,272 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2504 nodes · 7180 edges · 133 communities (117 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e149cabb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- constants/index.ts
- admin/components/index.ts
- lucide-react
- framer-motion
- isPrismaError
- filter-sheet.tsx
- similar-accords.tsx
- admin-auth.ts
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews.ts
- procurement/types.ts
- checkout/types.ts
- package.json
- cart.tsx
- @prisma/client
- auth/components/index.ts
- dependencies
- experience.tsx
- longevities/actions.ts
- procurement/actions.ts
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- order-card.tsx
- vitest
- types/index.ts
- sillages/actions.ts
- api/procurement.ts
- procurement/schema.ts
- compilerOptions
- devDependencies
- admin/types.ts
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- reviews/actions.ts
- blog/[slug]/opengraph-image.tsx
- perfume/[slug]/page.tsx
- Aura
- procurement/route.ts
- blog/[slug]/page.tsx
- designers/actions.ts
- supplies/actions.ts
- Estrategia SEO de Aura
- perfume-box.tsx
- react
- admin-sidebar-components.test.tsx
- rating-summary.tsx
- procurement/[id]/route.ts
- favorites/route.ts
- checkout.test.tsx
- format-price.ts
- orders/actions.ts
- perfume-detail-sections.test.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- home.tsx
- decants/actions.ts
- add-to-cart.tsx
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- note-perfumes.tsx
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
- pricing-calculator/types.ts
- designers/schema.ts
- app/layout.tsx
- formatDate
- feelings/actions.ts
- web-push.ts
- perfumes/[id]/vote/route.ts
- admin-perfume-form-modal.test.tsx
- getTokenFromHeaders
- next
- vibes/schema.ts
- useAuth
- admin-perfumes-table.test.tsx
- seasons/actions.ts
- breadcrumbs.tsx
- app/opengraph-image.tsx
- reviews/route.ts
- database.ts
- useFavorites
- cart/route.ts
- orders/[id]/route.ts
- authenticateAdmin
- perfumes/schema.ts
- reviews/[id]/vote/route.ts
- avatar.tsx
- like-button.tsx
- perfume.tsx
- auth-cookie.ts
- star-rating.tsx
- ApiResult
- generate-icons.mjs
- cart-item.tsx
- top-bar.tsx
- orders.tsx
- checkout-summary.test.tsx
- eslint.config.mjs
- orders/route.ts
- @tanstack/react-query
- rating.tsx
- slider.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 203 edges
2. `vitest` - 136 edges
3. `@testing-library/react` - 99 edges
4. `@prisma/client` - 95 edges
5. `lucide-react` - 85 edges
6. `authenticateAdmin()` - 81 edges
7. `@testing-library/user-event` - 74 edges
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

## Communities (133 total, 12 thin omitted)

### Community 0 - "constants/index.ts"
Cohesion: 0.12
Nodes (22): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE (+14 more)

### Community 1 - "admin/components/index.ts"
Cohesion: 0.07
Nodes (49): AdminNotesPage(), createAccord(), deleteAccord(), deleteAccords(), updateAccord(), createCoupon(), updateCoupon(), createDesigner() (+41 more)

### Community 2 - "lucide-react"
Cohesion: 0.05
Nodes (59): @boxicons/react, class-variance-authority, date-fns, lucide-react, react-day-picker, @tanstack/react-table, ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT (+51 more)

### Community 3 - "framer-motion"
Cohesion: 0.09
Nodes (25): framer-motion, FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe, SliderHomeDots() (+17 more)

### Community 4 - "isPrismaError"
Cohesion: 0.17
Nodes (17): DELETE(), GET(), PUT(), RouteParams, isPrismaError(), create(), getOne(), remove() (+9 more)

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.12
Nodes (19): getDesigners(), useDesigners(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS, FilterPrice() (+11 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "admin-auth.ts"
Cohesion: 0.22
Nodes (11): jose, AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, DELETE(), RouteParams, getSecret(), signToken() (+3 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.14
Nodes (14): ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderSuccessModal(), OrderSuccessModalProps, SHIPPING_CARRIERS, ShippingAddressForm() (+6 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.15
Nodes (16): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+8 more)

### Community 11 - "reviews.ts"
Cohesion: 0.15
Nodes (18): createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), RatingSummary(), response, reviewsKeys (+10 more)

### Community 12 - "procurement/types.ts"
Cohesion: 0.18
Nodes (13): AdminProcurementPage(), PurchaseOrderWithRelations, PurchaseStatus, PurchaseStatusLabel, PurchaseTotals, baseItem, ItemWithRelations, toPurchaseItemData() (+5 more)

### Community 13 - "checkout/types.ts"
Cohesion: 0.24
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.11
Nodes (21): getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, transitions, variants, Cart() (+13 more)

### Community 16 - "@prisma/client"
Cohesion: 0.08
Nodes (32): @prisma/client, DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+24 more)

### Community 17 - "auth/components/index.ts"
Cohesion: 0.18
Nodes (7): metadata, AuthGuard(), { authState, push }, GuestGuard(), { authState, push }, Login(), Register()

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 21 - "procurement/actions.ts"
Cohesion: 0.16
Nodes (17): POST(), RouteParams, POST(), RouteParams, POST(), RouteParams, catalogItem(), ProcurementActionError (+9 more)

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
Cohesion: 0.09
Nodes (37): react-hot-toast, createPerfume(), updatePerfume(), catalogPurchaseItem(), createPurchaseOrder(), receivePurchaseOrder(), updatePurchaseOrder(), AdminPerfumeFormModal() (+29 more)

### Community 26 - "order-card.tsx"
Cohesion: 0.21
Nodes (9): OrderCard(), OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps, STATUS_CLASSES, ORDER_TRACKING_STATUS (+1 more)

### Community 27 - "vitest"
Cohesion: 0.09
Nodes (18): @testing-library/react, @testing-library/user-event, vitest, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, options, orders, { pathname, push }, submenu (+10 more)

### Community 28 - "types/index.ts"
Cohesion: 0.12
Nodes (20): zod, DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update() (+12 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "api/procurement.ts"
Cohesion: 0.11
Nodes (34): API_ROUTES, getAuthHeaders(), deleteCoupon(), deleteCoupons(), createResource(), deleteResource(), deleteResources(), requestDelete() (+26 more)

### Community 31 - "procurement/schema.ts"
Cohesion: 0.10
Nodes (19): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX, CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderSchema, CurrencyEnum, DeletePurchaseOrdersSchema (+11 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.09
Nodes (35): ADMIN_LOW_STOCK_THRESHOLD, deletePerfume(), AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+27 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "reviews/actions.ts"
Cohesion: 0.31
Nodes (8): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 39 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "procurement/route.ts"
Cohesion: 0.42
Nodes (9): DELETE(), GET(), POST(), unauthorized(), actionError(), create(), getAdminList(), removeMany() (+1 more)

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): BlogPostPage(), generateMetadata(), getPost, PageProps, META_DESCRIPTION_MAX_LENGTH, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription() (+1 more)

### Community 44 - "designers/actions.ts"
Cohesion: 0.16
Nodes (16): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, GET(), GET(), ADMIN_DESIGNER_OPTIONS_LIMIT (+8 more)

### Community 45 - "supplies/actions.ts"
Cohesion: 0.06
Nodes (49): AdminDecantsPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminSuppliesPage(), GET(), POST(), RouteParams (+41 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "perfume-box.tsx"
Cohesion: 0.31
Nodes (7): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, perfumeCardFixture

### Community 48 - "react"
Cohesion: 0.09
Nodes (39): react, createSupply(), updateSupply(), AdminFormSelect(), AdminFormSelectProps, AdminSuppliesManagerProps, AdminSupplyFormModal(), item (+31 more)

### Community 49 - "admin-sidebar-components.test.tsx"
Cohesion: 0.12
Nodes (25): clsx, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminSidebar() (+17 more)

### Community 50 - "rating-summary.tsx"
Cohesion: 0.11
Nodes (23): HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+15 more)

### Community 51 - "procurement/[id]/route.ts"
Cohesion: 0.43
Nodes (7): DELETE(), GET(), PUT(), RouteParams, unauthorized(), getById(), remove()

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "checkout.test.tsx"
Cohesion: 0.25
Nodes (5): metadata, Checkout(), item, { replace, createOrder, cartState, orderState }, user

### Community 54 - "format-price.ts"
Cohesion: 0.27
Nodes (5): DEFAULT_CURRENCY, DEFAULT_LOCALE, SITE_URL, FormatPriceOptions, PriceValue

### Community 55 - "orders/actions.ts"
Cohesion: 0.08
Nodes (41): AdminCouponsPage(), DELETE(), GET(), POST(), POST(), create(), getAdminList(), getAll() (+33 more)

### Community 56 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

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

### Community 63 - "home.tsx"
Cohesion: 0.16
Nodes (16): HomePageData, HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps (+8 more)

### Community 64 - "decants/actions.ts"
Cohesion: 0.15
Nodes (17): DELETE(), GET(), PUT(), RouteParams, POST(), create(), getOne(), remove() (+9 more)

### Community 65 - "add-to-cart.tsx"
Cohesion: 0.19
Nodes (13): zustand, createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder() (+5 more)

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

### Community 71 - "note-perfumes.tsx"
Cohesion: 0.13
Nodes (12): NotePerfumes(), NotePerfumesProps, assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote (+4 more)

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
Nodes (10): validateCouponCode(), CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, DiscountCodeForm(), DiscountCodeFormProps, useValidateCoupon(), OrderSummary() (+2 more)

### Community 91 - "pricing-calculator/types.ts"
Cohesion: 0.06
Nodes (61): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+53 more)

### Community 92 - "designers/schema.ts"
Cohesion: 0.23
Nodes (8): CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema, createSlug(), getSupplyImagePath()

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "formatDate"
Cohesion: 0.07
Nodes (30): PageProps, HomePage(), revalidate, columns, post, { push }, BlogDetail(), BlogDetailProps (+22 more)

### Community 96 - "feelings/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 97 - "web-push.ts"
Cohesion: 0.38
Nodes (5): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification()

### Community 98 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 99 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers, notes, perfume

### Community 100 - "getTokenFromHeaders"
Cohesion: 0.29
Nodes (9): POST(), authenticate(), POST(), authenticate(), DELETE(), getTokenFromHeaders(), addItem(), subscribeUser() (+1 more)

### Community 101 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 102 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 103 - "useAuth"
Cohesion: 0.12
Nodes (18): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth (+10 more)

### Community 104 - "admin-perfumes-table.test.tsx"
Cohesion: 0.40
Nodes (3): { deletePerfumesMock, refreshMock, toastSuccessMock, updatePerfumeMock }, designers, perfume

### Community 105 - "seasons/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 106 - "breadcrumbs.tsx"
Cohesion: 0.50
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 107 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 108 - "reviews/route.ts"
Cohesion: 0.20
Nodes (16): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+8 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "useFavorites"
Cohesion: 0.13
Nodes (15): ExplorerPage(), PageProps, metadata, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps (+7 more)

### Community 111 - "cart/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), GET(), getUserCart()

### Community 112 - "orders/[id]/route.ts"
Cohesion: 0.83
Nodes (3): authenticate(), GET(), getOrderById()

### Community 113 - "authenticateAdmin"
Cohesion: 0.07
Nodes (46): DELETE(), GET(), POST(), GET(), POST(), DELETE(), GET(), PUT() (+38 more)

### Community 114 - "perfumes/schema.ts"
Cohesion: 0.05
Nodes (45): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+37 more)

### Community 115 - "reviews/[id]/vote/route.ts"
Cohesion: 0.67
Nodes (3): authenticate(), POST(), RouteParams

### Community 118 - "perfume.tsx"
Cohesion: 0.15
Nodes (17): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+9 more)

### Community 119 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

### Community 123 - "ApiResult"
Cohesion: 0.09
Nodes (22): server-only, GET(), POST(), POST(), { authenticateAdminMock, applyCatalogPricingMock }, GET(), db, AdminResourceDeleteModalProps (+14 more)

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 126 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 129 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "orders.tsx"
Cohesion: 0.10
Nodes (22): metadata, getOrders(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps (+14 more)

### Community 131 - "checkout-summary.test.tsx"
Cohesion: 0.24
Nodes (11): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, DeliveryMethod (+3 more)

### Community 137 - "orders/route.ts"
Cohesion: 0.70
Nodes (4): authenticate(), GET(), POST(), getOrders()

### Community 142 - "@tanstack/react-query"
Cohesion: 0.09
Nodes (14): @tanstack/react-query, getAccords(), getActiveBanners(), getPerfumes(), GetPerfumesParams, getTags(), getActiveVibes(), useAccords() (+6 more)

## Knowledge Gaps
- **601 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+596 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 667 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin/components/index.ts`, `lucide-react`, `framer-motion`, `isPrismaError`, `orders.tsx`, `similar-accords.tsx`, `banners/actions.ts`, `procurement/types.ts`, `@tanstack/react-query`, `package.json`, `experience.tsx`, `longevities/actions.ts`, `procurement/actions.ts`, `tags/actions.ts`, `procurement-manager.tsx`, `order-card.tsx`, `types/index.ts`, `sillages/actions.ts`, `api/procurement.ts`, `admin/types.ts`, `reviews/actions.ts`, `blog/[slug]/page.tsx`, `designers/actions.ts`, `supplies/actions.ts`, `react`, `rating-summary.tsx`, `orders/actions.ts`, `accords/actions.ts`, `home.tsx`, `decants/actions.ts`, `note-perfumes.tsx`, `use-posts.ts`, `pricing-calculator/types.ts`, `formatDate`, `feelings/actions.ts`, `seasons/actions.ts`, `database.ts`, `perfumes/schema.ts`, `ApiResult`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `constants/index.ts`, `admin/components/index.ts`, `lucide-react`, `checkout-summary.test.tsx`, `framer-motion`, `orders.tsx`, `similar-accords.tsx`, `admin-auth.ts`, `checkout.tsx`, `filter-sheet.tsx`, `api/auth.ts`, `top-bar.tsx`, `checkout/types.ts`, `package.json`, `cart.tsx`, `@prisma/client`, `auth/components/index.ts`, `@tanstack/react-query`, `experience.tsx`, `rating.tsx`, `slider.tsx`, `image-upload.tsx`, `procurement-manager.tsx`, `order-card.tsx`, `vitest`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `reviews/actions.ts`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `perfume-box.tsx`, `admin-sidebar-components.test.tsx`, `rating-summary.tsx`, `checkout.test.tsx`, `perfume-detail-sections.test.tsx`, `home.tsx`, `add-to-cart.tsx`, `note-perfumes.tsx`, `discount-code-form.tsx`, `pricing-calculator/types.ts`, `app/layout.tsx`, `formatDate`, `useAuth`, `breadcrumbs.tsx`, `useFavorites`, `like-button.tsx`, `perfume.tsx`, `star-rating.tsx`, `use-debounce.ts`, `cart-item.tsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `constants/index.ts`, `admin/components/index.ts`, `orders.tsx`, `checkout-summary.test.tsx`, `framer-motion`, `isPrismaError`, `similar-accords.tsx`, `admin-auth.ts`, `filter-sheet.tsx`, `top-bar.tsx`, `api/auth.ts`, `reviews.ts`, `procurement/types.ts`, `checkout/types.ts`, `package.json`, `cart.tsx`, `@prisma/client`, `auth/components/index.ts`, `@tanstack/react-query`, `experience.tsx`, `rating.tsx`, `procurement/actions.ts`, `slider.tsx`, `image-upload.tsx`, `api/procurement.ts`, `procurement/schema.ts`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `designers/actions.ts`, `supplies/actions.ts`, `perfume-box.tsx`, `react`, `admin-sidebar-components.test.tsx`, `rating-summary.tsx`, `checkout.test.tsx`, `format-price.ts`, `orders/actions.ts`, `perfume-detail-sections.test.tsx`, `home.tsx`, `decants/actions.ts`, `add-to-cart.tsx`, `note-perfumes.tsx`, `discount-code-form.tsx`, `pricing-calculator/types.ts`, `designers/schema.ts`, `app/layout.tsx`, `formatDate`, `admin-perfume-form-modal.test.tsx`, `useAuth`, `admin-perfumes-table.test.tsx`, `breadcrumbs.tsx`, `useFavorites`, `authenticateAdmin`, `perfumes/schema.ts`, `avatar.tsx`, `like-button.tsx`, `perfume.tsx`, `auth-cookie.ts`, `star-rating.tsx`, `ApiResult`, `cart-item.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _601 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `constants/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12100840336134454 - nodes in this community are weakly interconnected._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06553128470936691 - nodes in this community are weakly interconnected._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.04955570745044429 - nodes in this community are weakly interconnected._