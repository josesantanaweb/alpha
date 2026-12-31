# Graph Report - aura  (2026-12-30)

## Corpus Check
- 653 files · ~1,982,957 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2217 nodes · 6249 edges · 136 communities (122 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b07a49eb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vitest
- orders/actions.ts
- @testing-library/react
- framer-motion
- notes/actions.ts
- ui/index.ts
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- admin-perfumes-table.tsx
- admin/components/index.ts
- parsePaginationParams
- add-to-cart.tsx
- package.json
- cart.tsx
- perfumes/route.ts
- home.tsx
- dependencies
- experience.tsx
- seasons/actions.ts
- notes/[id]/route.ts
- tags/actions.ts
- admin-sidebar-components.test.tsx
- admin-coupon-form-modal.tsx
- admin-perfume-form-modal.tsx
- perfumes/actions.ts
- SearchInput
- designers/actions.ts
- sillages/actions.ts
- api/auth.ts
- note-perfumes.tsx
- compilerOptions
- devDependencies
- lucide-react
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- blog/actions.ts
- @testing-library/user-event
- perfumes/schema.ts
- Aura
- image-upload.tsx
- categories-filter.tsx
- constants/index.ts
- supplies/actions.ts
- Estrategia SEO de Aura
- next
- @prisma/client
- reviews/route.ts
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- normalizeNoteName
- reviews/actions.ts
- authenticateAdmin
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- perfume.tsx
- shared/components/index.ts
- Cart Module
- Orders Module
- Dior Brand Logo
- Aura Logo (SVG)
- Longevity Community Vote Scale
- generate-icons.mjs
- Graphify Knowledge Graph Rules
- Auth Module (JWT)
- actions.ts DB Layer
- Dont-Like Feeling Vote Icon
- Heavy Sillage Vote Icon
- Next.js Logo
- Community Votes (UserVote)
- payment-components.test.tsx
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- react
- run.ts
- table-pagination.tsx
- auth/components/index.ts
- zod
- formatDate
- feelings/actions.ts
- server-only
- decants/route.ts
- blog/[slug]/page.tsx
- bottom-nav.tsx
- import-perfumes.ts
- format-price.ts
- perfume-detail-sections.test.tsx
- useFavorites
- admin.ts
- admin-bulk-delete.ts
- app/layout.tsx
- admin-orders-table.tsx
- database.ts
- Button
- perfume/[slug]/page.tsx
- perfume-box.tsx
- isPrismaError
- find-your-vibe.test.tsx
- eslint.config.mjs
- types/index.ts
- blog/[slug]/opengraph-image.tsx
- admin-navbar-components.test.tsx
- use-posts.ts
- decants/[id]/route.ts
- perfumes/[id]/route.ts
- constants/perfumes.ts
- longevities/actions.ts
- cart-item.tsx
- admin/layout.tsx
- app/opengraph-image.tsx
- breadcrumbs.tsx
- use-banners.ts
- auth/actions.ts
- orders.tsx
- use-perfume-query.ts
- use-tags.ts
- use-vibes.ts
- Checkout
- notes/page.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 191 edges
2. `vitest` - 126 edges
3. `@testing-library/react` - 98 edges
4. `@prisma/client` - 89 edges
5. `lucide-react` - 75 edges
6. `@testing-library/user-event` - 73 edges
7. `isPrismaError()` - 67 edges
8. `authenticateAdmin()` - 64 edges
9. `cn()` - 64 edges
10. `useAuth` - 54 edges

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

## Communities (136 total, 11 thin omitted)

### Community 0 - "vitest"
Cohesion: 0.11
Nodes (21): vitest, authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), { authState, replace }, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState (+13 more)

### Community 1 - "orders/actions.ts"
Cohesion: 0.13
Nodes (20): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, { validateCouponCodeMock }, useValidateCoupon(), CouponData, DiscountType, calculateCouponDiscount() (+12 more)

### Community 2 - "@testing-library/react"
Cohesion: 0.07
Nodes (29): class-variance-authority, date-fns, react-day-picker, @testing-library/react, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, Avatar() (+21 more)

