# Graph Report - aura  (2026-12-31)

## Corpus Check
- 719 files · ~2,346,147 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2503 nodes · 7176 edges · 144 communities (126 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e149cabb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- account-components.test.tsx
- admin/components/index.ts
- lucide-react
- Button
- notes/actions.ts
- filter-sheet.tsx
- similar-accords.tsx
- verifyToken
- checkout.tsx
- banners/actions.ts
- api/auth.ts
- reviews/types.ts
- procurement/page.tsx
- checkout/types.ts
- package.json
- cart.tsx
- @prisma/client
- auth/components/index.ts
- dependencies
- experience.tsx
- longevities/actions.ts
- catalogItem
- tags/actions.ts
- image-upload.tsx
- Plan de Compras y Abastecimiento
- procurement-manager.tsx
- shared/components/index.ts
- vitest
- blog/actions.ts
- sillages/actions.ts
- constants/index.ts
- procurement/actions.ts
- compilerOptions
- devDependencies
- admin-dashboard.tsx
- blog/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- reviews/actions.ts
- cn.ts
- perfume/[slug]/page.tsx
- Aura
- procurement/route.ts
- blog/[slug]/page.tsx
- types/index.ts
- authenticateAdmin
- Estrategia SEO de Aura
- perfume-box.tsx
- formatPrice
- admin-sidebar-components.test.tsx
- review-card.tsx
- update
- favorites/route.ts
- whatsapp.ts
- format-price.ts
- coupons/actions.ts
- perfume.tsx
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- accords/actions.ts
- Decant Size Option
- Olfactive Notes Vocabulary
- PerfumeCard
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
- order-summary.tsx
- pricing-calculator.tsx
- supplies/schema.ts
- app/layout.tsx
- categories-filter.tsx
- feelings/actions.ts
- admin/types.ts
- perfumes/[id]/vote/route.ts
- rating-summary.tsx
- unsubscribe/route.ts
- next
- vibes/schema.ts
- useAuth
- perfumes/schema.ts
- seasons/actions.ts
- home.tsx
- app/opengraph-image.tsx
- reviews/route.ts
- database.ts
- useFavorites
- import-perfumes.ts
- find-your-vibe.test.tsx
- parsePaginationParams
- seed.ts
- bottom-nav.tsx
- admin-navbar-components.test.tsx
- notes/[id]/route.ts
- use-cart.ts
- auth-cookie.ts
- star-rating.tsx
- react
- purchase-rules.ts
- ApiResult
- generate-icons.mjs
- admin/layout.tsx
- cart-item.tsx
- discount-code-form.test.tsx
- notes/schema.ts
- cart-button.tsx
- orders.tsx
- checkout-summary.test.tsx
- use-banners.ts
- use-tags.ts
- use-vibes.ts
- eslint.config.mjs
- table-pagination.tsx
- orders/route.ts
- notes/page.tsx
- updateStatus
- constants/procurement.ts
- radio-option.tsx
- @tanstack/react-query
- slider.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 203 edges
2. `vitest` - 136 edges
3. `@testing-library/react` - 99 edges
4. `@prisma/client` - 95 edges
5. `lucide-react` - 84 edges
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

## Communities (144 total, 15 thin omitted)

### Community 0 - "account-components.test.tsx"
Cohesion: 0.18
Nodes (15): ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, SocialLink, ASSETS, logout(), user (+7 more)

### Community 1 - "admin/components/index.ts"
Cohesion: 0.11
Nodes (18): AdminAccordsManager(), columns, AdminBrand(), AdminBrandProps, decant, perfume, {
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
}, columns (+10 more)

### Community 2 - "lucide-react"
Cohesion: 0.09
Nodes (37): lucide-react, react-hot-toast, @tanstack/react-table, ADMIN_ALL_FILTER_VALUE, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_PAGE_SIZE_OPTIONS, AdminOrdersTable(), features (+29 more)

### Community 3 - "Button"
Cohesion: 0.18
Nodes (13): SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps, slideVariants (+5 more)

### Community 4 - "notes/actions.ts"
Cohesion: 0.51
Nodes (5): create(), {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
}, update(), getNoteImagePath(), normalizeNoteName()

### Community 5 - "filter-sheet.tsx"
Cohesion: 0.11
Nodes (20): getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps, GENDERS (+12 more)

### Community 6 - "similar-accords.tsx"
Cohesion: 0.16
Nodes (13): generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+5 more)

