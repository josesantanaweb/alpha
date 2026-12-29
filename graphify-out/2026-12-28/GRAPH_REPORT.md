# Graph Report - aura  (2026-12-28)

## Corpus Check
- 631 files · ~460,430 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2134 nodes · 5933 edges · 121 communities (109 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b64357c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAuth
- review-card.tsx
- cn
- framer-motion
- parsePaginationParams
- ui/index.ts
- accords.ts
- verifyToken
- checkout.tsx
- banners/actions.ts
- bottom-nav.tsx
- admin-decants-manager.tsx
- size-selector.tsx
- perfumes/schema.ts
- package.json
- designers/actions.ts
- admin-coupon-form-modal.tsx
- home.tsx
- dependencies
- experience.tsx
- isPrismaError
- constants/index.ts
- tags/actions.ts
- admin/types.ts
- decants/actions.ts
- authenticateAdmin
- app-layout.tsx
- longevities/actions.ts
- admin-decant-form-modal.tsx
- sillages/actions.ts
- config.ts
- similar-accords.tsx
- compilerOptions
- devDependencies
- lucide-react
- blog/actions.ts
- caveman/SKILL.md
- caveman-commit
- orders/actions.ts
- formatDate
- rating-summary.tsx
- Aura
- image-upload.tsx
- categories-filter.tsx
- dropdown.tsx
- payment-components.test.tsx
- Estrategia SEO de Aura
- admin-form-select.tsx
- cart.tsx
- [id]/page.tsx
- perfumes/page.tsx
- seed.ts
- favorites/actions.ts
- scripts
- top-bar.tsx
- reviews/types.ts
- formatPrice
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- server-only
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
- shared/components/index.ts
- admin/components/index.ts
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
- auth/components/index.ts
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- app/layout.tsx
- run.ts
- @prisma/client
- like-button.tsx
- admin-perfumes-table.tsx
- feelings/actions.ts
- cart-button.tsx
- slider.tsx
- Button
- notes/actions.ts
- api/auth.ts
- useFavorites
- admin-navbar-components.test.tsx
- reviews/actions.ts
- admin-orders-table.tsx
- database.ts
- perfumes/types.ts
- find-your-vibe.test.tsx
- eslint.config.mjs
- decants.ts
- react
- use-posts.ts
- table-pagination.tsx
- perfumes/actions.ts
- cart-item.tsx
- vitest
- auth/actions.ts
- orders.tsx
- perfume-box.tsx
- designers.ts
- admin-catalog-form-modals.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 120 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 79 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `isPrismaError()` - 63 edges
8. `cn()` - 62 edges
9. `authenticateAdmin()` - 55 edges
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

## Communities (121 total, 9 thin omitted)

### Community 0 - "useAuth"
Cohesion: 0.21
Nodes (10): authHeaders(), subscribePush(), unsubscribePush(), AdminGuard(), AuthState, useAuth, NotificationManager(), getVapidPublicKey() (+2 more)

### Community 1 - "review-card.tsx"
Cohesion: 0.15
Nodes (15): HelpfulButton(), HelpfulButtonProps, response, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps (+7 more)

### Community 2 - "cn"
Cohesion: 0.07
Nodes (30): @boxicons/react, class-variance-authority, date-fns, react-day-picker, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, Avatar() (+22 more)

### Community 3 - "framer-motion"
Cohesion: 0.24
Nodes (11): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+3 more)

### Community 4 - "parsePaginationParams"
Cohesion: 0.10
Nodes (31): DELETE(), GET(), POST(), GET(), POST(), DELETE(), GET(), POST() (+23 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.13
Nodes (19): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+11 more)

### Community 6 - "accords.ts"
Cohesion: 0.16
Nodes (14): AdminAccordsPage(), createAccord(), deleteAccords(), getAccords(), updateAccord(), getAdminList(), useAccords(), CreateAccordInput (+6 more)

