# Graph Report - aura  (2026-12-27)

## Corpus Check
- 614 files · ~187,400 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2072 nodes · 5744 edges · 133 communities (117 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5e0b32a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- formatDate
- auth-cookie.ts
- cn
- experience.tsx
- reviews/types.ts
- react
- rating-summary.tsx
- verifyToken
- checkout/types.ts
- review-card.tsx
- next
- admin-dashboard.tsx
- search-input.tsx
- seed.ts
- package.json
- admin-perfumes-table.test.tsx
- lucide-react
- perfume/[slug]/page.tsx
- dependencies
- coupons/schema.ts
- seasons/[id]/route.ts
- use-tags.ts
- app/layout.tsx
- accords.ts
- parsePaginationParams
- designers/[id]/route.ts
- feelings/[id]/route.ts
- longevities/[id]/route.ts
- framer-motion
- sillages/[id]/route.ts
- isPrismaError
- constants/index.ts
- compilerOptions
- devDependencies
- admin/types.ts
- perfume/[slug]/opengraph-image.tsx
- caveman/SKILL.md
- caveman-commit
- use-push-subscription.ts
- api/auth.ts
- admin-orders-table.tsx
- Aura
- image-upload.tsx
- size-selector.tsx
- use-cart.ts
- checkout.tsx
- Estrategia SEO de Aura
- coupons.ts
- cart.tsx
- database.ts
- perfumes/page.tsx
- find-your-vibe.test.tsx
- favorites/route.ts
- scripts
- top-bar.tsx
- blog/[slug]/opengraph-image.tsx
- Button
- Module Pattern (Vertical Slices)
- Projection Vote Icon: Afable (Soft)
- PWA App Branding
- @prisma/client
- Decant Size Option
- Olfactive Notes Vocabulary
- perfume-box.tsx
- shared/components/index.ts
- admin-coupon-form-modal.tsx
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
- admin-resource-manager.tsx
- opencode.json
- graphify.js
- Night Mood Asset
- postcss.config.mjs
- Instagram Icon
- TikTok Social Icon
- PWA Maskable App Icon
- home.tsx
- run.ts
- perfumes/actions.ts
- reviews/actions.ts
- admin-perfumes-table.tsx
- blog/[slug]/page.tsx
- use-posts.ts
- checkout.test.tsx
- useAuth
- admin-designer-form-modal.tsx
- admin-decant-form-modal.tsx
- perfumes/[id]/vote/route.ts
- formatPrice
- vitest
- useFavorites
- accords/[id]/route.ts
- date-picker.tsx
- admin-catalog-form-modals.test.tsx
- orders/actions.ts
- admin/layout.tsx
- admin-coupons-manager.tsx
- admin-navbar-components.test.tsx
- zod
- table-pagination.tsx
- explorer.tsx
- app/opengraph-image.tsx
- admin/components/index.ts
- notes/[id]/route.ts
- admin-order-status-summary.tsx
- review-sort-menu.tsx
- rating.tsx
- format-price.ts
- designers/route.ts
- orders/route.ts
- @tanstack/react-query
- json-ld.tsx
- vibes/schema.ts
- admin-perfume-form-modal.test.tsx
- size-badge.tsx
- like-button.tsx
- slider.tsx
- google/route.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 187 edges
2. `vitest` - 112 edges
3. `@testing-library/react` - 97 edges
4. `@prisma/client` - 78 edges
5. `lucide-react` - 73 edges
6. `@testing-library/user-event` - 72 edges
7. `cn()` - 62 edges
8. `isPrismaError()` - 60 edges
9. `useAuth` - 54 edges
10. `authenticateAdmin()` - 53 edges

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
- 5-file cycle: `src/modules/cart/components/cart.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart.tsx`
- 5-file cycle: `src/modules/cart/components/cart-item.tsx -> src/modules/shared/components/index.ts -> src/modules/shared/components/layout/index.ts -> src/modules/shared/components/layout/app-layout.tsx -> src/modules/cart/components/index.ts -> src/modules/cart/components/cart-item.tsx`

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

### Community 0 - "formatDate"
Cohesion: 0.06
Nodes (33): BlogPage(), PageProps, HomePage(), revalidate, RELATIVE_DATE_THRESHOLD_DAYS, columns, getAll(), post (+25 more)

### Community 1 - "auth-cookie.ts"
Cohesion: 0.16
Nodes (15): GET(), POST(), { loginMock }, POST(), GET(), POST(), AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE (+7 more)

### Community 2 - "cn"
Cohesion: 0.08
Nodes (24): ADMIN_NOTIFICATIONS, AdminNotificationsButton(), NOTIFICATION_ICONS, BottomNav(), NavButton, NavButtonProps, NavIcon, TabItem (+16 more)

### Community 3 - "experience.tsx"
Cohesion: 0.13
Nodes (22): ExperienceProps, StatBar(), StatBarProps, { vote, activeVote }, FEELING_OPTIONS, LONGEVITY_OPTIONS, PROJECTION_OPTIONS, SEASON_OPTIONS (+14 more)

### Community 4 - "reviews/types.ts"
Cohesion: 0.20
Nodes (15): createReview(), deleteReview(), updateReview(), voteReview(), ReviewForm(), ReviewFormProps, reviewsKeys, useCreateReview() (+7 more)

### Community 5 - "react"
Cohesion: 0.14
Nodes (20): react, getDesigners(), useDesigners(), FilterButton(), FilterDesigner(), FilterDesignerProps, FilterGender(), FilterGenderProps (+12 more)

### Community 6 - "rating-summary.tsx"
Cohesion: 0.15
Nodes (13): PAGINATION_PAGE_SIZE, getReviews(), RatingAverage(), RatingAverageProps, RatingAverageSkeleton(), RatingBreakdown(), RatingBreakdownProps, RatingBreakdownSkeleton() (+5 more)

### Community 7 - "verifyToken"
Cohesion: 0.14
Nodes (25): jose, POST(), DELETE(), RouteParams, authenticate(), GET(), authenticate(), GET() (+17 more)

### Community 8 - "checkout/types.ts"
Cohesion: 0.24
Nodes (14): PaymentMethodSelector(), PaymentMethodSelectorProps, PaymentNotice(), PaymentNoticeProps, PaymentPreferenceSelector(), PaymentPreferenceSelectorProps, UsdPaymentOptions(), UsdPaymentOptionsProps (+6 more)

### Community 9 - "review-card.tsx"
Cohesion: 0.18
Nodes (13): HelpfulButton(), HelpfulButtonProps, ReviewCard(), ReviewCardProps, { remove, vote, create, update }, ReviewList(), ReviewListProps, useDeleteReview() (+5 more)

### Community 10 - "next"
Cohesion: 0.18
Nodes (8): nextConfig, next, metadata, generateMetadata(), getPerfume, PageProps, SimilarAccordsPage(), getSimilarAccordCards()

### Community 11 - "admin-dashboard.tsx"
Cohesion: 0.12
Nodes (24): ADMIN_ALL_FILTER_VALUE, ADMIN_DASHBOARD_LOW_STOCK_LIMIT, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT, ADMIN_DASHBOARD_SALES_MONTHS, ADMIN_DEFAULT_PAGE_SIZE, ADMIN_DESIGNER_OPTIONS_LIMIT, ADMIN_LOW_STOCK_THRESHOLD, ADMIN_NOTE_OPTIONS_LIMIT (+16 more)

### Community 12 - "search-input.tsx"
Cohesion: 0.19
Nodes (9): @boxicons/react, class-variance-authority, InputProps, inputVariants, SearchInput(), SearchInputProps, Textarea, TextareaProps (+1 more)

### Community 13 - "seed.ts"
Cohesion: 0.11
Nodes (17): DECANT_CONFIGS, INITIAL_ACCORDS, INITIAL_BANNERS, INITIAL_COUPONS, INITIAL_DESIGNERS, INITIAL_PERFUME_STATS, INITIAL_PERFUMES, INITIAL_POSTS (+9 more)

### Community 14 - "package.json"
Cohesion: 0.06
Nodes (28): eslintConfig, name, private, version, dotenv, eslint, eslint-config-next, eslint-config-prettier (+20 more)

### Community 15 - "admin-perfumes-table.test.tsx"
Cohesion: 0.40
Nodes (3): designers, perfume, { refreshMock }

### Community 16 - "lucide-react"
Cohesion: 0.11
Nodes (27): lucide-react, OrderCard(), OrderCardProps, OrderCardSkeleton(), OrderCardSkeletonProps, OrderItem, OrderItemCard(), OrderItemCardProps (+19 more)

### Community 17 - "perfume/[slug]/page.tsx"
Cohesion: 0.29
Nodes (10): generateMetadata(), getPerfume, PageProps, PerfumePage(), META_DESCRIPTION_MAX_LENGTH, getSimilarCards(), getPerfumeBreadcrumbJsonLd(), getPerfumeMetaDescription() (+2 more)

### Community 18 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, bcryptjs, @boxicons/react, class-variance-authority, cloudinary, clsx, date-fns, framer-motion (+16 more)

### Community 19 - "coupons/schema.ts"
Cohesion: 0.12
Nodes (15): ApplyCouponInput, ApplyCouponSchema, CouponCodeSchema, couponFields, CreateCouponInput, CreateCouponSchema, DiscountTypeEnum, UpdateCouponInput (+7 more)

### Community 20 - "seasons/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 22 - "app/layout.tsx"
Cohesion: 0.21
Nodes (9): lato, metadata, RootLayout(), viewport, DEFAULT_CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME (+1 more)

### Community 23 - "accords.ts"
Cohesion: 0.17
Nodes (13): createAccord(), deleteAccord(), getAccords(), updateAccord(), useAccords(), CreateAccordInput, CreateAccordSchema, UpdateAccordInput (+5 more)

### Community 24 - "parsePaginationParams"
Cohesion: 0.08
Nodes (39): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+31 more)

