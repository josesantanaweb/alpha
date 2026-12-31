# Graph Report - aura  (2026-12-31)

## Corpus Check
- 689 files · ~2,191,820 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2355 nodes · 6690 edges · 130 communities (119 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e326ad3c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- constants/index.ts
- coupons.ts
- cn
- framer-motion
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/[id]/route.ts
- admin-perfumes-table.tsx
- reviews/actions.ts
- categories-filter.tsx
- shared/components/index.ts
- package.json
- cart.tsx
- perfumes/[id]/route.ts
- perfume-box.tsx
- dependencies
- experience.tsx
- zod
- cart-item.tsx
- tags/[id]/route.ts
- admin/types.ts
- admin-coupon-form-modal.tsx
- admin-perfume-form-modal.tsx
- bottom-nav.tsx
- vitest
- @prisma/client
- sillages/[id]/route.ts
- api/auth.ts
- perfumes/types.ts
- compilerOptions
- devDependencies
- lucide-react
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- posts/[id]/route.ts
- pricing-calculator/actions.ts
- accords.ts
- Aura
- image-upload.tsx
- orders/actions.ts
- ROUTES
- supplies/actions.ts
- Estrategia SEO de Aura
- next
- admin-supply-form-modal.tsx
- notes.ts
- rating-summary.test.tsx
- seed.ts
- favorites/actions.ts
- orders/route.ts
- table-pagination.tsx
- blog/[slug]/opengraph-image.tsx
- rating-summary.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- perfumes/route.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- perfume.tsx
- admin/layout.tsx
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- Button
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
- use-posts.ts
- discount-code-form.tsx
- scripts
- checkout-summary.test.tsx
- supply-image.tsx
- formatDate
- feelings/[id]/route.ts
- unsubscribe/route.ts
- home.tsx
- blog/[slug]/page.tsx
- web-push.ts
- designers/[id]/route.ts
- format-price.ts
- useAuth
- useFavorites
- seasons/[id]/route.ts
- authenticateAdmin
- app/layout.tsx
- reviews/route.ts
- database.ts
- react
- perfume/[slug]/page.tsx
- perfume-detail-sections.test.tsx
- parsePaginationParams
- designers.ts
- vibes/schema.ts
- admin-resource-manager.tsx
- generate-icons.mjs
- eslint.config.mjs
- google/route.ts
- isPrismaError
- perfumes/[id]/vote/route.ts
- longevities/[id]/route.ts
- top-bar.tsx
- find-your-vibe.test.tsx
- auth-cookie.ts
- orders.tsx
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

## Communities (130 total, 8 thin omitted)

### Community 0 - "constants/index.ts"
Cohesion: 0.17
Nodes (16): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, SOCIAL_URLS, logout() (+8 more)

### Community 1 - "coupons.ts"
Cohesion: 0.12
Nodes (20): deleteCoupon(), deleteCoupons(), validateCouponCode(), AdminCouponsManager(), columns, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, ApplyCouponInput, ApplyCouponSchema (+12 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (34): @boxicons/react, class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, PaymentNotice() (+26 more)

### Community 3 - "framer-motion"
Cohesion: 0.18
Nodes (13): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+5 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.14
Nodes (21): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), generateMetadata() (+13 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (21): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+13 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.18
Nodes (19): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+11 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.11
Nodes (20): metadata, Checkout(), item, { replace, createOrder, cartState, orderState }, user, ContactForm(), ContactFormProps, DeliveryMethodSelector() (+12 more)

### Community 9 - "banners/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 10 - "admin-perfumes-table.tsx"
Cohesion: 0.08
Nodes (29): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_NOTE_OPTIONS_LIMIT, ADMIN_ORDER_STATUSES (+21 more)

### Community 11 - "reviews/actions.ts"
Cohesion: 0.15
Nodes (22): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), userSelect, ReviewForm(), ReviewFormProps (+14 more)

### Community 12 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 13 - "shared/components/index.ts"
Cohesion: 0.06
Nodes (69): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+61 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (26): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+18 more)

### Community 15 - "cart.tsx"
Cohesion: 0.11
Nodes (21): AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartDrawer(), CartHeader() (+13 more)

### Community 16 - "perfumes/[id]/route.ts"
Cohesion: 0.25
Nodes (9): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, perfume (+1 more)

### Community 17 - "perfume-box.tsx"
Cohesion: 0.24
Nodes (8): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, Rating(), RatingProps

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "zod"
Cohesion: 0.05
Nodes (33): zod, CreateBannerInput, CreateBannerSchema, UpdateBannerInput, UpdateBannerSchema, CreatePostInput, CreatePostSchema, CreatePostSchemaBase (+25 more)