### Community 7 - "verifyToken"
Cohesion: 0.16
Nodes (22): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+14 more)

### Community 8 - "checkout.tsx"
Cohesion: 0.15
Nodes (15): validateCouponCode(), DiscountCodeForm(), DiscountCodeFormProps, ContactForm(), ContactFormProps, DeliveryMethodSelector(), DeliveryMethodSelectorProps, OrderSuccessModal() (+7 more)

### Community 9 - "banners/actions.ts"
Cohesion: 0.20
Nodes (13): GET(), DELETE(), GET(), PUT(), RouteParams, getActive(), getOne(), remove() (+5 more)

### Community 10 - "api/auth.ts"
Cohesion: 0.20
Nodes (14): completeGoogleLogin(), login(), loginWithGoogle(), register(), syncGuestCartToServer(), addCartItem(), LoginContent(), RegisterContent() (+6 more)

### Community 11 - "reviews/types.ts"
Cohesion: 0.20
Nodes (15): createReview(), deleteReview(), updateReview(), voteReview(), ReviewForm(), reviewsKeys, useCreateReview(), useDeleteReview() (+7 more)

### Community 12 - "procurement/page.tsx"
Cohesion: 0.29
Nodes (7): AdminProcurementPage(), getAdminList(), PurchaseOrderWithRelations, baseItem, ItemWithRelations, toPurchaseItemData(), toPurchaseOrderData()

### Community 13 - "checkout/types.ts"
Cohesion: 0.25
Nodes (13): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+5 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (25): name, private, version, dotenv, eslint, eslint-config-next, @ianvs/prettier-plugin-sort-imports, jsdom (+17 more)

### Community 15 - "cart.tsx"
Cohesion: 0.15
Nodes (16): CartAuraPlusCard(), Cart(), CartCheckoutPanel(), CartCheckoutPanelProps, CartDrawer(), CartHeader(), CartItemSkeleton(), CartItemSkeletonProps (+8 more)

### Community 16 - "@prisma/client"
Cohesion: 0.09
Nodes (33): @prisma/client, DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+25 more)

### Community 17 - "auth/components/index.ts"
Cohesion: 0.19
Nodes (8): initialize(), AdminGuard(), { authState, replace }, AuthInitializer(), GuestGuard(), { authState, push }, Login(), Register()

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+17 more)

### Community 19 - "experience.tsx"
Cohesion: 0.10
Nodes (25): getPerfumes(), GetPerfumesParams, ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS (+17 more)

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

### Community 25 - "procurement-manager.tsx"
Cohesion: 0.10
Nodes (39): catalogPurchaseItem(), createPurchaseOrder(), deletePurchaseOrder(), deletePurchaseOrders(), postPurchaseAction(), receivePurchaseOrder(), updatePurchaseOrder(), updatePurchaseOrderStatus() (+31 more)

### Community 26 - "shared/components/index.ts"
Cohesion: 0.15
Nodes (22): updateAccord(), updateNote(), registerSupplyMovement(), AdminAccordFormModal(), DISCOUNT_TYPE_OPTIONS, AdminDecantFormModalProps, AdminFormModal(), AdminFormModalProps (+14 more)

### Community 27 - "vitest"
Cohesion: 0.11
Nodes (16): @testing-library/react, @testing-library/user-event, vitest, orders, {
  catalogPurchaseItemMock,
  createDesignerMock,
  createPerfumeMock,
  updatePerfumeMock,
}, designers, notes, perfume (+8 more)

### Community 28 - "blog/actions.ts"
Cohesion: 0.14
Nodes (19): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), BlogPage(), PageProps (+11 more)

### Community 29 - "sillages/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSillageInput (+3 more)

### Community 30 - "constants/index.ts"
Cohesion: 0.10
Nodes (39): API_ROUTES, createAccord(), deleteAccord(), deleteAccords(), getAuthHeaders(), createCoupon(), deleteCoupon(), deleteCoupons() (+31 more)