### Community 7 - "verifyToken"
Cohesion: 0.11
Nodes (31): POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET(), authenticate() (+23 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.22
Nodes (15): ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, SHIPPING_CARRIERS, ShippingAddressForm(), ShippingAddressFormProps, CheckoutFormData (+7 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 11 - "admin-decants-manager.tsx"
Cohesion: 0.16
Nodes (10): deleteDesigner(), decant, perfume, {
  refreshMock,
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
}, columns, AdminDesignersManager(), columns, AdminNotesManager() (+2 more)

### Community 12 - "size-selector.tsx"
Cohesion: 0.20
Nodes (10): BOTTLE_ML, PerfumeProps, SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector(), SizeSelectorProps, PerfumeWithRelations (+2 more)

### Community 13 - "perfumes/schema.ts"
Cohesion: 0.14
Nodes (20): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), perfume, CreatePerfumeSchema (+12 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (27): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jose (+19 more)

### Community 15 - "designers/actions.ts"
Cohesion: 0.18
Nodes (16): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+8 more)

### Community 16 - "admin-coupon-form-modal.tsx"
Cohesion: 0.16
Nodes (15): createCoupon(), deleteCoupon(), deleteCoupons(), updateCoupon(), validateCouponCode(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminCouponsManager() (+7 more)

### Community 17 - "home.tsx"
Cohesion: 0.23
Nodes (9): AuraPlus(), ITEMS, Blog(), BlogProps, Designers, Home(), post, DesignerMarquee() (+1 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+16 more)

### Community 19 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 20 - "isPrismaError"
Cohesion: 0.19
Nodes (16): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), isPrismaError(), create() (+8 more)

### Community 21 - "constants/index.ts"
Cohesion: 0.15
Nodes (17): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, SOCIAL_URLS, ROUTES (+9 more)

### Community 22 - "tags/actions.ts"
Cohesion: 0.19
Nodes (15): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), create(), getAll() (+7 more)

### Community 23 - "admin/types.ts"
Cohesion: 0.20
Nodes (18): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+10 more)

### Community 24 - "decants/actions.ts"
Cohesion: 0.27
Nodes (7): AdminDecantsPage(), AdminDecantsManager(), toAdminDecantRows(), getAdminList(), CreateDecantSchema, UpdateDecantSchema, DecantWithPerfume

### Community 25 - "authenticateAdmin"
Cohesion: 0.09
Nodes (35): DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST(), DELETE() (+27 more)

### Community 26 - "app-layout.tsx"
Cohesion: 0.29
Nodes (4): AppLayout(), { layoutState }, Header(), MENU_ITEMS

### Community 27 - "longevities/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateLongevityInput (+3 more)

