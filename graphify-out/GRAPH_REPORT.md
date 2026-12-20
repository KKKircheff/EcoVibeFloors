# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 355 files · ~264,656 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1730 nodes · 3800 edges · 118 communities (97 shown, 21 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 116 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dfdec8ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 61|Community 61]]
- [[_COMMUNITY_Community 62|Community 62]]
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 64|Community 64]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 67|Community 67]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
- [[_COMMUNITY_Community 71|Community 71]]
- [[_COMMUNITY_Community 72|Community 72]]
- [[_COMMUNITY_Community 74|Community 74]]
- [[_COMMUNITY_Community 75|Community 75]]
- [[_COMMUNITY_Community 76|Community 76]]
- [[_COMMUNITY_Community 77|Community 77]]
- [[_COMMUNITY_Community 79|Community 79]]
- [[_COMMUNITY_Community 80|Community 80]]
- [[_COMMUNITY_Community 81|Community 81]]
- [[_COMMUNITY_Community 83|Community 83]]
- [[_COMMUNITY_Community 84|Community 84]]
- [[_COMMUNITY_Community 85|Community 85]]
- [[_COMMUNITY_Community 86|Community 86]]
- [[_COMMUNITY_Community 87|Community 87]]
- [[_COMMUNITY_Community 88|Community 88]]
- [[_COMMUNITY_Community 89|Community 89]]
- [[_COMMUNITY_Community 90|Community 90]]
- [[_COMMUNITY_Community 98|Community 98]]
- [[_COMMUNITY_Community 99|Community 99]]
- [[_COMMUNITY_Community 103|Community 103]]
- [[_COMMUNITY_Community 117|Community 117]]

## God Nodes (most connected - your core abstractions)
1. `generateMetadata()` - 54 edges
2. `buildAlternates()` - 45 edges
3. `PageLayoutContainer()` - 37 edges
4. `generateStaticParams()` - 32 edges
5. `BlogContent()` - 30 edges
6. `BlogTitle()` - 28 edges
7. `getStorageUrl()` - 28 edges
8. `routing` - 27 edges
9. `BaseValidator` - 23 edges
10. `FirebaseResult` - 23 edges

## Surprising Connections (you probably didn't know these)
- `productImageUrl()` --calls--> `getStorageUrl()`  [INFERRED]
  components/admin/products/ProductsTable.tsx → lib/utils/getStorageUrl.ts
- `generateStaticParams()` --calls--> `getAllProducts`  [INFERRED]
  app/[locale]/[collection]/[pattern]/[slug]/page.tsx → lib/firebase/admin-products.ts
- `CatalogueProductPage()` --calls--> `getPriceUnit()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/[slug]/page.tsx → types/products.ts
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/page.tsx → lib/seo.ts
- `CataloguePatternPage()` --calls--> `getProductsByCollectionAndPattern()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/page.tsx → lib/firebase/admin-products.ts

## Import Cycles
- None detected.

## Communities (118 total, 21 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (11): generateStaticParams(), generateMetadata(), BlogIndexPage(), ClickVinylPage(), CollectionsPage(), ContactPage(), GlueDownVinylPage(), HybridWoodPage() (+3 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (31): extractProduct(), parseDimensions(), parseNumber(), RawPage, readDom(), ScrapedProduct, paths, PRICE_LIST_FILES (+23 more)

