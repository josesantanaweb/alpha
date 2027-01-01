# Graph Report - aura  (2026-12-31)

## Corpus Check
- 727 files · ~2,349,860 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2514 nodes · 7219 edges · 143 communities (129 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9623fc9d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-sidebar-components.test.tsx
- admin-coupons-manager.tsx
- admin/components/index.ts
- slider-home.tsx
- notes/actions.ts
- designers/actions.ts
- constants/index.ts
- verifyToken
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews/types.ts
- procurement/types.ts
- payment-components.test.tsx
- package.json
- cart.tsx
- perfumes/actions.ts
- auth/components/index.ts
- dependencies
- experience.tsx
- longevities/actions.ts
- catalogItem
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- cn
- shared/components/index.ts
- vitest
- server-only
- sillages/actions.ts
- types/index.ts
- procurement/actions.ts
- compilerOptions
- devDependencies
- lucide-react
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- review-form.tsx
- ui/index.ts
- perfume/[slug]/page.tsx
- Aura
- procurement/route.ts
- blog/[slug]/page.tsx
- PaginationParams
- authenticateAdmin
- Estrategia SEO de Aura
- react
- admin-auth.ts
- discount-code-form.tsx
- review-card.tsx
- update
- favorites/actions.ts
- config.ts
- format-price.ts
- coupons/actions.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- perfumes/types.ts
- decants/actions.ts
- coupons/schema.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- [id]/page.tsx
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
- cart-checkout-panel.tsx
- pricing-calculator.tsx
- formatDate
- app/layout.tsx
- categories-filter.tsx
- feelings/actions.ts
- @prisma/client
- admin-orders-table.tsx
- rating-summary.tsx
- order-card.tsx
- next
- zod
- useAuth
- perfumes/schema.ts
- seasons/actions.ts
- home.tsx
- app/opengraph-image.tsx
- isPrismaError
- database.ts
- framer-motion
- perfumes/page.tsx
- find-your-vibe.test.tsx
- parsePaginationParams
- seed.ts
- bottom-nav.tsx
- home/actions.ts
- perfumes/[id]/route.ts
- use-cart.ts
- auth/actions.ts
- perfume/[slug]/opengraph-image.tsx
- perfume-detail-sections.test.tsx
- apply/route.ts
- db.ts
- generate-icons.mjs
- admin/layout.tsx
- cart-item.tsx
- auth/store.ts
- admin-perfume-form-modal.test.tsx
- top-bar.tsx
- orders.tsx
- checkout-summary.test.tsx
- admin-perfumes-table.test.tsx
- use-tags.ts
- Checkout
- eslint.config.mjs
- table-pagination.tsx
- orders/actions.ts
- size-badge.tsx
- updateStatus
- constants/procurement.ts
- @tanstack/react-query
- slider.tsx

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

## Communities (143 total, 11 thin omitted)

### Community 0 - "admin-sidebar-components.test.tsx"
Cohesion: 0.06
Nodes (44): clsx, metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ADMIN_NOTIFICATIONS (+36 more)

### Community 1 - "admin-coupons-manager.tsx"
Cohesion: 0.09
Nodes (22): deleteCoupon(), deleteCoupons(), deleteDecant(), deleteDecants(), deleteNote(), deleteNotes(), AdminAccordsManager(), decant (+14 more)

### Community 2 - "admin/components/index.ts"
Cohesion: 0.09
Nodes (33): react-hot-toast, ADMIN_ALL_FILTER_VALUE, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_PAGE_SIZE_OPTIONS, deletePerfume(), deletePerfumes(), AdminBrand(), AdminBrandProps (+25 more)

### Community 3 - "slider-home.tsx"
Cohesion: 0.29
Nodes (7): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHome(), SliderHomeProps, slideVariants

### Community 4 - "notes/actions.ts"
Cohesion: 0.12
Nodes (24): AdminNotesPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+16 more)

### Community 5 - "designers/actions.ts"
Cohesion: 0.05
Nodes (49): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+41 more)

### Community 6 - "constants/index.ts"
Cohesion: 0.13
Nodes (13): metadata, ROUTES, AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, SimilarAccords(), SimilarAccordsProps (+5 more)

