# Graph Report - aura  (2026-12-31)

## Corpus Check
- 690 files · ~2,334,372 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2364 nodes · 6730 edges · 142 communities (126 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1d01e4e9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- account-components.test.tsx
- orders/actions.ts
- cn
- framer-motion
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout/types.ts
- banners/actions.ts
- admin-perfumes-table.tsx
- @tanstack/react-query
- categories-filter.tsx
- pricing-calculator/schema.ts
- package.json
- cart.tsx
- perfumes/[id]/route.ts
- react
- dependencies
- experience.tsx
- longevities/actions.ts
- perfumes/page.tsx
- tags/actions.ts
- zod
- admin-catalog-form-modals.test.tsx
- admin-perfume-form-modal.tsx
- bottom-nav.tsx
- vitest
- blog/actions.ts
- sillages/actions.ts
- ROUTES
- note-perfumes.tsx
- compilerOptions
- devDependencies
- lucide-react
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- perfumes/actions.ts
- blog/[slug]/opengraph-image.tsx
- accords.ts
- Aura
- image-upload.tsx
- format-price.ts
- use-banners.ts
- supplies/actions.ts
- Estrategia SEO de Aura
- next
- @prisma/client
- constants/index.ts
- review-card.tsx
- seed.ts
- favorites/actions.ts
- decants/actions.ts
- table-pagination.tsx
- perfumes/route.ts
- rating-summary.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- perfume.tsx
- breadcrumbs.tsx
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- formatPrice
- Graphify Knowledge Graph Rules
- Auth Module (JWT)
- actions.ts DB Layer
- Dont-Like Feeling Vote Icon
- Heavy Sillage Vote Icon
- Next.js Logo
- Community Votes (UserVote)
- admin/types.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- use-posts.ts
- cart-button.tsx
- authenticateAdmin
- checkout.tsx
- supply-image.tsx
- formatDate
- isPrismaError
- pricing-calculator/types.ts
- home.tsx
- blog/[slug]/page.tsx
- server-only
- admin-navbar-components.test.tsx
- auth/components/index.ts
- useAuth
- admin-orders-table.tsx
- seasons/actions.ts
- designers/actions.ts
- app/layout.tsx
- reviews/actions.ts
- database.ts
- useFavorites
- perfume/[slug]/page.tsx
- decant-drafts.ts
- parsePaginationParams
- import-perfumes.ts
- perfumes/schema.ts
- admin-resource-manager.tsx
- admin-coupon-form-modal.tsx
- perfume-detail-sections.test.tsx
- auth/actions.ts
- admin-bulk-delete.ts
- calculate-pricing.ts
- app-layout.tsx
- checkout.test.tsx
- admin/components/index.ts
- perfumes/types.ts
- cart-item.tsx
- top-bar.tsx
- find-your-vibe.test.tsx
- notes/[id]/route.ts
- shared/components/index.ts
- config.ts
- order-card.test.tsx
- notes/page.tsx
- constants/perfumes.ts
- use-tags.ts
- use-vibes.ts
- add-to-cart.test.tsx
- size-selector.test.tsx
- size-badge.tsx
- app/opengraph-image.tsx
- star-rating.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 199 edges
2. `vitest` - 132 edges
3. `@testing-library/react` - 99 edges
4. `@prisma/client` - 91 edges
5. `lucide-react` - 82 edges
6. `@testing-library/user-event` - 74 edges
7. `authenticateAdmin()` - 67 edges
8. `isPrismaError()` - 67 edges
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

## Communities (142 total, 13 thin omitted)

### Community 0 - "account-components.test.tsx"
Cohesion: 0.14
Nodes (17): metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, SOCIAL_URLS (+9 more)

### Community 1 - "orders/actions.ts"
Cohesion: 0.06
Nodes (50): AdminCouponsPage(), DELETE(), GET(), POST(), POST(), authenticate(), GET(), POST() (+42 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (31): @boxicons/react, class-variance-authority, date-fns, react-day-picker, SizeOption(), SizeOptionProps, Avatar(), AvatarProps (+23 more)

### Community 3 - "framer-motion"
Cohesion: 0.16
Nodes (13): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+5 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.51
Nodes (5): create(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, update(), getNoteImagePath(), normalizeNoteName()

### Community 5 - "ui/index.ts"
Cohesion: 0.12
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.23
Nodes (9): AccordBarProps, Accords(), AccordsProps, PerfumeAccordData, SimilarAccords(), SimilarAccordsProps, accord, perfume (+1 more)

### Community 7 - "verifyToken"
Cohesion: 0.13
Nodes (27): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+19 more)

### Community 8 - "checkout/types.ts"
Cohesion: 0.21
Nodes (15): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+7 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "admin-perfumes-table.tsx"
Cohesion: 0.10
Nodes (23): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES (+15 more)

### Community 11 - "@tanstack/react-query"
Cohesion: 0.17
Nodes (20): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), ReviewCard(), ReviewForm(), ReviewFormProps (+12 more)

### Community 12 - "categories-filter.tsx"
Cohesion: 0.27
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 13 - "pricing-calculator/schema.ts"
Cohesion: 0.11
Nodes (17): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_MAX_CALCULATOR_VALUE, PRICING_MAX_CATALOG_PRICE, applyCatalogPrices(), getPricingCalculatorData(), useApplyPricing(), ApplyCatalogPricingInput (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (32): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+24 more)

### Community 15 - "cart.tsx"
Cohesion: 0.15
Nodes (16): CartAuraPlusCard(), Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps (+8 more)

### Community 16 - "perfumes/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, perfume (+1 more)

### Community 17 - "react"
Cohesion: 0.15
Nodes (12): react, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps (+4 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 21 - "perfumes/page.tsx"
Cohesion: 0.24
Nodes (12): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminSuppliesPage(), toAdminOrderRows(), toAdminPerfumeRows(), toAdminOrderOptions(), toAdminSupplyMovementRows() (+4 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "zod"
Cohesion: 0.22
Nodes (7): zod, AddCartItemInput, AddCartItemSchema, CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 24 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.14
Nodes (20): createDesigner(), updateDesigner(), createNote(), deleteNote(), deleteNotes(), updateNote(), success, AdminDesignerFormModal() (+12 more)

### Community 25 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (20): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes (+12 more)

### Community 26 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 27 - "vitest"
Cohesion: 0.08
Nodes (21): @testing-library/react, @testing-library/user-event, vitest, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, { deletePerfumeMock }, perfume, orders, { pathname, push } (+13 more)

### Community 28 - "blog/actions.ts"
Cohesion: 0.11
Nodes (22): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), PageProps (+14 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "ROUTES"
Cohesion: 0.16
Nodes (16): ROUTES, completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem() (+8 more)

### Community 31 - "note-perfumes.tsx"
Cohesion: 0.15
Nodes (12): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps, assignment, note (+4 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.05
Nodes (43): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+35 more)

### Community 34 - "lucide-react"
Cohesion: 0.16
Nodes (21): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+13 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "perfumes/actions.ts"
Cohesion: 0.21
Nodes (10): ExplorerPage(), PageProps, HomePage(), revalidate, getHomePageData(), CATEGORY_MODEL_MAP, getBestSellingCards(), getCards() (+2 more)

### Community 39 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 40 - "accords.ts"
Cohesion: 0.16
Nodes (15): createAccord(), deleteAccord(), deleteAccords(), getAccords(), updateAccord(), createResource(), requestResource(), updateResource() (+7 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "format-price.ts"
Cohesion: 0.20
Nodes (7): DEFAULT_CURRENCY, DEFAULT_LOCALE, META_DESCRIPTION_MAX_LENGTH, SITE_URL, FormatPriceOptions, PriceValue, createMetaDescription()

### Community 45 - "supplies/actions.ts"
Cohesion: 0.11
Nodes (29): GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE(), GET() (+21 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "next"
Cohesion: 0.18
Nodes (8): nextConfig, next, metadata, generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), getSimilarAccordCards()

### Community 48 - "@prisma/client"
Cohesion: 0.15
Nodes (23): @prisma/client, createSupply(), deleteSupplies(), deleteSupply(), registerSupplyMovement(), updateSupply(), AdminSuppliesManager(), AdminSuppliesManagerProps (+15 more)

### Community 49 - "constants/index.ts"
Cohesion: 0.16
Nodes (18): API_ROUTES, getAuthHeaders(), deleteResource(), deleteResources(), requestDelete(), fetchMock, deleteDecant(), deleteDecants() (+10 more)

### Community 50 - "review-card.tsx"
Cohesion: 0.18
Nodes (13): HelpfulButton(), HelpfulButtonProps, ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, ReviewSortMenu(), ReviewSortMenuProps (+5 more)

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (18): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+10 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "decants/actions.ts"
Cohesion: 0.11
Nodes (22): AdminDecantsPage(), createDecant(), updateDecant(), decant, perfume, {
  refreshMock,
  toastSuccessMock,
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
}, AdminDecantFormModal(), AdminDecantFormModalProps (+14 more)

### Community 54 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 55 - "perfumes/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock }, create(), getAll(), removeMany(), { deleteManyMock, revalidatePathMock }

### Community 56 - "rating-summary.tsx"
Cohesion: 0.12
Nodes (14): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+6 more)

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
Cohesion: 0.18
Nodes (16): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+8 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.15
Nodes (16): Explorer(), ExplorerProps, HomePageData, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+8 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.19
Nodes (13): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+5 more)

### Community 65 - "breadcrumbs.tsx"
Cohesion: 0.40
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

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

### Community 71 - "formatPrice"
Cohesion: 0.14
Nodes (22): ApplyDecant, PricingApplyDialog(), PricingApplyDialogProps, PricingBottleResult(), PricingBottleResultProps, PricingCalculator(), PricingComparison(), PricingComparisonProps (+14 more)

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

### Community 79 - "admin/types.ts"
Cohesion: 0.18
Nodes (19): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+11 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 90 - "cart-button.tsx"
Cohesion: 0.16
Nodes (16): zustand, getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants (+8 more)

### Community 91 - "authenticateAdmin"
Cohesion: 0.13
Nodes (18): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT(), RouteParams (+10 more)

### Community 92 - "checkout.tsx"
Cohesion: 0.12
Nodes (24): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, ContactForm(), ContactFormProps, DeliveryMethodSelector() (+16 more)

### Community 93 - "supply-image.tsx"
Cohesion: 0.18
Nodes (9): SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, createSlug(), SupplyImage(), SupplyImageProps (+1 more)

### Community 95 - "formatDate"
Cohesion: 0.19
Nodes (12): post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+4 more)

### Community 96 - "isPrismaError"
Cohesion: 0.24
Nodes (12): DELETE(), GET(), PUT(), RouteParams, isPrismaError(), getOne(), remove(), update() (+4 more)

### Community 97 - "pricing-calculator/types.ts"
Cohesion: 0.17
Nodes (16): PRICING_DEFAULT_SUPPLY_QUANTITY, PricingCalculatorProps, PricingCostForm(), PricingCostFormProps, PricingSuppliesField(), PricingSuppliesFieldProps, PricingCalculationResult, PricingCalculationSnapshot (+8 more)

### Community 98 - "home.tsx"
Cohesion: 0.22
Nodes (10): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), HomeProps, post (+2 more)