### Community 21 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 22 - "tags/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 23 - "admin/types.ts"
Cohesion: 0.12
Nodes (26): clsx, AdminAccordsPage(), AdminDesignersPage(), getAdminList(), AdminAccordsManager(), AdminBrand(), AdminBrandProps, AdminDesignersManager() (+18 more)

### Community 24 - "admin-coupon-form-modal.tsx"
Cohesion: 0.16
Nodes (24): createAccord(), updateAccord(), createCoupon(), updateCoupon(), createDecant(), updateDecant(), createDesigner(), updateDesigner() (+16 more)

### Community 25 - "admin-perfume-form-modal.tsx"
Cohesion: 0.14
Nodes (19): createPerfume(), updatePerfume(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors, { createPerfumeMock, updatePerfumeMock }, designers, notes (+11 more)

### Community 26 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 27 - "vitest"
Cohesion: 0.10
Nodes (15): @testing-library/react, @testing-library/user-event, vitest, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, { deletePerfumeMock }, perfume, { pathname, push }, submenu (+7 more)

### Community 28 - "@prisma/client"
Cohesion: 0.13
Nodes (24): @prisma/client, server-only, GET(), GET(), db, UserWithoutPassword, getActive(), GetPostsParams (+16 more)

### Community 29 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "api/auth.ts"
Cohesion: 0.12
Nodes (19): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), AuthInitializer(), GuestGuard() (+11 more)