### Community 25 - "designers/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 26 - "feelings/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 27 - "longevities/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 28 - "framer-motion"
Cohesion: 0.20
Nodes (12): framer-motion, SliderHomeDots(), SliderHomeDotsProps, SliderHomeSkeleton(), SliderHomeSlide(), SliderHomeSlideProps, SliderHome(), SliderHomeProps (+4 more)

### Community 29 - "sillages/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 30 - "isPrismaError"
Cohesion: 0.08
Nodes (47): AdminCouponsPage(), DELETE(), GET(), PUT(), RouteParams, DELETE(), GET(), PUT() (+39 more)

### Community 31 - "constants/index.ts"
Cohesion: 0.15
Nodes (13): SocialLink, ASSETS, SOCIAL_URLS, ROUTES, AccordBarProps, Accords(), AccordsProps, PerfumeAccordData (+5 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, dotenv, eslint, eslint-config-next, eslint-config-prettier, @ianvs/prettier-plugin-sort-imports, jsdom, msw (+20 more)

### Community 34 - "admin/types.ts"
Cohesion: 0.19
Nodes (19): clsx, logout(), AdminSidebar(), catalogItem, dashboardItem, { push }, AdminSidebarItem(), AdminSidebarItemProps (+11 more)

### Community 35 - "perfume/[slug]/opengraph-image.tsx"
Cohesion: 0.29
Nodes (7): alt, contentType, OpenGraphImage(), size, getBySlug(), OgImageCard(), OgImageCardProps

### Community 36 - "caveman/SKILL.md"
Cohesion: 0.17
Nodes (10): caveman, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Intensity (+2 more)

### Community 37 - "caveman-commit"
Cohesion: 0.18
Nodes (9): caveman-commit, Example output, How to invoke, See also, What it does, Auto-Clarity, Boundaries, Examples (+1 more)

### Community 38 - "use-push-subscription.ts"
Cohesion: 0.24
Nodes (8): authHeaders(), subscribePush(), unsubscribePush(), getVapidPublicKey(), PushSubscriptionInput, PushSubscriptionSchema, UnsubscribeSchema, urlBase64ToUint8Array()

### Community 39 - "api/auth.ts"
Cohesion: 0.06
Nodes (36): metadata, metadata, metadata, ACCOUNT_HELP_MENU, ACCOUNT_MANAGER_MENU, AccountMenuItem, SOCIAL_LINKS, completeGoogleLogin() (+28 more)

### Community 40 - "admin-orders-table.tsx"
Cohesion: 0.24
Nodes (9): AdminOrdersTable(), AdminOrdersTableProps, features, getCellPadding(), getHeaderPadding(), helper, AdminRecentOrders(), AdminRecentOrdersProps (+1 more)

### Community 41 - "Aura"
Cohesion: 0.14
Nodes (14): Prisma Schema Rules, Dark Mode Premium Design System, Reviews Module, Aura, Dark Mode Premium Design System, UPPERCASE Enum Convention, Favorites Module, Prisma Singleton (db) (+6 more)

### Community 42 - "image-upload.tsx"
Cohesion: 0.18
Nodes (11): cloudinary, POST(), ACCEPTED_FILE_TYPES, ImageUploadProps, { endMock, uploadStreamMock }, upload(), UploadResult, validateFiles() (+3 more)

### Community 43 - "size-selector.tsx"
Cohesion: 0.26
Nodes (8): BOTTLE_ML, SizeOption(), SizeOptionProps, PerfumeSize, SizeSelector(), SizeSelectorProps, perfumeCardFixture, perfumeFixture

### Community 44 - "use-cart.ts"
Cohesion: 0.14
Nodes (19): zustand, getCart(), CartWithItems, useCart(), GuestCartStore, useCartStore, CartData, CartProduct (+11 more)

### Community 45 - "checkout.tsx"
Cohesion: 0.10
Nodes (28): FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, WHATSAPP_NUMBER, CartItemData, CheckoutOrderSummary(), CheckoutOrderSummaryProps, item, { push } (+20 more)

### Community 46 - "Estrategia SEO de Aura"
Cohesion: 0.13
Nodes (14): Arquitectura de datos, Configuración, Contenido comercial pendiente, Contenido renderizado en servidor, Datos estructurados, Estrategia SEO de Aura, Metadatos, Objetivo (+6 more)

### Community 47 - "coupons.ts"
Cohesion: 0.21
Nodes (13): API_ROUTES, createResource(), deleteResource(), requestResource(), updateResource(), deleteDecant(), deleteDesigner(), deleteNote() (+5 more)

### Community 48 - "cart.tsx"
Cohesion: 0.10
Nodes (23): CartAuraPlusCard(), AnimState, CartButton(), CartButtonProps, transitions, variants, Cart(), CartCheckoutPanel() (+15 more)

### Community 49 - "database.ts"
Cohesion: 0.27
Nodes (10): @playwright/test, @prisma/adapter-pg, createTestPerfume(), disconnectDatabase(), findOrderByEmail(), findUserByEmail(), getCartItemCount(), getDatabase() (+2 more)

### Community 50 - "perfumes/page.tsx"
Cohesion: 0.17
Nodes (14): AdminDecantsPage(), AdminNotesPage(), AdminOrdersPage(), AdminPage(), AdminPerfumesPage(), toAdminDecantRows(), toAdminNoteRows(), toAdminOrderRows() (+6 more)

### Community 51 - "find-your-vibe.test.tsx"
Cohesion: 0.36
Nodes (6): FindYourVibe(), FindYourVibeProps, FindYourVibeItem(), FindYourVibeItemProps, FindYourVibeSkeleton(), vibe

### Community 52 - "favorites/route.ts"
Cohesion: 0.46
Nodes (7): authenticate(), DELETE(), GET(), POST(), create(), getUserFavorites(), remove()

### Community 53 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, dev, lint, prisma:db:push, prisma:generate, prisma:migrate, prisma:migrate:deploy (+6 more)

### Community 54 - "top-bar.tsx"
Cohesion: 0.21
Nodes (8): ShareStatus, { sharePage }, TopBar(), TopBarProps, BackButton(), { back }, sharePage(), SharePageResult

### Community 55 - "blog/[slug]/opengraph-image.tsx"
Cohesion: 0.31
Nodes (7): GET(), RouteParams, alt, contentType, OpenGraphImage(), size, getBySlug()

### Community 56 - "Button"
Cohesion: 0.27
Nodes (6): EmptyState(), EmptyStateProps, { push }, Button, ButtonProps, buttonVariants

### Community 57 - "Module Pattern (Vertical Slices)"
Cohesion: 0.20
Nodes (10): Documentation System, React Query (Server State), Zustand (Client State), Feature Planning Workflow, Server/Client Boundary Rules, Zustand vs React Query Split, Testing Stack, Kebab-case Component Naming (+2 more)

### Community 58 - "Projection Vote Icon: Afable (Soft)"
Cohesion: 0.36
Nodes (10): Projection Vote Icon: Afable (Soft), Projection Vote Icon: Huge, Projection Vote Icon: Moderate, Projection Vote Icon: Strong, Season Vote Icon: Autumn (Leaf), Season Vote Icon: Spring (Sprout), Season Vote Icon: Summer (Flower), Season Vote Icon: Winter (Snowflake) (+2 more)

### Community 59 - "PWA App Branding"
Cohesion: 0.31
Nodes (9): Apple Touch Icon, PWA App Icon 192px, PWA App Icon 512px, Maskable PWA App Icon 512px, PWA App Branding, Promotional Banner 1, Promotional Banner 2, Promotional Banner (+1 more)

### Community 60 - "@prisma/client"
Cohesion: 0.19
Nodes (17): @prisma/client, server-only, GET(), POST(), GET(), db, UserWithoutPassword, getActive() (+9 more)

### Community 61 - "Decant Size Option"
Cohesion: 0.33
Nodes (7): Decant Bottle 10ml, Decant Bottle 5ml, Decant Size Option, Empty Search Illustration, Empty State UI Pattern, Google Logo, Google OAuth Login

### Community 62 - "Olfactive Notes Vocabulary"
Cohesion: 0.29
Nodes (7): Esclarea (Clary Sage) Olfactive Note Icon, Jasmine Olfactive Note Icon, Mandarina (Tangerine) Olfactive Note Icon, Moscada (Musk) Olfactive Note Icon, Olfactive Notes Vocabulary, Tabaco (Tobacco) Olfactive Note Icon, Vainilla (Vanilla) Olfactive Note Icon

### Community 63 - "perfume-box.tsx"
Cohesion: 0.32
Nodes (7): PerfumeBadge(), PerfumeBadgeProps, PerfumeBox(), PerfumeBoxProps, PerfumeBoxSkeleton(), PerfumePrice(), PerfumePriceProps

### Community 64 - "shared/components/index.ts"
Cohesion: 0.10
Nodes (20): NotePerfumes(), NotePerfumesProps, assignment, note, AboutPerfume(), AboutPerfumeProps, Experience(), Notes() (+12 more)

### Community 65 - "admin-coupon-form-modal.tsx"
Cohesion: 0.26
Nodes (8): createCoupon(), updateCoupon(), AdminCouponFormModal(), DISCOUNT_TYPE_OPTIONS, AdminFormSelect(), AdminFormSelectProps, options, getOptionalNumber()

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

### Community 79 - "admin-resource-manager.tsx"
Cohesion: 0.20
Nodes (10): AdminFormModal(), AdminFormModalProps, columns, items, { refresh }, AdminResourceDeleteModal(), AdminResourceDeleteModalProps, AdminResourceManagerProps (+2 more)

### Community 82 - "Night Mood Asset"
Cohesion: 0.67
Nodes (3): Night Mood Asset, Night Time-of-Day Concept, Sexy Mood Asset

### Community 88 - "home.tsx"
Cohesion: 0.16
Nodes (15): HomePageData, HomeProps, NewPerfumes(), NewPerfumesProps, BestSellers(), BestSellersProps, DesignerMarquee(), DesignerMarqueeProps (+7 more)

### Community 90 - "run.ts"
Cohesion: 0.29
Nodes (9): @testcontainers/postgresql, E2E_PORT, SERVER_POLL_INTERVAL_MS, SERVER_START_TIMEOUT_MS, Environment, main(), runCommand(), stopServer() (+1 more)

### Community 91 - "perfumes/actions.ts"
Cohesion: 0.09
Nodes (26): DELETE(), GET(), PUT(), RouteParams, GET(), POST(), { authenticateAdminMock, createMock }, generateMetadata() (+18 more)

### Community 92 - "reviews/actions.ts"
Cohesion: 0.16
Nodes (22): authenticate(), DELETE(), PUT(), RouteParams, authenticate(), GET(), POST(), SORT_VALUES (+14 more)

### Community 93 - "admin-perfumes-table.tsx"
Cohesion: 0.06
Nodes (45): @tanstack/react-table, NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS, SIMILAR_ACCORDS_LIMIT, getAuthHeaders(), createPerfume(), deletePerfume(), getPerfumes() (+37 more)

### Community 95 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (12): BlogPostPage(), generateMetadata(), getPost, PageProps, revalidate, sitemap(), getSitemapEntries(), getBlogPostingJsonLd() (+4 more)

### Community 96 - "use-posts.ts"
Cohesion: 0.39
Nodes (6): getPostBySlug(), getPosts(), GetPostsParams, PostsPageResult, usePost(), usePosts()

### Community 97 - "checkout.test.tsx"
Cohesion: 0.25
Nodes (5): metadata, Checkout(), item, { replace, createOrder, cartState, orderState }, user

### Community 98 - "useAuth"
Cohesion: 0.12
Nodes (15): createOrder(), getOrders(), AdminGuard(), { authState, replace }, { push, replace, loginMock, completeGoogleLoginMock, query }, AuthState, useAuth, User (+7 more)

### Community 99 - "admin-designer-form-modal.tsx"
Cohesion: 0.22
Nodes (11): createDesigner(), updateDesigner(), AdminDesignerFormModal(), CreateDesignerInput, CreateDesignerSchema, CreateDesignerSchemaBase, UpdateDesignerInput, UpdateDesignerPayload (+3 more)

### Community 100 - "admin-decant-form-modal.tsx"
Cohesion: 0.39
Nodes (7): createDecant(), updateDecant(), AdminDecantFormModal(), AdminDecantFormModalProps, AdminResourceFormProps, AdminPerfumeOption, Input

### Community 101 - "perfumes/[id]/vote/route.ts"
Cohesion: 0.48
Nodes (6): authenticate(), GET(), POST(), VALID_CATEGORIES, getUserVotes(), vote()

### Community 102 - "formatPrice"
Cohesion: 0.33
Nodes (6): AdminSalesChart(), AdminSalesChartProps, AdminMonthlySale, OrderSummary(), OrderSummaryProps, formatPrice()

### Community 103 - "vitest"
Cohesion: 0.10
Nodes (16): @testing-library/react, @testing-library/user-event, vitest, { deletePerfumeMock }, perfume, orders, { pathname, push }, submenu (+8 more)

### Community 104 - "useFavorites"
Cohesion: 0.30
Nodes (8): addFavorite(), getFavorites(), removeFavorite(), FavoriteButton(), FavoriteButtonProps, { toggle, favoritesState }, Favorites(), useFavorites()

### Community 105 - "accords/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 106 - "date-picker.tsx"
Cohesion: 0.40
Nodes (5): date-fns, react-day-picker, DatePicker, DatePickerProps, datePickerVariants

### Community 107 - "admin-catalog-form-modals.test.tsx"
Cohesion: 0.29
Nodes (9): createNote(), updateNote(), success, AdminNoteFormModal(), CreateNoteInput, CreateNoteSchema, UpdateNoteInput, UpdateNotePayload (+1 more)

### Community 108 - "orders/actions.ts"
Cohesion: 0.17
Nodes (13): web-push, configureWebPush(), ensureConfigured(), PushSubscriptionDto, sendPushNotification(), EXPIRED_STATUS_CODES, NewOrderPayload, notifyAdminsOnNewOrder() (+5 more)

### Community 109 - "admin/layout.tsx"
Cohesion: 0.47
Nodes (4): AdminLayout(), metadata, { state, verifyTokenMock, getAdminByIdMock, redirectMock }, getAdminById()

### Community 110 - "admin-coupons-manager.tsx"
Cohesion: 0.12
Nodes (18): POST(), deleteCoupon(), validateCouponCode(), AdminCouponsManager(), columns, { refreshMock, createCouponMock, updateCouponMock, deleteCouponMock }, DiscountCodeForm(), DiscountCodeFormProps (+10 more)

### Community 111 - "admin-navbar-components.test.tsx"
Cohesion: 0.29
Nodes (8): AdminSidebarToggle(), AdminSidebarToggleProps, AdminUserInfo(), AdminUserInfoProps, AdminNavbar(), admin, AdminState, useAdminStore

### Community 112 - "zod"
Cohesion: 0.05
Nodes (33): zod, CreateBannerInput, CreateBannerSchema, UpdateBannerInput, UpdateBannerSchema, CreatePostInput, CreatePostSchema, CreatePostSchemaBase (+25 more)

### Community 113 - "table-pagination.tsx"
Cohesion: 0.24
Nodes (5): TablePagination(), TablePaginationProps, PROPS, TableSummary(), TableSummaryProps

### Community 114 - "explorer.tsx"
Cohesion: 0.27
Nodes (5): ExplorerPage(), PageProps, Explorer(), ExplorerProps, { push, toggleLike }

### Community 115 - "app/opengraph-image.tsx"
Cohesion: 0.53
Nodes (3): alt, contentType, size

### Community 116 - "admin/components/index.ts"
Cohesion: 0.11
Nodes (20): AdminAccordsPage(), AdminDesignersPage(), getAdminList(), AdminAccordsManager(), AdminBrand(), AdminBrandProps, decant, perfume (+12 more)

### Community 117 - "notes/[id]/route.ts"
Cohesion: 0.39
Nodes (7): DELETE(), GET(), PUT(), RouteParams, getOne(), remove(), update()

### Community 118 - "admin-order-status-summary.tsx"
Cohesion: 0.47
Nodes (5): AdminOrderStatusSummary(), AdminOrderStatusSummaryProps, STATUS_STYLES, AdminOrderStatusSummary, orderStatusLabel()

### Community 119 - "review-sort-menu.tsx"
Cohesion: 0.47
Nodes (5): ReviewSortMenu(), ReviewSortMenuProps, SORT_OPTIONS, SortOption, ReviewSort

### Community 121 - "format-price.ts"
Cohesion: 0.21
Nodes (8): DEFAULT_LOCALE, CartItem(), CartItemProps, item, QuantityStepper(), QuantityStepperProps, FormatPriceOptions, PriceValue

### Community 122 - "designers/route.ts"
Cohesion: 0.70
Nodes (4): GET(), POST(), create(), getAll()

### Community 123 - "orders/route.ts"
Cohesion: 0.70
Nodes (4): authenticate(), GET(), POST(), getOrders()

### Community 124 - "@tanstack/react-query"
Cohesion: 0.16
Nodes (7): @tanstack/react-query, getActiveBanners(), getActiveVibes(), useBanners(), QueryProvider(), QueryProviderProps, useVibes()

### Community 125 - "json-ld.tsx"
Cohesion: 0.50
Nodes (3): JsonLd(), JsonLdProps, JsonLdValue

### Community 126 - "vibes/schema.ts"
Cohesion: 0.40
Nodes (4): CreateVibeInput, CreateVibeSchema, UpdateVibeInput, UpdateVibeSchema

### Community 127 - "admin-perfume-form-modal.test.tsx"
Cohesion: 0.40
Nodes (4): { createPerfumeMock, updatePerfumeMock }, designers, notes, perfume

## Knowledge Gaps
- **522 isolated node(s):** `$schema`, `plugin`, `eslintConfig`, `nextConfig`, `name` (+517 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 581 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `formatDate`, `like-button.tsx`, `cn`, `experience.tsx`, `reviews/types.ts`, `size-badge.tsx`, `rating-summary.tsx`, `slider.tsx`, `checkout/types.ts`, `review-card.tsx`, `next`, `admin-dashboard.tsx`, `search-input.tsx`, `use-debounce.ts`, `package.json`, `lucide-react`, `perfume/[slug]/page.tsx`, `app/layout.tsx`, `accords.ts`, `framer-motion`, `constants/index.ts`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `use-push-subscription.ts`, `api/auth.ts`, `admin-orders-table.tsx`, `image-upload.tsx`, `size-selector.tsx`, `use-cart.ts`, `checkout.tsx`, `cart.tsx`, `find-your-vibe.test.tsx`, `top-bar.tsx`, `Button`, `perfume-box.tsx`, `shared/components/index.ts`, `admin-coupon-form-modal.tsx`, `admin-resource-manager.tsx`, `home.tsx`, `perfumes/actions.ts`, `admin-perfumes-table.tsx`, `blog/[slug]/page.tsx`, `checkout.test.tsx`, `useAuth`, `admin-designer-form-modal.tsx`, `admin-decant-form-modal.tsx`, `formatPrice`, `vitest`, `useFavorites`, `date-picker.tsx`, `admin-catalog-form-modals.test.tsx`, `admin/layout.tsx`, `admin-coupons-manager.tsx`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `explorer.tsx`, `admin/components/index.ts`, `admin-order-status-summary.tsx`, `review-sort-menu.tsx`, `rating.tsx`, `format-price.ts`, `@tanstack/react-query`, `json-ld.tsx`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **Why does `@prisma/client` connect `@prisma/client` to `formatDate`, `experience.tsx`, `reviews/types.ts`, `admin-dashboard.tsx`, `seed.ts`, `package.json`, `lucide-react`, `use-tags.ts`, `accords.ts`, `framer-motion`, `constants/index.ts`, `admin/types.ts`, `admin-orders-table.tsx`, `coupons.ts`, `database.ts`, `perfumes/page.tsx`, `find-your-vibe.test.tsx`, `shared/components/index.ts`, `home.tsx`, `perfumes/actions.ts`, `reviews/actions.ts`, `admin-perfumes-table.tsx`, `blog/[slug]/page.tsx`, `use-posts.ts`, `admin-designer-form-modal.tsx`, `admin-catalog-form-modals.test.tsx`, `orders/actions.ts`, `admin-coupons-manager.tsx`, `admin/components/index.ts`, `admin-order-status-summary.tsx`, `@tanstack/react-query`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `formatDate`, `auth-cookie.ts`, `cn`, `experience.tsx`, `like-button.tsx`, `react`, `rating-summary.tsx`, `size-badge.tsx`, `checkout/types.ts`, `review-card.tsx`, `slider.tsx`, `admin-dashboard.tsx`, `search-input.tsx`, `package.json`, `admin-perfumes-table.test.tsx`, `lucide-react`, `perfume/[slug]/page.tsx`, `parsePaginationParams`, `framer-motion`, `constants/index.ts`, `admin/types.ts`, `perfume/[slug]/opengraph-image.tsx`, `api/auth.ts`, `image-upload.tsx`, `size-selector.tsx`, `use-cart.ts`, `checkout.tsx`, `cart.tsx`, `find-your-vibe.test.tsx`, `top-bar.tsx`, `Button`, `perfume-box.tsx`, `shared/components/index.ts`, `admin-coupon-form-modal.tsx`, `admin-resource-manager.tsx`, `home.tsx`, `perfumes/actions.ts`, `admin-perfumes-table.tsx`, `checkout.test.tsx`, `useAuth`, `formatPrice`, `useFavorites`, `admin-catalog-form-modals.test.tsx`, `admin/layout.tsx`, `admin-coupons-manager.tsx`, `admin-navbar-components.test.tsx`, `table-pagination.tsx`, `explorer.tsx`, `admin/components/index.ts`, `rating.tsx`, `format-price.ts`, `@tanstack/react-query`, `json-ld.tsx`, `admin-perfume-form-modal.test.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `eslintConfig` to the rest of the system?**
  _522 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `formatDate` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08108108108108109 - nodes in this community are weakly interconnected._
- **Should `experience.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12698412698412698 - nodes in this community are weakly interconnected._