### Community 28 - "admin-decant-form-modal.tsx"
Cohesion: 0.20
Nodes (15): createDecant(), updateDecant(), createDesigner(), updateDesigner(), uploadImage(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminDesignerFormModal() (+7 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "config.ts"
Cohesion: 0.33
Nodes (5): FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, WHATSAPP_NUMBER

### Community 31 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+6 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "lucide-react"
Cohesion: 0.11
Nodes (29): lucide-react, ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD (+21 more)

### Community 35 - "blog/actions.ts"
Cohesion: 0.07
Nodes (35): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), GET(), RouteParams (+27 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "orders/actions.ts"
Cohesion: 0.06
Nodes (54): zustand, AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, POST(), createOrder() (+46 more)

### Community 39 - "formatDate"
Cohesion: 0.19
Nodes (12): post, { push }, BlogDetail(), BlogDetailProps, BlogList(), BlogListProps, PostCard(), PostCardProps (+4 more)

### Community 40 - "rating-summary.tsx"
Cohesion: 0.19
Nodes (11): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+3 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 44 - "dropdown.tsx"
Cohesion: 0.40
Nodes (4): Dropdown(), DropdownOption, DropdownProps, OPTIONS

### Community 45 - "payment-components.test.tsx"
Cohesion: 0.23
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "admin-form-select.tsx"
Cohesion: 0.50
Nodes (3): AdminFormSelect(), AdminFormSelectProps, options

### Community 48 - "cart.tsx"
Cohesion: 0.20
Nodes (13): Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps, CartProgress() (+5 more)

### Community 49 - "[id]/page.tsx"
Cohesion: 0.21
Nodes (10): DELETE(), GET(), RouteParams, generateMetadata(), getNote, NotePerfumesPage(), PageProps, getOne() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.32
Nodes (8): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminOrderRows(), toAdminPerfumeRows(), getAllOrders(), getAdminList(), AdminPerfume

### Community 51 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 52 - "favorites/actions.ts"
Cohesion: 0.33
Nodes (9): authenticate(), DELETE(), GET(), POST(), POST(), create(), getByIds(), getUserFavorites() (+1 more)

### Community 53 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, dev, import:perfumes, lint, prisma:db:push, prisma:generate, prisma:migrate (+7 more)

### Community 54 - "top-bar.tsx"
Cohesion: 0.19
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 55 - "reviews/types.ts"
Cohesion: 0.13
Nodes (22): @tanstack/react-query, createReview(), deleteReview(), updateReview(), voteReview(), ReviewForm(), ReviewFormProps, reviewsKeys (+14 more)

### Community 56 - "formatPrice"
Cohesion: 0.13
Nodes (15): metadata, OrderCard(), OrderItem, OrderItemCard(), OrderItemCardProps, OrderStatusBadge(), OrderStatusBadgeProps, STATUS_CLASSES (+7 more)

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "server-only"
Cohesion: 0.12
Nodes (17): server-only, web-push, authenticate(), DELETE(), GET(), db, configureWebPush(), ensureConfigured() (+9 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.19
Nodes (13): HomePageData, HomeProps, NotePerfumesProps, BestSellers(), BestSellersProps, GenderCards(), GENDERS, PerfumeBoxProps (+5 more)

### Community 64 - "shared/components/index.ts"
Cohesion: 0.13
Nodes (14): toCartProduct(), AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, Perfume(), BADGES (+6 more)

### Community 65 - "admin/components/index.ts"
Cohesion: 0.14
Nodes (15): ADMIN_SUCCESS_MESSAGE_DURATION_MS, UploadedImage, AdminBrand(), AdminBrandProps, columns, items, { refresh }, AdminResourceDeleteModal() (+7 more)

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

### Community 79 - "auth/components/index.ts"
Cohesion: 0.18
Nodes (7): metadata, AuthGuard(), { authState, push }, GuestGuard(), { authState, push }, Login(), Register()

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "app/layout.tsx"
Cohesion: 0.06
Nodes (44): nextConfig, next, metadata, lato, metadata, RootLayout(), viewport, BlogPostPage() (+36 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "@prisma/client"
Cohesion: 0.20
Nodes (8): @prisma/client, API_ROUTES, getActiveBanners(), getTags(), getActiveVibes(), useBanners(), useTags(), useVibes()

### Community 96 - "admin-perfumes-table.tsx"
Cohesion: 0.08
Nodes (38): NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, createPerfume(), deletePerfume(), deletePerfumes(), getPerfumes(), GetPerfumesParams (+30 more)

### Community 97 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 98 - "cart-button.tsx"
Cohesion: 0.13
Nodes (14): metadata, getCart(), CartWithItems, AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions (+6 more)

### Community 100 - "Button"
Cohesion: 0.21
Nodes (7): CartAuraPlusCard(), EmptyState(), EmptyStateProps, { push }, Button, ButtonProps, buttonVariants

### Community 101 - "notes/actions.ts"
Cohesion: 0.19
Nodes (15): main(), AdminNotesPage(), PUT(), DELETE(), GET(), POST(), toAdminNoteRows(), create() (+7 more)

### Community 103 - "api/auth.ts"
Cohesion: 0.18
Nodes (15): completeGoogleLogin(), initialize(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), AuthInitializer() (+7 more)

### Community 104 - "useFavorites"
Cohesion: 0.22
Nodes (9): ExplorerPage(), PageProps, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike } (+1 more)

### Community 106 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 107 - "reviews/actions.ts"
Cohesion: 0.13
Nodes (25): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), POST(), RouteParams, authenticate() (+17 more)

### Community 108 - "admin-orders-table.tsx"
Cohesion: 0.16
Nodes (14): @tanstack/react-table, AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrdersTable(), AdminOrdersTableProps, columns, features (+6 more)

### Community 109 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 111 - "perfumes/types.ts"
Cohesion: 0.23
Nodes (8): assignment, note, Notes(), NotesProps, STAGE_TITLE, PerfumeNoteWithNote, PerfumeWithAccords, rankAccordMatches()

### Community 114 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 116 - "decants.ts"
Cohesion: 0.17
Nodes (17): deleteAccord(), getAuthHeaders(), createResource(), deleteResource(), deleteResources(), requestDelete(), requestResource(), fetchMock (+9 more)

### Community 118 - "react"
Cohesion: 0.13
Nodes (9): react, metadata, FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites(), Rating(), RatingProps (+1 more)

### Community 119 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 120 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 121 - "perfumes/actions.ts"
Cohesion: 0.16
Nodes (14): PUT(), HomePage(), revalidate, getHomePageData(), CATEGORY_MODEL_MAP, create(), getBestSellingCards(), getCards() (+6 more)

### Community 124 - "cart-item.tsx"
Cohesion: 0.13
Nodes (17): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, CartData, CartItemData, CheckoutOrderSummary() (+9 more)

### Community 125 - "vitest"
Cohesion: 0.07
Nodes (26): @testing-library/react, @testing-library/user-event, vitest, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, { deletePerfumeMock }, perfume, { createPerfumeMock, updatePerfumeMock }, designers (+18 more)

### Community 129 - "auth/actions.ts"
Cohesion: 0.11
Nodes (23): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, GET(), GET(), POST(), { loginMock }, POST() (+15 more)

### Community 130 - "orders.tsx"
Cohesion: 0.12
Nodes (19): getOrders(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, ORDER_TRACKING_STATUS, OrderTrackingModal(), OrderTrackingModalProps, TRACKING_STEPS (+11 more)

### Community 133 - "perfume-box.tsx"
Cohesion: 0.26
Nodes (8): NewPerfumes(), NewPerfumesProps, PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 135 - "designers.ts"
Cohesion: 0.16
Nodes (11): zod, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload, createSlug(), CreateVibeInput (+3 more)

### Community 142 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.22
Nodes (11): createNote(), updateNote(), success, AdminNoteFormModal(), columns, AdminNoteRow, CreateNoteInput, CreateNoteSchema (+3 more)

## Knowledge Gaps
- **536 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+531 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 594 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAuth`, `auth/actions.ts`, `cn`, `framer-motion`, `orders.tsx`, `perfume-box.tsx`, `accords.ts`, `ui/index.ts`, `checkout.tsx`, `review-card.tsx`, `bottom-nav.tsx`, `admin-decants-manager.tsx`, `size-selector.tsx`, `package.json`, `admin-catalog-form-modals.test.tsx`, `admin-coupon-form-modal.tsx`, `home.tsx`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `app-layout.tsx`, `admin-decant-form-modal.tsx`, `similar-accords.tsx`, `lucide-react`, `blog/actions.ts`, `orders/actions.ts`, `formatDate`, `rating-summary.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `dropdown.tsx`, `payment-components.test.tsx`, `admin-form-select.tsx`, `cart.tsx`, `[id]/page.tsx`, `top-bar.tsx`, `reviews/types.ts`, `formatPrice`, `PerfumeCard`, `shared/components/index.ts`, `admin/components/index.ts`, `auth/components/index.ts`, `app/layout.tsx`, `like-button.tsx`, `admin-perfumes-table.tsx`, `cart-button.tsx`, `slider.tsx`, `Button`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `perfumes/types.ts`, `find-your-vibe.test.tsx`, `table-pagination.tsx`, `cart-item.tsx`, `vitest`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `auth/actions.ts`, `orders.tsx`, `framer-motion`, `accords.ts`, `designers.ts`, `verifyToken`, `banners/actions.ts`, `admin-decants-manager.tsx`, `perfumes/schema.ts`, `package.json`, `admin-catalog-form-modals.test.tsx`, `designers/actions.ts`, `home.tsx`, `experience.tsx`, `isPrismaError`, `tags/actions.ts`, `admin/types.ts`, `decants/actions.ts`, `longevities/actions.ts`, `admin-decant-form-modal.tsx`, `sillages/actions.ts`, `similar-accords.tsx`, `lucide-react`, `blog/actions.ts`, `orders/actions.ts`, `formatDate`, `categories-filter.tsx`, `seed.ts`, `reviews/types.ts`, `formatPrice`, `server-only`, `PerfumeCard`, `app/layout.tsx`, `admin-perfumes-table.tsx`, `feelings/actions.ts`, `notes/actions.ts`, `reviews/actions.ts`, `admin-orders-table.tsx`, `database.ts`, `perfumes/types.ts`, `find-your-vibe.test.tsx`, `decants.ts`, `use-posts.ts`, `perfumes/actions.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `useAuth`, `auth/actions.ts`, `cn`, `framer-motion`, `parsePaginationParams`, `orders.tsx`, `ui/index.ts`, `perfume-box.tsx`, `checkout.tsx`, `review-card.tsx`, `bottom-nav.tsx`, `admin-decants-manager.tsx`, `size-selector.tsx`, `perfumes/schema.ts`, `package.json`, `admin-catalog-form-modals.test.tsx`, `home.tsx`, `experience.tsx`, `constants/index.ts`, `admin/types.ts`, `authenticateAdmin`, `app-layout.tsx`, `similar-accords.tsx`, `lucide-react`, `blog/actions.ts`, `orders/actions.ts`, `formatDate`, `rating-summary.tsx`, `image-upload.tsx`, `categories-filter.tsx`, `dropdown.tsx`, `payment-components.test.tsx`, `admin-form-select.tsx`, `cart.tsx`, `top-bar.tsx`, `reviews/types.ts`, `formatPrice`, `PerfumeCard`, `shared/components/index.ts`, `admin/components/index.ts`, `auth/components/index.ts`, `app/layout.tsx`, `like-button.tsx`, `cart-button.tsx`, `slider.tsx`, `Button`, `notes/actions.ts`, `api/auth.ts`, `useFavorites`, `admin-navbar-components.test.tsx`, `admin-orders-table.tsx`, `perfumes/types.ts`, `find-your-vibe.test.tsx`, `decants.ts`, `react`, `table-pagination.tsx`, `perfumes/actions.ts`, `cart-item.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _536 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `review-card.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.0730804810360777 - nodes in this community are weakly interconnected._
- **Should `parsePaginationParams` be split into smaller, more focused modules?**
  _Cohesion score 0.09851551956815115 - nodes in this community are weakly interconnected._