### Community 31 - "procurement/actions.ts"
Cohesion: 0.12
Nodes (19): purchaseOrderInclude, CatalogPurchaseItemInput, CatalogPurchaseItemSchema, CreatePurchaseOrderInput, CreatePurchaseOrderSchema, CurrencyEnum, DeletePurchaseOrdersSchema, optionalCost (+11 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin-dashboard.tsx"
Cohesion: 0.05
Nodes (59): AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD (+51 more)

### Community 35 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.15
Nodes (14): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, alt, contentType (+6 more)

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "reviews/actions.ts"
Cohesion: 0.31
Nodes (8): userSelect, ReviewFormProps, CreateReviewInput, CreateReviewSchema, UpdateReviewInput, UpdateReviewSchema, VoteReviewSchema, ReviewWithUser

### Community 39 - "cn.ts"
Cohesion: 0.09
Nodes (21): @boxicons/react, class-variance-authority, date-fns, react-day-picker, tailwind-merge, ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS (+13 more)

### Community 40 - "perfume/[slug]/page.tsx"
Cohesion: 0.33
Nodes (9): generateMetadata(), getPerfume, PageProps, PerfumePage(), getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription(), getProductJsonLd() (+1 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "procurement/route.ts"
Cohesion: 0.42
Nodes (8): DELETE(), GET(), POST(), unauthorized(), create(), removeMany(), revalidateProcurement(), toItemCreateData()

### Community 43 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 44 - "types/index.ts"
Cohesion: 0.12
Nodes (22): AdminDesignersPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+14 more)

### Community 45 - "authenticateAdmin"
Cohesion: 0.13
Nodes (29): AdminSuppliesPage(), GET(), POST(), RouteParams, DELETE(), PUT(), RouteParams, DELETE() (+21 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "perfume-box.tsx"
Cohesion: 0.18
Nodes (10): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps, LikeButton(), LikeButtonProps (+2 more)

### Community 48 - "formatPrice"
Cohesion: 0.16
Nodes (13): createSupply(), updateSupply(), AdminSupplyFormModal(), item, AdminSupplyHistoryModal(), ApplyDecant, PricingApplyDialog(), PricingApplyDialogProps (+5 more)

### Community 49 - "admin-sidebar-components.test.tsx"
Cohesion: 0.16
Nodes (19): clsx, AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps, AdminSidebarMenu() (+11 more)

### Community 50 - "review-card.tsx"
Cohesion: 0.18
Nodes (13): HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, ReviewSortMenu() (+5 more)

### Community 51 - "update"
Cohesion: 0.40
Nodes (9): DELETE(), GET(), PUT(), RouteParams, unauthorized(), actionError(), getById(), remove() (+1 more)

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "whatsapp.ts"
Cohesion: 0.13
Nodes (13): metadata, FREE_SHIPPING_THRESHOLD, PAGINATION_PAGE_SIZE, RELATIVE_DATE_THRESHOLD_DAYS, SHIPPING_FEE, SOCIAL_URLS, WHATSAPP_NUMBER, Checkout() (+5 more)

### Community 54 - "format-price.ts"
Cohesion: 0.20
Nodes (7): DEFAULT_CURRENCY, DEFAULT_LOCALE, META_DESCRIPTION_MAX_LENGTH, SITE_URL, FormatPriceOptions, PriceValue, createMetaDescription()

### Community 55 - "coupons/actions.ts"
Cohesion: 0.09
Nodes (33): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+25 more)

### Community 56 - "perfume.tsx"
Cohesion: 0.10
Nodes (19): BOTTLE_ML, AboutPerfume(), AboutPerfumeProps, Experience(), PerfumeImage(), PerfumeImageProps, Perfume(), SizeOption() (+11 more)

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
Cohesion: 0.10
Nodes (27): AdminAccordsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), POST() (+19 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "PerfumeCard"
Cohesion: 0.16
Nodes (16): framer-motion, HomePageData, HomeProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps, GenderCards() (+8 more)

### Community 64 - "decants/actions.ts"
Cohesion: 0.11
Nodes (21): AdminDecantsPage(), DELETE(), GET(), PUT(), RouteParams, POST(), toAdminDecantRows(), create() (+13 more)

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
Cohesion: 0.15
Nodes (12): generateMetadata(), getNote, NotePerfumesPage(), PageProps, NotePerfumes(), NotePerfumesProps, assignment, note (+4 more)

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

### Community 91 - "pricing-calculator.tsx"
Cohesion: 0.06
Nodes (67): AdminPricingCalculatorPage(), PRICING_ALLOCATION_TOLERANCE, PRICING_DEFAULT_BOTTLE_BASE_COST, PRICING_DEFAULT_BOTTLE_CAPACITY_ML, PRICING_DEFAULT_CONSOLIDATED_FREIGHT, PRICING_DEFAULT_CUSTOM_DECANT_ML, PRICING_DEFAULT_DECANTS, PRICING_DEFAULT_DOMESTIC_SHIPPING (+59 more)

### Community 92 - "supplies/schema.ts"
Cohesion: 0.10
Nodes (19): SUPPLY_BULK_DELETE_LIMIT, SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_IMAGE_DIRECTORY, SUPPLY_UPLOAD_PREFIX, CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase (+11 more)

### Community 93 - "app/layout.tsx"
Cohesion: 0.20
Nodes (9): lato, metadata, RootLayout(), viewport, SITE_DESCRIPTION, SITE_SHORT_NAME, JsonLd(), JsonLdProps (+1 more)

### Community 95 - "categories-filter.tsx"
Cohesion: 0.29
Nodes (6): CategoriesFilter(), CategoriesFilterProps, CategoryFilterItem, CategoriesFilterSkeleton(), CategoryButton(), CategoryButtonProps

### Community 96 - "feelings/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateFeelingInput (+3 more)

### Community 97 - "admin/types.ts"
Cohesion: 0.12
Nodes (21): deletePerfume(), deleteSupplies(), deleteSupply(), AdminDeletePerfumeModal(), AdminDeletePerfumeModalProps, { deletePerfumeMock }, perfume, AdminSuppliesManager() (+13 more)

### Community 98 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 99 - "rating-summary.tsx"
Cohesion: 0.18
Nodes (11): getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton(), RatingSummary() (+3 more)

### Community 100 - "unsubscribe/route.ts"
Cohesion: 0.36
Nodes (6): authenticate(), DELETE(), unsubscribeUser(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema

### Community 101 - "next"
Cohesion: 0.12
Nodes (8): nextConfig, next, metadata, metadata, metadata, metadata, AuthGuard(), { authState, push }

### Community 102 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 103 - "useAuth"
Cohesion: 0.14
Nodes (16): authHeaders(), subscribePush(), unsubscribePush(), { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User, item (+8 more)

### Community 104 - "perfumes/schema.ts"
Cohesion: 0.16
Nodes (13): perfume, CreatePerfumeSchema, CreatePerfumeSchemaBase, ImportFeelingSchema, ImportLongevitySchema, ImportNameSchema, ImportPerfumeSchema, ImportPerfumesSchema (+5 more)

### Community 105 - "seasons/actions.ts"
Cohesion: 0.24
Nodes (11): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update(), CreateSeasonInput (+3 more)

### Community 106 - "home.tsx"
Cohesion: 0.23
Nodes (8): AuraPlus(), ITEMS, Designers, Home(), post, { push }, NewPerfumes(), NewPerfumesProps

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
Cohesion: 0.15
Nodes (13): ExplorerPage(), PageProps, addFavorite(), getFavorites(), removeFavorite(), Explorer(), ExplorerProps, { push, toggleLike } (+5 more)

### Community 111 - "import-perfumes.ts"
Cohesion: 0.22
Nodes (11): findOrCreateAccord(), findOrCreateDesigner(), findOrCreateNote(), importPerfume(), ImportResult, main(), NOTE_STAGE_LABELS, PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS (+3 more)

### Community 112 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 113 - "parsePaginationParams"
Cohesion: 0.11
Nodes (27): GET(), POST(), DELETE(), GET(), GET(), POST(), GET(), POST() (+19 more)

### Community 114 - "seed.ts"
Cohesion: 0.10
Nodes (19): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+11 more)

### Community 115 - "bottom-nav.tsx"
Cohesion: 0.22
Nodes (8): BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem, TABS, MotionDivProps, { pathname }

### Community 116 - "admin-navbar-components.test.tsx"
Cohesion: 0.21
Nodes (10): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, Avatar(), AvatarProps (+2 more)

### Community 117 - "notes/[id]/route.ts"
Cohesion: 0.38
Nodes (6): DELETE(), GET(), PUT(), RouteParams, getOne(), remove()

### Community 118 - "use-cart.ts"
Cohesion: 0.24
Nodes (8): getCart(), CartWithItems, useCart(), DecantSource, normalizeCartItems(), PerfumeSource, perfume, toCartProduct()

### Community 119 - "auth-cookie.ts"
Cohesion: 0.14
Nodes (16): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+8 more)

### Community 121 - "react"
Cohesion: 0.19
Nodes (6): react, CollapsibleSection(), CollapsibleSectionProps, EmptyState(), EmptyStateProps, { push }

### Community 122 - "purchase-rules.ts"
Cohesion: 0.43
Nodes (5): PurchaseTotals, canDeletePurchase(), canTransitionTo(), getPurchaseTotals(), transitions

### Community 123 - "ApiResult"
Cohesion: 0.05
Nodes (40): server-only, web-push, zod, GET(), POST(), POST(), { authenticateAdminMock, applyCatalogPricingMock }, GET() (+32 more)

### Community 124 - "generate-icons.mjs"
Cohesion: 0.40
Nodes (4): sharp, __dirname, jobs, OUT

### Community 125 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, ADMIN_SUCCESS_MESSAGE_DURATION_MS

### Community 126 - "cart-item.tsx"
Cohesion: 0.24
Nodes (7): CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, SizeBadge(), SizeBadgeProps

### Community 127 - "discount-code-form.test.tsx"
Cohesion: 0.33
Nodes (3): {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
}, { validateCouponCodeMock }, DiscountType

### Community 128 - "notes/schema.ts"
Cohesion: 0.33
Nodes (5): CreateNoteInput, CreateNoteSchema, UpdateNoteInput, UpdateNotePayload, UpdateNoteSchema

### Community 129 - "cart-button.tsx"
Cohesion: 0.09
Nodes (17): AnimState, CartButton(), CartButtonProps, { setCartDrawerOpen }, transitions, variants, Header(), MENU_ITEMS (+9 more)

### Community 130 - "orders.tsx"
Cohesion: 0.09
Nodes (28): getOrders(), OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+20 more)