### Community 7 - "verifyToken"
Cohesion: 0.12
Nodes (30): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+22 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.22
Nodes (15): ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, SHIPPING_CARRIERS, ShippingAddressForm(), ShippingAddressFormProps, CheckoutFormData (+7 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.17
Nodes (15): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), LoginContent(), Register(), RegisterContent() (+7 more)

### Community 11 - "reviews/types.ts"
Cohesion: 0.24
Nodes (12): deleteReview(), voteReview(), reviewsKeys, useDeleteReview(), useReviews(), useVoteReview(), VoteVariables, GetReviewsData (+4 more)

### Community 12 - "procurement/types.ts"
Cohesion: 0.17
Nodes (14): AdminProcurementPage(), ADMIN_DESIGNER_OPTIONS_LIMIT, PurchaseOrderWithRelations, PurchaseStatus, PurchaseStatusLabel, PurchaseTotals, baseItem, ItemWithRelations (+6 more)

### Community 13 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (25): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+17 more)

### Community 15 - "cart.tsx"
Cohesion: 0.13
Nodes (18): AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartDrawer(), CartHeader() (+10 more)

### Community 16 - "perfumes/actions.ts"
Cohesion: 0.13
Nodes (16): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), CATEGORY_MODEL_MAP, create(), createPerfumeRecord(), getSimilarAccordCards() (+8 more)