### Community 99 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 100 - "server-only"
Cohesion: 0.12
Nodes (18): server-only, web-push, authenticate(), DELETE(), GET(), db, configureWebPush(), ensureConfigured() (+10 more)

### Community 101 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (11): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar() (+3 more)

### Community 102 - "auth/components/index.ts"
Cohesion: 0.15
Nodes (9): metadata, AdminGuard(), { authState, replace }, AuthGuard(), { authState, push }, GuestGuard(), { authState, push }, Login() (+1 more)

### Community 103 - "useAuth"
Cohesion: 0.12
Nodes (16): createOrder(), getOrders(), authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth (+8 more)

### Community 104 - "admin-orders-table.tsx"
Cohesion: 0.18
Nodes (13): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+5 more)

### Community 105 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 106 - "designers/actions.ts"
Cohesion: 0.12
Nodes (23): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+15 more)

### Community 107 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 108 - "reviews/actions.ts"
Cohesion: 0.13
Nodes (25): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, authenticate() (+17 more)

### Community 109 - "database.ts"
Cohesion: 0.10
Nodes (38): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+30 more)

### Community 110 - "useFavorites"
Cohesion: 0.26
Nodes (8): metadata, addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, Favorites(), useFavorites()

### Community 111 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

### Community 112 - "decant-drafts.ts"
Cohesion: 0.24
Nodes (12): PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING, PRICING_DEFAULT_HYBRID_DECANT_BOTTLES, PRICING_DEFAULT_HYBRID_FULL_BOTTLES (+4 more)