### Community 31 - "perfumes/types.ts"
Cohesion: 0.23
Nodes (8): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, PerfumeWithAccords, rankAccordMatches()

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.12
Nodes (29): lucide-react, ADMIN_LOW_STOCK_THRESHOLD, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps (+21 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "posts/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 39 - "pricing-calculator/actions.ts"
Cohesion: 0.27
Nodes (5): POST(), { authenticateAdminMock, applyCatalogPricingMock }, applyCatalogPricing(), CatalogPricingError, { dbMock, revalidatePathMock, tx }

### Community 40 - "accords.ts"
Cohesion: 0.29
Nodes (6): getAccords(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput, UpdateAccordSchema

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.13
Nodes (15): cloudinary, POST(), UploadedImage, uploadImage(), ACCEPTED_FILE_TYPES, ImageUpload(), ImageUploadProps, { uploadImageMock, createObjectURLMock, revokeObjectURLMock } (+7 more)

### Community 43 - "orders/actions.ts"
Cohesion: 0.12
Nodes (16): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER, CouponCodeSchema, CURRENCY_MAP, DELIVERY_METHOD_MAP (+8 more)

### Community 44 - "ROUTES"
Cohesion: 0.15
Nodes (8): API_ROUTES, ROUTES, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), useTags(), useVibes()

### Community 45 - "supplies/actions.ts"
Cohesion: 0.06
Nodes (43): AdminDecantsPage(), AdminNotesPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), AdminSuppliesPage(), GET(), POST() (+35 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "next"
Cohesion: 0.15
Nodes (7): nextConfig, next, metadata, revalidate, sitemap(), getSitemapEntries(), getSitemapEntries()

### Community 48 - "admin-supply-form-modal.tsx"
Cohesion: 0.13
Nodes (27): createSupply(), registerSupplyMovement(), updateSupply(), AdminFormSelect(), AdminFormSelectProps, options, AdminSuppliesManagerProps, AdminSupplyFormModal() (+19 more)

### Community 49 - "notes.ts"
Cohesion: 0.18
Nodes (12): getAuthHeaders(), createResource(), requestDelete(), requestResource(), fetchMock, updateResource(), updateNote(), CreateNoteInput (+4 more)

### Community 50 - "rating-summary.test.tsx"
Cohesion: 0.27
Nodes (4): response, QueryProvider(), QueryProviderProps, reviewFixture

### Community 51 - "seed.ts"
Cohesion: 0.05
Nodes (45): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+37 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "orders/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), createOrder(), getOrders(), InvalidCouponError

### Community 54 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 55 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 56 - "rating-summary.tsx"
Cohesion: 0.10
Nodes (27): getReviews(), HelpfulButton(), HelpfulButtonProps, RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps (+19 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "perfumes/route.ts"
Cohesion: 0.12
Nodes (22): DELETE(), GET(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+14 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.17
Nodes (15): HomePageData, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards(), GENDERS, PerfumeBoxProps (+7 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.14
Nodes (18): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+10 more)

### Community 65 - "admin/layout.tsx"
Cohesion: 0.18
Nodes (12): react-hot-toast, AdminLayout(), metadata, ADMIN_SUCCESS_MESSAGE_DURATION_MS, AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps (+4 more)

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

### Community 71 - "Button"
Cohesion: 0.21
Nodes (8): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps, Button, ButtonProps, buttonVariants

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
Cohesion: 0.29
Nodes (12): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps, VesPaymentOptions(), VesPaymentOptionsProps (+4 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 90 - "discount-code-form.tsx"
Cohesion: 0.12
Nodes (18): zustand, addCartItem(), getCart(), CartWithItems, DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, GuestCartStore (+10 more)

### Community 91 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 92 - "checkout-summary.test.tsx"
Cohesion: 0.24
Nodes (10): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, OrderSuccessModal() (+2 more)

### Community 93 - "supply-image.tsx"
Cohesion: 0.15
Nodes (10): SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, CreateDesignerSchema, createSlug(), SupplyImage(), SupplyImageProps (+2 more)

### Community 95 - "formatDate"
Cohesion: 0.14
Nodes (15): BlogPage(), PageProps, columns, post, { push }, BlogDetail(), BlogDetailProps, BlogList() (+7 more)

### Community 96 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 97 - "unsubscribe/route.ts"
Cohesion: 0.36
Nodes (6): authenticate(), DELETE(), unsubscribeUser(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema

### Community 98 - "home.tsx"
Cohesion: 0.16
Nodes (14): HomePage(), revalidate, getHomePageData(), AuraPlus(), ITEMS, Blog(), BlogProps, Designers (+6 more)

### Community 99 - "blog/[slug]/page.tsx"
Cohesion: 0.26
Nodes (10): BlogPostPage(), generateMetadata(), getPost, PageProps, getBlogPostingJsonLd(), getPostBreadcrumbJsonLd(), getPostMetaDescription(), JsonLd() (+2 more)

### Community 100 - "web-push.ts"
Cohesion: 0.32
Nodes (6): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), notifyAdminsOnNewOrder()

### Community 101 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 102 - "format-price.ts"
Cohesion: 0.28
Nodes (6): DEFAULT_CURRENCY, DEFAULT_LOCALE, getCouponValidationError(), FormatPriceOptions, formatUsd(), PriceValue

### Community 103 - "useAuth"
Cohesion: 0.12
Nodes (16): metadata, authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, AuthGuard(), AuthState (+8 more)

### Community 104 - "useFavorites"
Cohesion: 0.17
Nodes (11): ExplorerPage(), PageProps, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike } (+3 more)

### Community 105 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "authenticateAdmin"
Cohesion: 0.13
Nodes (27): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT() (+19 more)

### Community 107 - "app/layout.tsx"
Cohesion: 0.19
Nodes (10): lato, metadata, RootLayout(), viewport, META_DESCRIPTION_MAX_LENGTH, SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME (+2 more)

### Community 108 - "reviews/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), SORT_VALUES, getByPerfume(), getUserReview()

### Community 109 - "database.ts"
Cohesion: 0.11
Nodes (34): @playwright/test, @testcontainers/postgresql, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_BOTTLE_PRICE, E2E_DECANT_ML, E2E_DECANT_PRICE, E2E_PORT (+26 more)

### Community 110 - "react"
Cohesion: 0.14
Nodes (9): react, metadata, FavoriteButton(), FavoriteButtonProps, Favorites(), EmptyState(), EmptyStateProps, { push } (+1 more)

### Community 111 - "perfume/[slug]/page.tsx"
Cohesion: 0.35
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+2 more)

### Community 112 - "perfume-detail-sections.test.tsx"
Cohesion: 0.16
Nodes (9): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges(), CollapsibleSection() (+1 more)

### Community 113 - "parsePaginationParams"
Cohesion: 0.10
Nodes (31): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+23 more)

### Community 114 - "designers.ts"
Cohesion: 0.38
Nodes (5): CreateDesignerInput, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, UpdateDesignerSchema

### Community 115 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 116 - "admin-resource-manager.tsx"
Cohesion: 0.07
Nodes (34): deleteAccord(), deleteAccords(), deleteResource(), deleteResources(), deleteDecant(), deleteDecants(), deleteDesigner(), deleteDesigners() (+26 more)

### Community 117 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 120 - "isPrismaError"
Cohesion: 0.21
Nodes (16): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), isPrismaError() (+8 more)