### Community 3 - "framer-motion"
Cohesion: 0.18
Nodes (13): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+5 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.21
Nodes (12): DELETE(), GET(), POST(), create(), getAll(), removeMany(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, CreateNoteInput (+4 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (21): getDesigners(), useDesigners(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS, FilterPrice() (+13 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.09
Nodes (35): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET(), authenticate() (+27 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.13
Nodes (25): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, ContactForm(), ContactFormProps, DeliveryMethodSelector() (+17 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.16
Nodes (17): GET(), DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create() (+9 more)

### Community 10 - "admin-perfumes-table.tsx"
Cohesion: 0.11
Nodes (20): react-hot-toast, @tanstack/react-table, deletePerfume(), deletePerfumes(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume (+12 more)

### Community 11 - "admin/components/index.ts"
Cohesion: 0.09
Nodes (21): AdminDecantsPage(), AdminAccordsManager(), columns, AdminBrand(), AdminBrandProps, decant, perfume, {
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
} (+13 more)

### Community 12 - "parsePaginationParams"
Cohesion: 0.16
Nodes (19): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+11 more)

### Community 13 - "add-to-cart.tsx"
Cohesion: 0.19
Nodes (13): zustand, createOrder(), GuestCartStore, useCartStore, CartData, CartProduct, GuestCartItem, useCreateOrder() (+5 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (27): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jose (+19 more)

### Community 15 - "cart.tsx"
Cohesion: 0.10
Nodes (23): getCart(), AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Cart() (+15 more)

### Community 16 - "perfumes/route.ts"
Cohesion: 0.21
Nodes (10): DELETE(), GET(), POST(), { authenticateAdminMock, createMock, removeManyMock }, create(), getAll(), removeMany(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} (+2 more)

### Community 17 - "home.tsx"
Cohesion: 0.24
Nodes (9): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post, { push } (+1 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 21 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "admin-sidebar-components.test.tsx"
Cohesion: 0.14
Nodes (21): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+13 more)

### Community 24 - "admin-coupon-form-modal.tsx"
Cohesion: 0.17
Nodes (23): createAccord(), updateAccord(), createCoupon(), updateCoupon(), createDesigner(), updateDesigner(), createNote(), updateNote() (+15 more)

### Community 25 - "admin-perfume-form-modal.tsx"
Cohesion: 0.12
Nodes (23): getAuthHeaders(), createPerfume(), updatePerfume(), UploadedImage, uploadImage(), AdminPerfumeFormModal(), AdminPerfumeFormModalProps, FormErrors (+15 more)

### Community 26 - "perfumes/actions.ts"
Cohesion: 0.16
Nodes (13): ExplorerPage(), PageProps, HomePage(), revalidate, getHomePageData(), CATEGORY_MODEL_MAP, getBestSellingCards(), getCards() (+5 more)

### Community 27 - "SearchInput"
Cohesion: 0.47
Nodes (4): @boxicons/react, InputProps, SearchInput(), SearchInputProps

### Community 28 - "designers/actions.ts"
Cohesion: 0.13
Nodes (17): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, getAdminList(), getOne(), remove() (+9 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 30 - "api/auth.ts"
Cohesion: 0.20
Nodes (14): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), RegisterContent() (+6 more)

### Community 31 - "note-perfumes.tsx"
Cohesion: 0.15
Nodes (12): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps, assignment, note (+4 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.16
Nodes (24): lucide-react, AdminDashboard(), AdminDashboardProps, order, perfume, AdminDashboardMetricCard(), AdminDashboardMetricCardProps, AdminInventoryAlerts() (+16 more)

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
Cohesion: 0.13
Nodes (18): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreatePostInput (+10 more)

### Community 39 - "@testing-library/user-event"
Cohesion: 0.13
Nodes (12): @testing-library/user-event, ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, { uploadImageMock, createObjectURLMock, revokeObjectURLMock } (+4 more)

### Community 40 - "perfumes/schema.ts"
Cohesion: 0.15
Nodes (12): perfume, CreatePerfumeInput, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeInput, ImportPerfumesSchema (+4 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.27
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "constants/index.ts"
Cohesion: 0.13
Nodes (21): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE (+13 more)

### Community 45 - "supplies/actions.ts"
Cohesion: 0.10
Nodes (30): AdminSuppliesPage(), GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, GET() (+22 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "next"
Cohesion: 0.12
Nodes (8): nextConfig, next, metadata, metadata, metadata, metadata, AuthGuard(), { authState, push }

### Community 48 - "@prisma/client"
Cohesion: 0.16
Nodes (23): @prisma/client, createSupply(), deleteSupply(), registerSupplyMovement(), updateSupply(), AdminFormSelect(), AdminFormSelectProps, options (+15 more)

### Community 49 - "reviews/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), GET(), POST(), SORT_VALUES, create(), getByPerfume(), getUserReview()

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.31
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), getMetrics()

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "normalizeNoteName"
Cohesion: 0.53
Nodes (3): main(), getNoteImagePath(), normalizeNoteName()

### Community 55 - "reviews/actions.ts"
Cohesion: 0.05
Nodes (55): @tanstack/react-query, getAccords(), createReview(), deleteReview(), getReviews(), updateReview(), voteReview(), useAccords() (+47 more)

### Community 56 - "authenticateAdmin"
Cohesion: 0.19
Nodes (19): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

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
Cohesion: 0.15
Nodes (19): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+11 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.17
Nodes (15): HomePageData, HomeProps, NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+7 more)

### Community 64 - "perfume.tsx"
Cohesion: 0.15
Nodes (17): BOTTLE_ML, DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct(), getDecantImagePath(), Perfume() (+9 more)

### Community 65 - "shared/components/index.ts"
Cohesion: 0.14
Nodes (14): deleteCoupon(), deleteCoupons(), AdminCouponsManager(), columns, {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, columns, items, { refresh, toastSuccess } (+6 more)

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

### Community 71 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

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

### Community 79 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "react"
Cohesion: 0.12
Nodes (10): react, CollapsibleSection(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }, Rating(), RatingProps (+2 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 92 - "auth/components/index.ts"
Cohesion: 0.25
Nodes (6): initialize(), AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 93 - "zod"
Cohesion: 0.09
Nodes (19): zod, ApplyCouponInput, ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, CreateCouponSchema, DiscountTypeEnum (+11 more)

### Community 95 - "formatDate"
Cohesion: 0.14
Nodes (15): BlogPage(), PageProps, RELATIVE_DATE_THRESHOLD_DAYS, post, { push }, BlogDetail(), BlogDetailProps, BlogList() (+7 more)

### Community 96 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 97 - "server-only"
Cohesion: 0.17
Nodes (11): server-only, web-push, GET(), db, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification() (+3 more)

### Community 98 - "decants/route.ts"
Cohesion: 0.29
Nodes (8): DELETE(), GET(), POST(), create(), getAll(), removeMany(), { createMock, revalidatePathMock, updateMock }, decant

### Community 99 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 100 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 101 - "import-perfumes.ts"
Cohesion: 0.27
Nodes (10): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), CreatePerfumeSchema, ImportPerfumeSchema (+2 more)

### Community 102 - "format-price.ts"
Cohesion: 0.20
Nodes (7): DEFAULT_CURRENCY, DEFAULT_LOCALE, META_DESCRIPTION_MAX_LENGTH, SITE_URL, FormatPriceOptions, PriceValue, createMetaDescription()

### Community 103 - "perfume-detail-sections.test.tsx"
Cohesion: 0.24
Nodes (7): AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, BADGES, TrustBadges()

### Community 104 - "useFavorites"
Cohesion: 0.17
Nodes (12): addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike }, FavoriteButton(), FavoriteButtonProps (+4 more)

### Community 105 - "admin.ts"
Cohesion: 0.15
Nodes (12): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+4 more)

### Community 106 - "admin-bulk-delete.ts"
Cohesion: 0.27
Nodes (9): DELETE(), GET(), POST(), handleAdminBulkDelete(), RemoveMany, BulkDeleteSchema, create(), getAll() (+1 more)

### Community 107 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.14
Nodes (14): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features, getCellPadding() (+6 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 110 - "Button"
Cohesion: 0.20
Nodes (8): CartAuraPlusCard(), CartCheckoutPanel(), CartCheckoutPanelProps, OrderSummary(), OrderSummaryProps, Button, ButtonProps, buttonVariants

### Community 111 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

### Community 112 - "perfume-box.tsx"
Cohesion: 0.35
Nodes (6): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 113 - "isPrismaError"
Cohesion: 0.24
Nodes (13): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, isPrismaError() (+5 more)

### Community 114 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 116 - "types/index.ts"
Cohesion: 0.16
Nodes (24): API_ROUTES, deleteAccord(), deleteAccords(), createResource(), deleteResource(), deleteResources(), requestDelete(), requestResource() (+16 more)

### Community 117 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 118 - "admin-navbar-components.test.tsx"
Cohesion: 0.36
Nodes (6): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin

### Community 119 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 120 - "decants/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 121 - "perfumes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 122 - "constants/perfumes.ts"
Cohesion: 0.40
Nodes (4): NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT

### Community 123 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 124 - "cart-item.tsx"
Cohesion: 0.39
Nodes (5): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps

### Community 125 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 126 - "app/opengraph-image.tsx"
Cohesion: 0.43
Nodes (4): alt, contentType, size, SITE_NAME

### Community 127 - "breadcrumbs.tsx"
Cohesion: 0.40
Nodes (3): BreadcrumbItem, Breadcrumbs(), BreadcrumbsProps

### Community 129 - "auth/actions.ts"
Cohesion: 0.14
Nodes (20): GET(), GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE (+12 more)

### Community 130 - "orders.tsx"
Cohesion: 0.10
Nodes (29): getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+21 more)

### Community 131 - "use-perfume-query.ts"
Cohesion: 0.50
Nodes (3): getPerfumes(), GetPerfumesParams, usePerfumes()

### Community 142 - "notes/page.tsx"
Cohesion: 0.67
Nodes (3): AdminNotesPage(), toAdminNoteRows(), getAdminList()

## Knowledge Gaps
- **549 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+544 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 608 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `vitest`, `orders/actions.ts`, `@testing-library/react`, `framer-motion`, `orders.tsx`, `ui/index.ts`, `similar-accords.tsx`, `Checkout`, `checkout.tsx`, `admin-perfumes-table.tsx`, `admin/components/index.ts`, `add-to-cart.tsx`, `package.json`, `cart.tsx`, `home.tsx`, `experience.tsx`, `admin-sidebar-components.test.tsx`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `perfumes/actions.ts`, `SearchInput`, `api/auth.ts`, `note-perfumes.tsx`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `@testing-library/user-event`, `image-upload.tsx`, `categories-filter.tsx`, `constants/index.ts`, `next`, `@prisma/client`, `reviews/actions.ts`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `payment-components.test.tsx`, `table-pagination.tsx`, `auth/components/index.ts`, `formatDate`, `blog/[slug]/page.tsx`, `bottom-nav.tsx`, `perfume-detail-sections.test.tsx`, `useFavorites`, `app/layout.tsx`, `admin-orders-table.tsx`, `Button`, `perfume/[slug]/page.tsx`, `perfume-box.tsx`, `find-your-vibe.test.tsx`, `admin-navbar-components.test.tsx`, `cart-item.tsx`, `admin/layout.tsx`, `breadcrumbs.tsx`?**
  _High betweenness centrality (0.192) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `use-banners.ts`, `auth/actions.ts`, `orders/actions.ts`, `framer-motion`, `use-tags.ts`, `use-vibes.ts`, `similar-accords.tsx`, `verifyToken`, `notes/actions.ts`, `banners/actions.ts`, `admin-perfumes-table.tsx`, `admin/components/index.ts`, `package.json`, `orders.tsx`, `home.tsx`, `experience.tsx`, `seasons/actions.ts`, `tags/actions.ts`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `perfumes/actions.ts`, `designers/actions.ts`, `sillages/actions.ts`, `note-perfumes.tsx`, `blog/actions.ts`, `perfumes/schema.ts`, `categories-filter.tsx`, `supplies/actions.ts`, `seed.ts`, `reviews/actions.ts`, `accords/actions.ts`, `PerfumeCard`, `formatDate`, `feelings/actions.ts`, `server-only`, `blog/[slug]/page.tsx`, `import-perfumes.ts`, `admin.ts`, `admin-orders-table.tsx`, `database.ts`, `find-your-vibe.test.tsx`, `types/index.ts`, `use-posts.ts`, `constants/perfumes.ts`, `longevities/actions.ts`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `auth/actions.ts`, `@testing-library/react`, `orders/actions.ts`, `framer-motion`, `notes/actions.ts`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `ui/index.ts`, `admin-perfumes-table.tsx`, `admin/components/index.ts`, `parsePaginationParams`, `add-to-cart.tsx`, `package.json`, `cart.tsx`, `perfumes/route.ts`, `home.tsx`, `experience.tsx`, `admin-sidebar-components.test.tsx`, `admin-coupon-form-modal.tsx`, `admin-perfume-form-modal.tsx`, `perfumes/actions.ts`, `SearchInput`, `designers/actions.ts`, `api/auth.ts`, `note-perfumes.tsx`, `lucide-react`, `perfume/[slug]/opengraph-image.tsx`, `@testing-library/user-event`, `perfumes/schema.ts`, `image-upload.tsx`, `categories-filter.tsx`, `constants/index.ts`, `supplies/actions.ts`, `next`, `@prisma/client`, `normalizeNoteName`, `reviews/actions.ts`, `PerfumeCard`, `perfume.tsx`, `shared/components/index.ts`, `payment-components.test.tsx`, `react`, `table-pagination.tsx`, `auth/components/index.ts`, `formatDate`, `decants/route.ts`, `bottom-nav.tsx`, `import-perfumes.ts`, `format-price.ts`, `perfume-detail-sections.test.tsx`, `useFavorites`, `app/layout.tsx`, `admin-orders-table.tsx`, `Button`, `perfume/[slug]/page.tsx`, `perfume-box.tsx`, `find-your-vibe.test.tsx`, `types/index.ts`, `admin-navbar-components.test.tsx`, `cart-item.tsx`, `admin/layout.tsx`, `breadcrumbs.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _549 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.10793650793650794 - nodes in this community are weakly interconnected._
- **Should `orders/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Should `@testing-library/react` be split into smaller, more focused modules?**
  _Cohesion score 0.06980392156862746 - nodes in this community are weakly interconnected._