### Community 2 - "Community 2"
Cohesion: 0.16
Nodes (7): ProductCollectionCard(), ProductCardSkeleton(), pulse, ProductCollectionCardSkeleton(), pulse, Props, borderRadius

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.14
Nodes (12): generateMetadata(), OakPageProps, OakConstruction(), OakCTA(), OakFeatures(), OakHero(), OakOilTreatment(), OakOverview() (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (58): chatModel, embeddingModel, embeddingProviderOptions, embedText(), ChunkMetadata, KnowledgeChunk, PageToScrape, VectorSearchResult (+50 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (51): AppearanceSchema, CertificationsSchema, DimensionsSchema, FinishingOptionsSchema, formatValidationErrors(), I18nContent, I18nContentSchema, ImageAltTextSchema (+43 more)

### Community 7 - "Community 7"
Cohesion: 0.08
Nodes (22): Appearance, buildImageUrl(), buildImageUrlByIndex(), Certifications, CollectionInfo, Dimensions, getCollectionThumbnails(), I18nContent (+14 more)

### Community 8 - "Community 8"
Cohesion: 0.15
Nodes (20): generateMetadata(), generateStaticParams(), Author, AUTHORS, getAllAuthorSlugs(), getAuthor(), AuthorByline(), AuthorBylineProps (+12 more)

### Community 9 - "Community 9"
Cohesion: 0.10
Nodes (26): ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB, UsersDB, BaseDocument, COLLECTIONS, BillingInfo (+18 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (31): EmptyBasketProps, HeroButtonProps, PrimaryActionButton(), ContactInfo, clearFormFields(), contactTemplate(), submit(), SampleBasketContext (+23 more)

### Community 11 - "Community 11"
Cohesion: 0.09
Nodes (33): Action, args, CATALOGUE_FIELDS, count(), Existing, averageProcessedBytes(), BucketLike, exists() (+25 more)

### Community 12 - "Community 12"
Cohesion: 0.14
Nodes (16): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, loadPDFFile(), ContentBlock (+8 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (19): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.16
Nodes (14): metadata, AuthContext, AuthContextType, AuthResult, onAuthStateChangedListener(), signIn(), signInWithGoogle(), signInWithGooglePopup() (+6 more)

### Community 15 - "Community 15"
Cohesion: 0.14
Nodes (24): AuthenticatedPriceProps, calculateShopPrice(), DEFAULT_PRICING_SETTINGS, DiscountGroup, marginFor(), netFromListPrice(), ProductCost, round2() (+16 more)

### Community 16 - "Community 16"
Cohesion: 0.16
Nodes (14): clickVinylCollection, glueDownVinylCollection, hyWoodCollection, oakCollection, hybridWoodCollection, asList(), db, main() (+6 more)

### Community 17 - "Community 17"
Cohesion: 0.23
Nodes (15): adminDb, buildRows(), Fail, loadPricingData(), recalculatePricesAction(), savePricingSettingsAction(), getPricingSettings(), getProductCosts() (+7 more)

### Community 18 - "Community 18"
Cohesion: 0.21
Nodes (6): app, firebaseConfig, storage, uploader, VINYL_CONFIGS, VinylImageUploader

### Community 19 - "Community 19"
Cohesion: 0.29
Nodes (12): main(), polishBulgarianText(), detectContentType(), main(), translateToBulgarian(), buildTranslationSystemPrompt(), callGemini(), callGeminiWithRetry() (+4 more)

### Community 20 - "Community 20"
Cohesion: 0.15
Nodes (12): candidates, currentSlugs, currentSrc, file, hits, legacyOnly, legacySlugs, legacySrc (+4 more)

### Community 21 - "Community 21"
Cohesion: 0.09
Nodes (21): getUrl(), handleCopy(), CollectionCard(), CollectionCardProps, CollectionCardSkeleton(), MinimalBlogPost, CollectionCardImageConfig, CollectionMetadata (+13 more)

### Community 22 - "Community 22"
Cohesion: 0.09
Nodes (39): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+31 more)

### Community 24 - "Community 24"
Cohesion: 0.16
Nodes (9): AuthLayout(), metadata, BlogLayout(), AuthProvider(), ToastProvider(), generateMetadata(), generateStaticParams(), Props (+1 more)

### Community 25 - "Community 25"
Cohesion: 0.26
Nodes (9): ProductCollectionCardProps, ProductCollectionGrid(), ProductCollectionProps, ClickVinylCollections(), GlueDownVinylCollections(), HybridWoodStyles(), OakPatterns(), OakStyles() (+1 more)

### Community 26 - "Community 26"
Cohesion: 0.23
Nodes (9): auth, PricingRow, PricingSettings, pricingSettingsSchema, PricingCostTable(), Props, MARGIN_COLLECTIONS, PricingSettingsForm() (+1 more)

### Community 27 - "Community 27"
Cohesion: 0.09
Nodes (36): generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams(), generateMetadata(), generateStaticParams(), ProductDetailPageProps (+28 more)

### Community 28 - "Community 28"
Cohesion: 0.27
Nodes (9): BlogCategoryBadge(), BlogPostCard(), BlogPostCardProps, getFirebaseStorageUrl(), BlogPostFormProps, BlogPostsTableProps, BlogPostGrid(), BlogPostGridProps (+1 more)

### Community 29 - "Community 29"
Cohesion: 0.15
Nodes (14): AuthorSlug, BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, BlogPostForm(), BlogPostFormValues, blogPostToFormValues() (+6 more)

### Community 30 - "Community 30"
Cohesion: 0.14
Nodes (16): handleMenuClose(), handleSignOut(), useAuth(), navRoutes, ADMIN_EMAILS, isAdminEmail(), AuthMenu(), AuthMenuProps (+8 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (12): FirebaseDB, StorageService, handleDelete(), FirebaseResult, PaginatedResult, QueryOptions, args, Collection (+4 more)

### Community 32 - "Community 32"
Cohesion: 0.18
Nodes (11): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, getAuthErrorTranslationKey(), handleRedirectResult(), checkForRedirectResult(), handleInputChange() (+3 more)

### Community 33 - "Community 33"
Cohesion: 0.38
Nodes (4): handleKeyDown(), handleNext(), handlePrevious(), ImageModalProps

### Community 34 - "Community 34"
Cohesion: 0.33
Nodes (5): API_ENDPOINTS, CURRENCY, DEFAULT_LOCALE, FLOORING_CATEGORIES, SUPPORTED_LOCALES

### Community 35 - "Community 35"
Cohesion: 0.21
Nodes (9): generateMetadata(), HybridWoodPageProps, HybridWoodCTA(), HybridWoodSpecs(), KeyInnovation(), Maintenance(), Sustainability(), generateMetadata() (+1 more)

### Community 36 - "Community 36"
Cohesion: 0.21
Nodes (5): HeroButtonProps, LanguageSelector(), Props, colors, palette

### Community 37 - "Community 37"
Cohesion: 0.10
Nodes (25): generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, sitemapLastMod, CategoryPage(), CategoryPageProps, generateMetadata() (+17 more)

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.26
Nodes (9): ALLOWED_ORIGINS, subscribeToNewsletter(), handleSubmit(), toRouteCollection(), revalidateBlogPost(), revalidateProduct(), revalidateTreatment(), NewsletterCard() (+1 more)

### Community 40 - "Community 40"
Cohesion: 0.27
Nodes (5): FloatingChatButton(), Locale, PublicChrome(), PublicChromeProps, UnderNavBar()

### Community 41 - "Community 41"
Cohesion: 0.17
Nodes (3): NavRoute, ItemProps, ItemProps

### Community 42 - "Community 42"
Cohesion: 0.11
Nodes (13): COLLECTIONS, getStoragePath(), SelectedImage, StorageImagePicker(), StorageImagePickerProps, ProductCardProps, ProductGridProps, CatalogueProductDetailProps (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (30): generateMetadata(), generateStaticParams(), TreatmentCard(), TreatmentCardProps, TreatmentCardSkeleton(), TreatmentGrid(), TreatmentGridProps, TreatmentSwatchGallery() (+22 more)

### Community 44 - "Community 44"
Cohesion: 0.21
Nodes (8): ClickVinylPageProps, generateMetadata(), ClickTechnology(), ClickVinylCTA(), ClickVinylHero(), generateMetadata(), WhatIsClickVinylPageProps, WhatIsClickVinylHero()

### Community 45 - "Community 45"
Cohesion: 0.40
Nodes (4): IntlMessages, Messages, NestedKeys, TranslationKey

### Community 46 - "Community 46"
Cohesion: 0.50
Nodes (5): bg.json Messages Translation, Bulgarian Translation Quality Improvement, en.json Messages Translation, hybrid-wood.json Translation, Translation Refinement Task

### Community 47 - "Community 47"
Cohesion: 0.44
Nodes (8): api_key(), call(), complete(), main(), Write product texts with the Gemini API (gemini-helium, paid key) instead of the, read(), shared_prefix(), wanted()

### Community 48 - "Community 48"
Cohesion: 0.50
Nodes (3): nextConfig, withBundleAnalyzer, withNextIntl

### Community 49 - "Community 49"
Cohesion: 0.15
Nodes (9): ChatAssistant(), ChatAssistantProps, MarkdownBlockProps, MarkdownComponents, MarkdownRenderer(), MarkdownRendererProps, MemoizedMarkdownBlock, ChatPageProps (+1 more)

### Community 50 - "Community 50"
Cohesion: 0.21
Nodes (8): generateMetadata(), GlueDownVinylPageProps, DrybackTechnology(), GlueDownVinylCTA(), GlueDownVinylHero(), generateMetadata(), WhatIsGlueDownVinylPageProps, WhatIsGlueDownVinylHero()

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (11): AccessibilityPageProps, BreadcrumbItem, BreadcrumbProps, GdprPageProps, PathNames, routing, PrivacyPolicyPageProps, config (+3 more)

### Community 55 - "Community 55"
Cohesion: 0.27
Nodes (6): CollectionHero(), CollectionHeroProps, LearnMoreLink(), LearnMoreLinkProps, OakHero(), HybridWoodHero()

### Community 56 - "Community 56"
Cohesion: 0.33
Nodes (4): HeroButton(), HeroButtonProps, ProductCtaProps, scrollToEndOfElement()

### Community 57 - "Community 57"
Cohesion: 0.31
Nodes (7): CollectionsGrid(), CollectionsGridProps, getProductBySku(), CollectionCardImages, getCollectionCardImages(), getImageUrl(), ImageConfig

### Community 59 - "Community 59"
Cohesion: 0.19
Nodes (8): BlogPostsTable(), CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage(), BlogPostsDB

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (33): EditProductPage(), ProductsDB, NewProductPage(), imageLabel(), imageRole(), AdminProductsPage(), CATALOGUE_KEYS, catalogueFields() (+25 more)

### Community 61 - "Community 61"
Cohesion: 0.67
Nodes (3): fix(), R, walk()

### Community 63 - "Community 63"
Cohesion: 0.38
Nodes (4): ImageModalProps, handleKeyDown(), handleNext(), handlePrevious()

### Community 66 - "Community 66"
Cohesion: 0.14
Nodes (23): generateMetadata(), getCollectionLastModified(), sitemap(), formatDate(), getAllBlogPosts(), getBlogPostBySlug(), getBlogStaticParams(), getPublishedBlogPosts() (+15 more)

### Community 72 - "Community 72"
Cohesion: 0.13
Nodes (11): GrayActionButton(), FeatureCardProps, FeatureImageCard(), ImageTextGrid(), ImageTextGridProps, Props, baseTheme, caveat (+3 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (23): BlogLayoutProps, BlogIndexPageProps, generateMetadata(), CollectionsHero(), CollectionsPageProps, generateMetadata(), ContactHero(), ContactPageProps (+15 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (21): HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps, HeroButtonConfig, HeroContent(), HeroContentProps, HeroWrapper(), HeroWrapperProps (+13 more)

### Community 80 - "Community 80"
Cohesion: 0.13
Nodes (12): AdminLayout(), FooterLinkKeys, Props, {Link, redirect, usePathname, useRouter, getPathname}, useAdminAuth(), AdminGuard(), AdminGuardProps, AdminHeader() (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.19
Nodes (13): BlogCategoryBadgeProps, BlogTranslationFormValues, BlogSources(), BlogSourcesProps, extractPreH2Blocks(), BlogArticleBodyProps, BlogHeroImage(), BlogHeroImageProps (+5 more)

### Community 86 - "Community 86"
Cohesion: 0.40
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.17
Nodes (6): BlogContent(), BlogContentProps, BlogSubtitle(), BlogSubtitleProps, BlogTitle(), BlogTitleProps

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (17): FeatureIconCard(), FeatureIconCardProps, ClickIcon(), ClickIconProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.33
Nodes (3): FooterSocialGroup(), Props, breakpoints

### Community 99 - "Community 99"
Cohesion: 0.47
Nodes (3): bucket, db, write

### Community 117 - "Community 117"
Cohesion: 0.12
Nodes (20): generateMetadata(), PatternPageProps, PatternPageProps, generateMetadata(), PatternPageProps, COLLECTION_ALIASES, getProductsByCollectionAndPattern(), isPublic() (+12 more)

## Knowledge Gaps
- **391 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `ProductPageProps`, `PatternPageProps` (+386 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateMetadata()` connect `Community 0` to `Community 66`, `Community 8`, `Community 59`, `Community 74`, `Community 43`, `Community 52`, `Community 117`, `Community 26`, `Community 27`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `getStorageUrl()` connect `Community 27` to `Community 0`, `Community 5`, `Community 37`, `Community 42`, `Community 57`, `Community 60`, `Community 25`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `FirebaseResult` connect `Community 31` to `Community 9`, `Community 22`, `Community 14`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `generateMetadata()` (e.g. with `getAuthor()` and `getBlogPostBySlug()`) actually correct?**
  _`generateMetadata()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 8 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getAllAuthorSlugs()` and `getBlogStaticParams()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _396 weakly-connected nodes found - possible documentation gaps or missing edges._