### Community 121 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 123 - "longevities/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 127 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 128 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 129 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

### Community 130 - "orders.tsx"
Cohesion: 0.08
Nodes (31): metadata, createOrder(), getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem (+23 more)

### Community 136 - "reviews/[id]/route.ts"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, create() (+5 more)

### Community 140 - "app/opengraph-image.tsx"
Cohesion: 0.53
Nodes (3): alt, contentType, size

### Community 141 - "admin-orders-table.tsx"
Cohesion: 0.19
Nodes (12): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), features, getCellPadding(), getHeaderPadding() (+4 more)

## Knowledge Gaps
- **565 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+560 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 626 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `constants/index.ts`, `coupons.ts`, `cn`, `find-your-vibe.test.tsx`, `notes/actions.ts`, `framer-motion`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `admin-perfumes-table.tsx`, `reviews/actions.ts`, `categories-filter.tsx`, `admin-orders-table.tsx`, `package.json`, `cart.tsx`, `shared/components/index.ts`, `perfume-box.tsx`, `experience.tsx`, `cart-item.tsx`, `admin/types.ts`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `bottom-nav.tsx`, `vitest`, `api/auth.ts`, `perfumes/types.ts`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `image-upload.tsx`, `admin-supply-form-modal.tsx`, `rating-summary.test.tsx`, `table-pagination.tsx`, `rating-summary.tsx`, `PerfumeCard`, `perfume.tsx`, `admin/layout.tsx`, `Button`, `checkout/types.ts`, `discount-code-form.tsx`, `checkout-summary.test.tsx`, `supply-image.tsx`, `formatDate`, `home.tsx`, `blog/[slug]/page.tsx`, `useAuth`, `useFavorites`, `app/layout.tsx`, `perfume/[slug]/page.tsx`, `perfume-detail-sections.test.tsx`, `admin-resource-manager.tsx`, `top-bar.tsx`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `find-your-vibe.test.tsx`, `coupons.ts`, `orders.tsx`, `framer-motion`, `notes/actions.ts`, `similar-accords.tsx`, `admin-perfumes-table.tsx`, `reviews/actions.ts`, `categories-filter.tsx`, `admin-orders-table.tsx`, `package.json`, `shared/components/index.ts`, `experience.tsx`, `admin/types.ts`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `vitest`, `perfumes/types.ts`, `accords.ts`, `orders/actions.ts`, `ROUTES`, `supplies/actions.ts`, `admin-supply-form-modal.tsx`, `notes.ts`, `seed.ts`, `PerfumeCard`, `use-posts.ts`, `formatDate`, `home.tsx`, `useFavorites`, `app/layout.tsx`, `database.ts`, `designers.ts`, `admin-resource-manager.tsx`, `isPrismaError`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `constants/index.ts`, `auth-cookie.ts`, `coupons.ts`, `find-your-vibe.test.tsx`, `framer-motion`, `notes/actions.ts`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `admin-perfumes-table.tsx`, `cn`, `categories-filter.tsx`, `admin-orders-table.tsx`, `package.json`, `cart.tsx`, `perfumes/[id]/route.ts`, `perfume-box.tsx`, `shared/components/index.ts`, `experience.tsx`, `cart-item.tsx`, `admin/types.ts`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `bottom-nav.tsx`, `@prisma/client`, `api/auth.ts`, `perfumes/types.ts`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `pricing-calculator/actions.ts`, `image-upload.tsx`, `supplies/actions.ts`, `admin-supply-form-modal.tsx`, `notes.ts`, `rating-summary.test.tsx`, `seed.ts`, `table-pagination.tsx`, `rating-summary.tsx`, `perfumes/route.ts`, `PerfumeCard`, `perfume.tsx`, `admin/layout.tsx`, `Button`, `checkout/types.ts`, `discount-code-form.tsx`, `checkout-summary.test.tsx`, `supply-image.tsx`, `formatDate`, `home.tsx`, `blog/[slug]/page.tsx`, `format-price.ts`, `useAuth`, `useFavorites`, `app/layout.tsx`, `react`, `perfume/[slug]/page.tsx`, `perfume-detail-sections.test.tsx`, `parsePaginationParams`, `admin-resource-manager.tsx`, `isPrismaError`, `top-bar.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _565 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `coupons.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12298387096774194 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06775510204081632 - nodes in this community are weakly interconnected._
- **Should `notes/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._