### Community 17 - "auth/components/index.ts"
Cohesion: 0.20
Nodes (7): initialize(), AdminGuard(), { authState, replace }, AuthInitializer(), GuestGuard(), { authState, push }, Login()

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 21 - "catalogItem"
Cohesion: 0.19
Nodes (9): POST(), RouteParams, POST(), RouteParams, catalogItem(), ProcurementActionError, receive(), revalidateInventory() (+1 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 24 - "Plan de Compras y Abastecimiento"
Cohesion: 0.13
Nodes (14): API, Decisión de arquitectura, Estado, Fase 3 pendiente, Flujo de estados, Incorporación al catálogo, Interfaz administrativa, Modelo de datos (+6 more)

### Community 25 - "cn"
Cohesion: 0.09
Nodes (45): createPerfume(), updatePerfume(), catalogPurchaseItem(), createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder() (+37 more)

### Community 26 - "shared/components/index.ts"
Cohesion: 0.13
Nodes (31): createAccord(), updateAccord(), createCoupon(), updateCoupon(), createResource(), updateResource(), createDecant(), updateDecant() (+23 more)

### Community 27 - "vitest"
Cohesion: 0.08
Nodes (20): @testing-library/react, @testing-library/user-event, vitest, options, { pathname, push }, submenu, { authState, push }, { setCartDrawerOpen } (+12 more)

### Community 28 - "server-only"
Cohesion: 0.12
Nodes (21): server-only, DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage() (+13 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "types/index.ts"
Cohesion: 0.15
Nodes (15): API_ROUTES, deleteAccord(), deleteAccords(), getAuthHeaders(), deleteResource(), deleteResources(), requestDelete(), requestResource() (+7 more)

### Community 31 - "procurement/actions.ts"
Cohesion: 0.11
Nodes (20): purchaseOrderInclude, toItemCreateData(), CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum, DeletePurchaseOrdersSchema (+12 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.12
Nodes (29): lucide-react, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES, SUPPLY_HISTORY_LIMIT (+21 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.22
Nodes (9): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard() (+1 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "review-form.tsx"
Cohesion: 0.22
Nodes (9): createReview(), updateReview(), ReviewForm(), ReviewFormProps, useCreateReview(), useUpdateReview(), ReviewWithUser, StarRating() (+1 more)

### Community 39 - "ui/index.ts"
Cohesion: 0.07
Nodes (27): @boxicons/react, class-variance-authority, date-fns, react-day-picker, tailwind-merge, EmptyStateProps, Avatar(), AvatarProps (+19 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.31
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "procurement/route.ts"
Cohesion: 0.47
Nodes (8): DELETE(), GET(), POST(), unauthorized(), actionError(), create(), getAdminList(), removeMany()

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.45
Nodes (8): BlogPostPage(), generateMetadata(), getPost, PageProps, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription(), getAbsoluteUrl()

### Community 44 - "PaginationParams"
Cohesion: 0.40
Nodes (4): GetDesignersParams, ApiError, ApiSuccess, PaginationParams

### Community 45 - "authenticateAdmin"
Cohesion: 0.10
Nodes (34): AdminSuppliesPage(), GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE() (+26 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "react"
Cohesion: 0.16
Nodes (11): react, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, LikeButton() (+3 more)

### Community 48 - "admin-auth.ts"
Cohesion: 0.14
Nodes (17): DELETE(), GET(), POST(), DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock }, handleAdminBulkDelete() (+9 more)

### Community 49 - "discount-code-form.tsx"
Cohesion: 0.18
Nodes (14): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, useCartStore, useValidateCoupon(), ApplyCouponInput, CreateCouponSchema, CouponData (+6 more)

### Community 50 - "review-card.tsx"
Cohesion: 0.18
Nodes (14): HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, ReviewSortMenu() (+6 more)

### Community 51 - "update"
Cohesion: 0.38
Nodes (9): DELETE(), GET(), PUT(), RouteParams, unauthorized(), getById(), remove(), revalidateProcurement() (+1 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "config.ts"
Cohesion: 0.29
Nodes (6): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER

### Community 54 - "format-price.ts"
Cohesion: 0.21
Nodes (7): DEFAULT_CURRENCY, DEFAULT_LOCALE, META_DESCRIPTION_MAX_LENGTH, SITE_URL, FormatPriceOptions, PriceValue, createMetaDescription()

### Community 55 - "coupons/actions.ts"
Cohesion: 0.17
Nodes (19): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.15
Nodes (15): BOTTLE_ML, getDecantImagePath(), Perfume(), PerfumeProps, SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector() (+7 more)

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

### Community 63 - "perfumes/types.ts"
Cohesion: 0.12
Nodes (22): HomeProps, NewPerfumesProps, NotePerfumes(), NotePerfumesProps, assignment, note, BestSellers(), BestSellersProps (+14 more)

### Community 64 - "decants/actions.ts"
Cohesion: 0.12
Nodes (23): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+15 more)

### Community 65 - "coupons/schema.ts"
Cohesion: 0.12
Nodes (15): createOrder(), useCreateOrder(), ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, DiscountTypeEnum, UpdateCouponInput (+7 more)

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

### Community 71 - "[id]/page.tsx"
Cohesion: 0.22
Nodes (8): ExplorerPage(), PageProps, generateMetadata(), getNote, NotePerfumesPage(), PageProps, Explorer(), getCards()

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

### Community 90 - "cart-checkout-panel.tsx"
Cohesion: 0.22
Nodes (7): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, CartProgress(), CartProgressProps, OrderSummary(), OrderSummaryProps

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.05
Nodes (70): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+62 more)

### Community 92 - "formatDate"
Cohesion: 0.19
Nodes (12): post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+4 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.27
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 97 - "@prisma/client"
Cohesion: 0.11
Nodes (37): @prisma/client, createSupply(), deleteSupplies(), deleteSupply(), registerSupplyMovement(), updateSupply(), AdminFormSelect(), AdminFormSelectProps (+29 more)

### Community 98 - "admin-orders-table.tsx"
Cohesion: 0.16
Nodes (14): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+6 more)

### Community 99 - "rating-summary.tsx"
Cohesion: 0.16
Nodes (11): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+3 more)

### Community 100 - "order-card.tsx"
Cohesion: 0.22
Nodes (11): OrderCard(), OrderCardProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps, STATUS_CLASSES (+3 more)

### Community 101 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 102 - "zod"
Cohesion: 0.22
Nodes (7): zod, AddCartItemInput, AddCartItemSchema, CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 103 - "useAuth"
Cohesion: 0.30
Nodes (8): authHeaders(), subscribePush(), unsubscribePush(), useAuth, NotificationManager(), getVapidPublicKey(), usePushSubscription, urlBase64ToUint8Array()

### Community 104 - "perfumes/schema.ts"
Cohesion: 0.10
Nodes (26): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS (+18 more)

### Community 105 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 106 - "home.tsx"
Cohesion: 0.28
Nodes (8): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post, NewPerfumes()

### Community 107 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 108 - "isPrismaError"
Cohesion: 0.16
Nodes (23): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+15 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (40): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+32 more)

### Community 110 - "framer-motion"
Cohesion: 0.20
Nodes (12): framer-motion, addFavorite(), getFavorites(), removeFavorite(), ExplorerProps, FavoriteButton(), FavoriteButtonProps, Favorites() (+4 more)

### Community 111 - "perfumes/page.tsx"
Cohesion: 0.33
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), getMetrics()

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 114 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "home/actions.ts"
Cohesion: 0.29
Nodes (7): GET(), HomePage(), revalidate, getHomePageData(), HomePageData, getBestSellingCards(), getActive()

### Community 117 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 118 - "use-cart.ts"
Cohesion: 0.15
Nodes (15): zustand, addCartItem(), getCart(), useCart(), GuestCartStore, CartData, CartProduct, GuestCartItem (+7 more)

### Community 119 - "auth/actions.ts"
Cohesion: 0.14
Nodes (19): GET(), GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE (+11 more)

### Community 120 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.48
Nodes (5): alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 121 - "perfume-detail-sections.test.tsx"
Cohesion: 0.18
Nodes (9): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges(), CollapsibleSection() (+1 more)

### Community 122 - "apply/route.ts"
Cohesion: 0.47
Nodes (3): POST(), { authenticateAdminMock, applyCatalogPricingMock }, applyCatalogPricing()

### Community 123 - "db.ts"
Cohesion: 0.13
Nodes (16): @prisma/adapter-pg, web-push, authenticate(), DELETE(), db, configureWebPush(), ensureConfigured(), PushSubscriptionDto (+8 more)

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 125 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS

### Community 126 - "cart-item.tsx"
Cohesion: 0.39
Nodes (5): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps

### Community 127 - "auth/store.ts"
Cohesion: 0.15
Nodes (9): {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, User, item, { replace, createOrder, cartState, orderState }, user, admin (+1 more)

### Community 128 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers, notes, perfume

### Community 129 - "top-bar.tsx"
Cohesion: 0.21
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 130 - "orders.tsx"
Cohesion: 0.10
Nodes (19): metadata, getOrders(), OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps, TRACKING_STEPS (+11 more)

### Community 131 - "checkout-summary.test.tsx"
Cohesion: 0.24
Nodes (9): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, OrderSuccessModal() (+1 more)

### Community 132 - "admin-perfumes-table.test.tsx"
Cohesion: 0.40
Nodes (3): { deletePerfumesMock, refreshMock, toastSuccessMock, updatePerfumeMock }, designers, perfume

### Community 136 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 137 - "orders/actions.ts"
Cohesion: 0.27
Nodes (10): authenticate(), GET(), POST(), createOrder(), CURRENCY_MAP, DELIVERY_METHOD_MAP, getOrders(), InvalidCouponError (+2 more)

### Community 139 - "updateStatus"
Cohesion: 0.67
Nodes (3): POST(), RouteParams, updateStatus()

### Community 140 - "constants/procurement.ts"
Cohesion: 0.50
Nodes (3): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX

### Community 142 - "@tanstack/react-query"
Cohesion: 0.14
Nodes (9): @tanstack/react-query, getAccords(), getActiveBanners(), getActiveVibes(), useAccords(), useBanners(), QueryProvider(), QueryProviderProps (+1 more)

## Knowledge Gaps
- **602 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+597 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 668 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@prisma/client` connect `@prisma/client` to `admin-coupons-manager.tsx`, `admin/components/index.ts`, `slider-home.tsx`, `notes/actions.ts`, `use-tags.ts`, `constants/index.ts`, `verifyToken`, `designers/actions.ts`, `banners/actions.ts`, `orders/actions.ts`, `orders.tsx`, `procurement/types.ts`, `reviews/types.ts`, `package.json`, `@tanstack/react-query`, `perfumes/actions.ts`, `experience.tsx`, `longevities/actions.ts`, `catalogItem`, `tags/actions.ts`, `cn`, `shared/components/index.ts`, `vitest`, `server-only`, `sillages/actions.ts`, `types/index.ts`, `procurement/actions.ts`, `lucide-react`, `blog/[slug]/page.tsx`, `authenticateAdmin`, `discount-code-form.tsx`, `accords/actions.ts`, `perfumes/types.ts`, `decants/actions.ts`, `use-posts.ts`, `pricing-calculator.tsx`, `formatDate`, `categories-filter.tsx`, `feelings/actions.ts`, `admin-orders-table.tsx`, `order-card.tsx`, `perfumes/schema.ts`, `seasons/actions.ts`, `home.tsx`, `isPrismaError`, `database.ts`, `find-your-vibe.test.tsx`, `seed.ts`, `home/actions.ts`, `auth/actions.ts`, `db.ts`?**
  _High betweenness centrality (0.177) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `admin-sidebar-components.test.tsx`, `admin-coupons-manager.tsx`, `admin/components/index.ts`, `checkout-summary.test.tsx`, `slider-home.tsx`, `orders.tsx`, `Checkout`, `constants/index.ts`, `checkout.tsx`, `designers/actions.ts`, `api/auth.ts`, `top-bar.tsx`, `table-pagination.tsx`, `payment-components.test.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `auth/components/index.ts`, `@tanstack/react-query`, `experience.tsx`, `slider.tsx`, `image-upload.tsx`, `cn`, `shared/components/index.ts`, `vitest`, `server-only`, `types/index.ts`, `lucide-react`, `blog/[slug]/opengraph-image.tsx`, `review-form.tsx`, `ui/index.ts`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `discount-code-form.tsx`, `review-card.tsx`, `size-badge.tsx`, `perfume.tsx`, `perfumes/types.ts`, `[id]/page.tsx`, `cart-checkout-panel.tsx`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `@prisma/client`, `admin-orders-table.tsx`, `rating-summary.tsx`, `order-card.tsx`, `useAuth`, `home.tsx`, `framer-motion`, `find-your-vibe.test.tsx`, `bottom-nav.tsx`, `use-cart.ts`, `perfume-detail-sections.test.tsx`, `admin/layout.tsx`, `cart-item.tsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `admin-sidebar-components.test.tsx`, `admin-coupons-manager.tsx`, `admin/components/index.ts`, `admin-perfume-form-modal.test.tsx`, `admin-perfumes-table.test.tsx`, `checkout-summary.test.tsx`, `constants/index.ts`, `designers/actions.ts`, `checkout.tsx`, `notes/actions.ts`, `api/auth.ts`, `orders.tsx`, `procurement/types.ts`, `payment-components.test.tsx`, `package.json`, `cart.tsx`, `perfumes/actions.ts`, `auth/components/index.ts`, `top-bar.tsx`, `experience.tsx`, `@tanstack/react-query`, `catalogItem`, `slider.tsx`, `image-upload.tsx`, `shared/components/index.ts`, `types/index.ts`, `procurement/actions.ts`, `lucide-react`, `blog/[slug]/opengraph-image.tsx`, `ui/index.ts`, `perfume/[slug]/page.tsx`, `table-pagination.tsx`, `authenticateAdmin`, `react`, `admin-auth.ts`, `discount-code-form.tsx`, `review-card.tsx`, `format-price.ts`, `size-badge.tsx`, `perfume.tsx`, `perfumes/types.ts`, `decants/actions.ts`, `cart-checkout-panel.tsx`, `pricing-calculator.tsx`, `formatDate`, `app/layout.tsx`, `categories-filter.tsx`, `@prisma/client`, `admin-orders-table.tsx`, `rating-summary.tsx`, `order-card.tsx`, `perfumes/schema.ts`, `home.tsx`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `bottom-nav.tsx`, `use-cart.ts`, `auth/actions.ts`, `perfume-detail-sections.test.tsx`, `apply/route.ts`, `admin/layout.tsx`, `cart-item.tsx`, `auth/store.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _602 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-sidebar-components.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.061457418788410885 - nodes in this community are weakly interconnected._
- **Should `admin-coupons-manager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08602150537634409 - nodes in this community are weakly interconnected._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08527131782945736 - nodes in this community are weakly interconnected._