### Community 113 - "parsePaginationParams"
Cohesion: 0.13
Nodes (23): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+15 more)

### Community 114 - "import-perfumes.ts"
Cohesion: 0.25
Nodes (11): @prisma/adapter-pg, findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), CreatePerfumeSchema (+3 more)

### Community 115 - "perfumes/schema.ts"
Cohesion: 0.15
Nodes (12): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumesSchema (+4 more)

### Community 116 - "admin-resource-manager.tsx"
Cohesion: 0.13
Nodes (16): deleteCoupon(), deleteCoupons(), AdminCouponsManager(), columns, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, columns, columns, items (+8 more)

### Community 117 - "admin-coupon-form-modal.tsx"
Cohesion: 0.26
Nodes (8): createCoupon(), updateCoupon(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminFormSelect(), AdminFormSelectProps, options, getOptionalNumber()

### Community 118 - "perfume-detail-sections.test.tsx"
Cohesion: 0.21
Nodes (8): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges(), CollapsibleSection()

### Community 119 - "auth/actions.ts"
Cohesion: 0.11
Nodes (24): react-hot-toast, AdminLayout(), metadata, GET(), GET(), POST(), { loginMock }, POST() (+16 more)

### Community 120 - "admin-bulk-delete.ts"
Cohesion: 0.15
Nodes (16): DELETE(), GET(), POST(), DELETE(), GET(), POST(), handleAdminBulkDelete(), RemoveMany (+8 more)

### Community 121 - "calculate-pricing.ts"
Cohesion: 0.53
Nodes (9): buildProductResult(), buildScenario(), calculatePricing(), getMarginPercentage(), getRoiPercentage(), getSellableUnits(), getSuggestedPrice(), roundPricingValue() (+1 more)

### Community 122 - "app-layout.tsx"
Cohesion: 0.29
Nodes (4): AppLayout(), { layoutState }, Header(), MENU_ITEMS

### Community 123 - "checkout.test.tsx"
Cohesion: 0.25
Nodes (5): metadata, Checkout(), item, { replace, createOrder, cartState, orderState }, user

### Community 124 - "admin/components/index.ts"
Cohesion: 0.36
Nodes (5): deletePerfume(), AdminBrand(), AdminBrandProps, AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps

### Community 125 - "perfumes/types.ts"
Cohesion: 0.43
Nodes (3): AdminPerfume, PerfumeWithAccords, rankAccordMatches()

### Community 126 - "cart-item.tsx"
Cohesion: 0.39
Nodes (5): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps

### Community 127 - "top-bar.tsx"
Cohesion: 0.21
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 128 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 129 - "notes/[id]/route.ts"
Cohesion: 0.38
Nodes (6): DELETE(), GET(), PUT(), RouteParams, getOne(), remove()

### Community 130 - "shared/components/index.ts"
Cohesion: 0.11
Nodes (24): OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge() (+16 more)

### Community 131 - "config.ts"
Cohesion: 0.33
Nodes (5): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER

### Community 133 - "notes/page.tsx"
Cohesion: 0.50
Nodes (4): AdminNotesPage(), AdminNotesManager(), toAdminNoteRows(), getAdminList()

### Community 134 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 137 - "add-to-cart.test.tsx"
Cohesion: 0.50
Nodes (3): AddToCart(), { addItem }, PERFUME

### Community 140 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

## Knowledge Gaps
- **565 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+560 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 626 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `account-components.test.tsx`, `orders/actions.ts`, `find-your-vibe.test.tsx`, `framer-motion`, `shared/components/index.ts`, `ui/index.ts`, `similar-accords.tsx`, `cn`, `checkout/types.ts`, `admin-perfumes-table.tsx`, `@tanstack/react-query`, `categories-filter.tsx`, `size-badge.tsx`, `package.json`, `cart.tsx`, `star-rating.tsx`, `experience.tsx`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `bottom-nav.tsx`, `vitest`, `blog/actions.ts`, `ROUTES`, `note-perfumes.tsx`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `perfumes/actions.ts`, `accords.ts`, `image-upload.tsx`, `next`, `@prisma/client`, `review-card.tsx`, `decants/actions.ts`, `table-pagination.tsx`, `rating-summary.tsx`, `PerfumeCard`, `perfume.tsx`, `breadcrumbs.tsx`, `formatPrice`, `admin/types.ts`, `cart-button.tsx`, `checkout.tsx`, `supply-image.tsx`, `formatDate`, `pricing-calculator/types.ts`, `home.tsx`, `blog/[slug]/page.tsx`, `admin-navbar-components.test.tsx`, `auth/components/index.ts`, `useAuth`, `admin-orders-table.tsx`, `app/layout.tsx`, `useFavorites`, `perfume/[slug]/page.tsx`, `admin-resource-manager.tsx`, `admin-coupon-form-modal.tsx`, `perfume-detail-sections.test.tsx`, `auth/actions.ts`, `app-layout.tsx`, `checkout.test.tsx`, `admin/components/index.ts`, `cart-item.tsx`, `top-bar.tsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `find-your-vibe.test.tsx`, `orders/actions.ts`, `shared/components/index.ts`, `framer-motion`, `notes/actions.ts`, `order-card.test.tsx`, `constants/perfumes.ts`, `use-tags.ts`, `use-vibes.ts`, `similar-accords.tsx`, `admin-perfumes-table.tsx`, `banners/actions.ts`, `verifyToken`, `categories-filter.tsx`, `package.json`, `@tanstack/react-query`, `experience.tsx`, `longevities/actions.ts`, `tags/actions.ts`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `blog/actions.ts`, `sillages/actions.ts`, `note-perfumes.tsx`, `perfumes/actions.ts`, `accords.ts`, `use-banners.ts`, `supplies/actions.ts`, `constants/index.ts`, `seed.ts`, `decants/actions.ts`, `accords/actions.ts`, `PerfumeCard`, `admin/types.ts`, `use-posts.ts`, `formatDate`, `isPrismaError`, `pricing-calculator/types.ts`, `home.tsx`, `blog/[slug]/page.tsx`, `server-only`, `admin-orders-table.tsx`, `seasons/actions.ts`, `designers/actions.ts`, `reviews/actions.ts`, `database.ts`, `import-perfumes.ts`, `perfumes/schema.ts`, `admin-resource-manager.tsx`, `auth/actions.ts`, `perfumes/types.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `account-components.test.tsx`, `orders/actions.ts`, `find-your-vibe.test.tsx`, `framer-motion`, `notes/actions.ts`, `order-card.test.tsx`, `similar-accords.tsx`, `ui/index.ts`, `checkout/types.ts`, `add-to-cart.test.tsx`, `admin-perfumes-table.tsx`, `size-selector.test.tsx`, `categories-filter.tsx`, `cn`, `package.json`, `cart.tsx`, `perfumes/[id]/route.ts`, `react`, `size-badge.tsx`, `experience.tsx`, `star-rating.tsx`, `admin-catalog-form-modals.test.tsx`, `admin-perfume-form-modal.tsx`, `bottom-nav.tsx`, `ROUTES`, `note-perfumes.tsx`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `perfumes/actions.ts`, `image-upload.tsx`, `format-price.ts`, `supplies/actions.ts`, `@prisma/client`, `constants/index.ts`, `review-card.tsx`, `decants/actions.ts`, `table-pagination.tsx`, `perfumes/route.ts`, `rating-summary.tsx`, `PerfumeCard`, `perfume.tsx`, `breadcrumbs.tsx`, `admin/types.ts`, `cart-button.tsx`, `authenticateAdmin`, `checkout.tsx`, `supply-image.tsx`, `formatDate`, `home.tsx`, `admin-navbar-components.test.tsx`, `auth/components/index.ts`, `useAuth`, `designers/actions.ts`, `app/layout.tsx`, `perfume/[slug]/page.tsx`, `parsePaginationParams`, `import-perfumes.ts`, `perfumes/schema.ts`, `admin-resource-manager.tsx`, `admin-coupon-form-modal.tsx`, `perfume-detail-sections.test.tsx`, `auth/actions.ts`, `admin-bulk-delete.ts`, `calculate-pricing.ts`, `app-layout.tsx`, `checkout.test.tsx`, `perfumes/types.ts`, `cart-item.tsx`, `top-bar.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _565 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `account-components.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `orders/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06233538191395961 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07246376811594203 - nodes in this community are weakly interconnected._