### Community 131 - "checkout-summary.test.tsx"
Cohesion: 0.33
Nodes (8): CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push }, OrderItemSummary(), OrderItemSummaryProps, DeliveryMethod

### Community 137 - "orders/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), createOrder(), getOrders(), InvalidCouponError

### Community 138 - "notes/page.tsx"
Cohesion: 0.67
Nodes (3): AdminNotesPage(), toAdminNoteRows(), getAdminList()

### Community 139 - "updateStatus"
Cohesion: 0.67
Nodes (3): POST(), RouteParams, updateStatus()

### Community 140 - "constants/procurement.ts"
Cohesion: 0.50
Nodes (3): PROCUREMENT_BULK_DELETE_LIMIT, PROCUREMENT_ITEMS_LIMIT, PROCUREMENT_UPLOAD_PREFIX

### Community 142 - "@tanstack/react-query"
Cohesion: 0.18
Nodes (7): @tanstack/react-query, getAccords(), useAccords(), response, QueryProvider(), QueryProviderProps, reviewFixture

## Knowledge Gaps
- **601 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+596 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 667 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `account-components.test.tsx`, `admin/components/index.ts`, `lucide-react`, `cart-button.tsx`, `checkout-summary.test.tsx`, `Button`, `similar-accords.tsx`, `orders.tsx`, `checkout.tsx`, `filter-sheet.tsx`, `api/auth.ts`, `table-pagination.tsx`, `checkout/types.ts`, `package.json`, `cart.tsx`, `@tanstack/react-query`, `auth/components/index.ts`, `radio-option.tsx`, `experience.tsx`, `slider.tsx`, `image-upload.tsx`, `procurement-manager.tsx`, `shared/components/index.ts`, `blog/actions.ts`, `admin-dashboard.tsx`, `blog/[slug]/opengraph-image.tsx`, `reviews/actions.ts`, `cn.ts`, `perfume/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `perfume-box.tsx`, `formatPrice`, `admin-sidebar-components.test.tsx`, `review-card.tsx`, `whatsapp.ts`, `perfume.tsx`, `PerfumeCard`, `add-to-cart.tsx`, `note-perfumes.tsx`, `order-summary.tsx`, `pricing-calculator.tsx`, `app/layout.tsx`, `categories-filter.tsx`, `admin/types.ts`, `rating-summary.tsx`, `next`, `useAuth`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `bottom-nav.tsx`, `admin-navbar-components.test.tsx`, `use-cart.ts`, `star-rating.tsx`, `admin/layout.tsx`, `cart-item.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `admin/components/index.ts`, `lucide-react`, `Button`, `use-banners.ts`, `use-tags.ts`, `use-vibes.ts`, `similar-accords.tsx`, `notes/actions.ts`, `banners/actions.ts`, `orders.tsx`, `reviews/types.ts`, `package.json`, `experience.tsx`, `longevities/actions.ts`, `catalogItem`, `tags/actions.ts`, `procurement-manager.tsx`, `shared/components/index.ts`, `vitest`, `sillages/actions.ts`, `constants/index.ts`, `procurement/actions.ts`, `admin-dashboard.tsx`, `reviews/actions.ts`, `blog/[slug]/page.tsx`, `types/index.ts`, `authenticateAdmin`, `formatPrice`, `coupons/actions.ts`, `accords/actions.ts`, `PerfumeCard`, `decants/actions.ts`, `note-perfumes.tsx`, `use-posts.ts`, `pricing-calculator.tsx`, `supplies/schema.ts`, `categories-filter.tsx`, `feelings/actions.ts`, `admin/types.ts`, `perfumes/schema.ts`, `seasons/actions.ts`, `home.tsx`, `database.ts`, `import-perfumes.ts`, `find-your-vibe.test.tsx`, `seed.ts`, `ApiResult`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `account-components.test.tsx`, `admin/components/index.ts`, `lucide-react`, `cart-button.tsx`, `checkout-summary.test.tsx`, `Button`, `similar-accords.tsx`, `notes/actions.ts`, `checkout.tsx`, `filter-sheet.tsx`, `api/auth.ts`, `procurement/page.tsx`, `checkout/types.ts`, `package.json`, `cart.tsx`, `@prisma/client`, `auth/components/index.ts`, `@tanstack/react-query`, `experience.tsx`, `radio-option.tsx`, `catalogItem`, `slider.tsx`, `image-upload.tsx`, `shared/components/index.ts`, `constants/index.ts`, `procurement/actions.ts`, `admin-dashboard.tsx`, `blog/[slug]/opengraph-image.tsx`, `cn.ts`, `perfume/[slug]/page.tsx`, `types/index.ts`, `authenticateAdmin`, `perfume-box.tsx`, `formatPrice`, `admin-sidebar-components.test.tsx`, `review-card.tsx`, `format-price.ts`, `coupons/actions.ts`, `perfume.tsx`, `PerfumeCard`, `decants/actions.ts`, `add-to-cart.tsx`, `note-perfumes.tsx`, `order-summary.tsx`, `pricing-calculator.tsx`, `supplies/schema.ts`, `app/layout.tsx`, `categories-filter.tsx`, `admin/types.ts`, `rating-summary.tsx`, `next`, `useAuth`, `perfumes/schema.ts`, `home.tsx`, `useFavorites`, `find-your-vibe.test.tsx`, `parsePaginationParams`, `bottom-nav.tsx`, `admin-navbar-components.test.tsx`, `use-cart.ts`, `auth-cookie.ts`, `star-rating.tsx`, `react`, `purchase-rules.ts`, `ApiResult`, `admin/layout.tsx`, `cart-item.tsx`, `discount-code-form.test.tsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _601 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin/components/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.09183673469387756 - nodes in this community are weakly interconnected._
- **Should `filter-sheet.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1126984126984127 - nodes in this community are weakly interconnected._