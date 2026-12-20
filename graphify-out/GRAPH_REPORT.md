# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 336 files · ~263,520 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1701 nodes · 3633 edges · 130 communities (106 shown, 24 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 93 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66c61d78`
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
- [[_COMMUNITY_Community 100|Community 100]]
- [[_COMMUNITY_Community 101|Community 101]]
- [[_COMMUNITY_Community 102|Community 102]]
- [[_COMMUNITY_Community 103|Community 103]]
- [[_COMMUNITY_Community 104|Community 104]]
- [[_COMMUNITY_Community 105|Community 105]]
- [[_COMMUNITY_Community 106|Community 106]]
- [[_COMMUNITY_Community 107|Community 107]]
- [[_COMMUNITY_Community 108|Community 108]]
- [[_COMMUNITY_Community 109|Community 109]]
- [[_COMMUNITY_Community 110|Community 110]]
- [[_COMMUNITY_Community 111|Community 111]]
- [[_COMMUNITY_Community 112|Community 112]]
- [[_COMMUNITY_Community 117|Community 117]]

## God Nodes (most connected - your core abstractions)
1. `buildAlternates()` - 33 edges
2. `PageLayoutContainer()` - 29 edges
3. `generateStaticParams()` - 28 edges
4. `Product` - 25 edges
5. `routing` - 23 edges
6. `BaseValidator` - 23 edges
7. `getStorageUrl()` - 23 edges
8. `FirebaseResult` - 23 edges
9. `BlogContent()` - 18 edges
10. `StorageService` - 18 edges

## Surprising Connections (you probably didn't know these)
- `productImageUrl()` --calls--> `getStorageUrl()`  [INFERRED]
  components/admin/products/ProductsTable.tsx → lib/utils/getStorageUrl.ts
- `generateStaticParams()` --calls--> `getAllProducts`  [INFERRED]
  app/[locale]/[collection]/[pattern]/[slug]/page.tsx → lib/firebase/admin-products.ts
- `CatalogueProductPage()` --calls--> `isCatalogueCollection()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/[slug]/page.tsx → lib/products/catalogue.ts
- `CatalogueProductPage()` --calls--> `getPriceUnit()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/[slug]/page.tsx → types/products.ts
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/[collection]/[pattern]/page.tsx → lib/seo.ts

## Import Cycles
- None detected.

## Communities (130 total, 24 thin omitted)

### Community 1 - "Community 1"
Cohesion: 0.18
Nodes (19): paths, PRICE_LIST_FILES, root, scraperDir, flag(), main(), outFile(), Row (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.17
Nodes (8): TreatmentCard(), TreatmentCardProps, TreatmentCardSkeleton(), TreatmentGrid(), TreatmentGridProps, TreatmentSwatchGallery(), TreatmentSwatchGalleryProps, OakTreatment

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.09
Nodes (39): CategoryProducts(), CategoryProductsProps, FilterableProductGrid(), FilterableProductGridProps, Translate, FilterGroup(), FilterGroupOption, FilterGroupProps (+31 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (59): chatModel, embeddingModel, embeddingProviderOptions, embedText(), ChunkMetadata, KnowledgeChunk, PageToScrape, VectorSearchResult (+51 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (51): AppearanceSchema, CertificationsSchema, DimensionsSchema, FinishingOptionsSchema, formatValidationErrors(), I18nContent, I18nContentSchema, ImageAltTextSchema (+43 more)

### Community 7 - "Community 7"
Cohesion: 0.09
Nodes (21): Appearance, buildImageUrl(), buildImageUrlByIndex(), Certifications, CollectionInfo, Dimensions, getCollectionThumbnails(), I18nContent (+13 more)

### Community 8 - "Community 8"
Cohesion: 0.20
Nodes (14): generateMetadata(), generateStaticParams(), AUTHORS, AuthorSlug, getAllAuthorSlugs(), getAuthor(), BlogPostFormBasicSection(), HeroImagePreview() (+6 more)

### Community 9 - "Community 9"
Cohesion: 0.13
Nodes (22): collections, collectionUtils, FIRESTORE_INDEXES, getDocRef, ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB (+14 more)

### Community 10 - "Community 10"
Cohesion: 0.11
Nodes (20): AddItemResult, SampleBasketContext, SampleBasketContextType, SampleBasketProvider(), SampleItem, ToastContext, ToastContextType, ToastProvider() (+12 more)

### Community 11 - "Community 11"
Cohesion: 0.10
Nodes (27): main(), Action, args, CATALOGUE_FIELDS, count(), Existing, averageProcessedBytes(), listStoragePaths() (+19 more)

### Community 12 - "Community 12"
Cohesion: 0.12
Nodes (14): CollectionHero(), CollectionHeroProps, generateMetadata(), HybridWoodPageProps, LearnMoreLink(), LearnMoreLinkProps, OakHero(), generateMetadata() (+6 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (19): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.17
Nodes (15): AdminLayout(), metadata, AuthContext, AuthContextType, AuthResult, handleRedirectResult(), onAuthStateChangedListener(), signIn() (+7 more)

### Community 15 - "Community 15"
Cohesion: 0.29
Nodes (12): generateMetadata(), generateStaticParams(), TreatmentDetailPage(), TreatmentDetailPageProps, getAllTreatments(), getTreatmentBySlug(), getTreatmentCategories(), getTreatmentCount() (+4 more)

### Community 16 - "Community 16"
Cohesion: 0.16
Nodes (14): clickVinylCollection, glueDownVinylCollection, hyWoodCollection, oakCollection, hybridWoodCollection, asList(), db, main() (+6 more)

### Community 17 - "Community 17"
Cohesion: 0.23
Nodes (10): Author, AuthorByline(), AuthorBylineProps, BlogTranslationFormValues, BlogPostHeader(), BlogPostHeaderProps, BlogJsonLd(), BlogJsonLdProps (+2 more)

### Community 18 - "Community 18"
Cohesion: 0.21
Nodes (6): app, firebaseConfig, storage, uploader, VINYL_CONFIGS, VinylImageUploader

### Community 19 - "Community 19"
Cohesion: 0.29
Nodes (12): main(), polishBulgarianText(), detectContentType(), main(), translateToBulgarian(), buildTranslationSystemPrompt(), callGemini(), callGeminiWithRetry() (+4 more)

### Community 20 - "Community 20"
Cohesion: 0.17
Nodes (10): getValidTreatmentSlugs(), isValidTreatmentSlug(), TreatmentCategory, TreatmentCharacteristics, TreatmentCollection, TreatmentCollectionMetadata, TreatmentI18n, TreatmentImageAlt (+2 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (45): getUrl(), handleCopy(), CollectionCard(), CollectionCardProps, CollectionsGrid(), CollectionsGridProps, CollectionCardSkeleton(), getProductBySku() (+37 more)

### Community 22 - "Community 22"
Cohesion: 0.23
Nodes (5): ProductCollectionCard(), ProductCollectionCardProps, ProductCollectionCardSkeleton(), pulse, ProductCollectionProps

### Community 24 - "Community 24"
Cohesion: 0.11
Nodes (11): AuthProvider(), Locale, NavRoute, navRoutes, PathNames, PublicChrome(), PublicChromeProps, Props (+3 more)

### Community 25 - "Community 25"
Cohesion: 0.11
Nodes (32): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+24 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (58): ALLOWED_ORIGINS, subscribeToNewsletter(), adminDb, app, auth, firebaseConfig, handleSubmit(), AuthenticatedPriceProps (+50 more)

### Community 27 - "Community 27"
Cohesion: 0.21
Nodes (16): generateStaticParams(), generateMetadata(), generateStaticParams(), getAllProducts, getProductBySlug(), isParquetSource(), ProductJsonLd(), ProductJsonLdProps (+8 more)

### Community 28 - "Community 28"
Cohesion: 0.33
Nodes (8): BlogPostCard(), BlogPostCardProps, formatDate(), getFirebaseStorageUrl(), BlogPostFormProps, BlogPostsTableProps, BlogPostGridProps, BlogPost

### Community 29 - "Community 29"
Cohesion: 0.14
Nodes (14): BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, BlogPostForm(), BlogPostFormValues, blogPostToFormValues(), defaultValues (+6 more)

### Community 30 - "Community 30"
Cohesion: 0.16
Nodes (15): handleMenuClose(), handleSignOut(), useAuth(), useSampleBasket(), ADMIN_EMAILS, isAdminEmail(), AuthMenu(), AuthMenuProps (+7 more)

### Community 31 - "Community 31"
Cohesion: 0.13
Nodes (10): FirebaseDB, handleDelete(), PaginatedResult, QueryOptions, args, Collection, collectionPath, multiplier (+2 more)

### Community 32 - "Community 32"
Cohesion: 0.33
Nodes (7): getAuthErrorTranslationKey(), checkForRedirectResult(), handleGoogleSignIn(), handleInputChange(), handleSubmit(), handleTabChange(), validateForm()

### Community 33 - "Community 33"
Cohesion: 0.38
Nodes (4): handleKeyDown(), handleNext(), handlePrevious(), ImageModalProps

### Community 34 - "Community 34"
Cohesion: 0.33
Nodes (5): API_ENDPOINTS, CURRENCY, DEFAULT_LOCALE, FLOORING_CATEGORIES, SUPPORTED_LOCALES

### Community 35 - "Community 35"
Cohesion: 0.11
Nodes (12): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, EmptyBasketProps, HeroButtonProps, PrimaryActionButton(), {Link, redirect, usePathname, useRouter, getPathname} (+4 more)

### Community 37 - "Community 37"
Cohesion: 0.19
Nodes (13): generateMetadata(), PatternPageProps, CategoryPage(), CategoryPageProps, generateMetadata(), MobileShowroomCta(), MobileShowroomCtaProps, CataloguePatternPage() (+5 more)

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.23
Nodes (5): pulse, Props, Props, borderRadius, breakpoints

### Community 40 - "Community 40"
Cohesion: 0.15
Nodes (7): GrayActionButton(), HeroButtonProps, FloatingChatButton(), Props, colors, heroTextsbackground, palette

### Community 41 - "Community 41"
Cohesion: 0.20
Nodes (3): BreadcrumbItem, BreadcrumbProps, GdprPageProps

### Community 42 - "Community 42"
Cohesion: 0.16
Nodes (15): ProductCard(), ProductCardProps, ProductCardSkeleton(), getProductsByDesignFamily(), ProductGridProps, AuthenticatedPrice(), CatalogueProductDetail(), CatalogueProductDetailProps (+7 more)

### Community 43 - "Community 43"
Cohesion: 0.22
Nodes (9): COLLECTION_ALIASES, isPublic(), serialize(), PARQUET_SOURCE_COLLECTIONS, isPublicStatus(), isRetiredProduct(), RETIRED_COLLECTIONS, envs (+1 more)

### Community 44 - "Community 44"
Cohesion: 0.15
Nodes (10): ProductsDB, AdminProductsPage(), COLLECTION_LABELS, productImageUrl(), ProductsTable(), ProductsTableProps, SortDir, SortField (+2 more)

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
Cohesion: 0.22
Nodes (5): routing, config, intlMiddleware, proxy(), TermsOfServicePageProps

### Community 52 - "Community 52"
Cohesion: 0.13
Nodes (7): AccessibilityPageProps, PageLayoutContainer(), Props, PrivacyPolicyPageProps, metadata, SampleBasketPage(), layoutPaddings

### Community 55 - "Community 55"
Cohesion: 0.24
Nodes (7): SpecRow, Translate, ProductSpecs(), ProductSpecsProps, SpecCategory, SpecItem, HybridWoodSpecs()

### Community 56 - "Community 56"
Cohesion: 0.20
Nodes (9): BulkPricing, Certification, Discount, Product, ProductAvailability, ProductCategory, ProductImage, ProductPricing (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.25
Nodes (10): BlogCategoryBadge(), BlogCategoryBadgeProps, BlogSources(), BlogSourcesProps, extractPreH2Blocks(), BlogArticleBodyProps, BlogHeroImage(), BlogHeroImageProps (+2 more)

### Community 58 - "Community 58"
Cohesion: 0.17
Nodes (13): generateMetadata(), COLLECTIONS, getStoragePath(), SelectedImage, StorageImagePickerProps, buildCatalogueProductMetadata(), AdminDashboardPage(), CatalogueProductPage() (+5 more)

### Community 59 - "Community 59"
Cohesion: 0.15
Nodes (10): BlogPostsTable(), CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage(), StorageImagePicker() (+2 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (25): EditProductPage(), NewProductPage(), imageLabel(), imageRole(), CATALOGUE_KEYS, catalogueFields(), defaultValues, formValuesToProduct() (+17 more)

### Community 61 - "Community 61"
Cohesion: 0.67
Nodes (3): fix(), R, walk()

### Community 63 - "Community 63"
Cohesion: 0.29
Nodes (6): AuthLayout(), metadata, BlogLayout(), BlogLayoutProps, generateMetadata(), generateStaticParams()

### Community 66 - "Community 66"
Cohesion: 0.20
Nodes (13): generateMetadata(), BlogIndexPage(), getAllBlogPosts(), getBlogPostBySlug(), getBlogStaticParams(), getPublishedBlogPosts(), serialize(), BlogSchemaType (+5 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (12): FeatureCardProps, FeatureImageCard(), ImageTextGrid(), ImageTextGridProps, Props, baseTheme, caveat, luxuryTheme (+4 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (18): BlogIndexPageProps, generateMetadata(), CollectionsHero(), CollectionsPage(), CollectionsPageProps, generateMetadata(), ContactHero(), ContactPageProps (+10 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (18): HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps, HeroButtonConfig, HeroContent(), HeroContentProps, HeroWrapper(), HeroWrapperProps (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.30
Nodes (5): AdminHeader(), AdminHeaderProps, AdminSidebar(), UnderNavBar(), navbarHeight

### Community 85 - "Community 85"
Cohesion: 0.20
Nodes (14): getRelatedBlogPosts(), extractTocBlock(), getText(), InlineSegment, normalizeDashes(), parseBlocks(), parser, processNode() (+6 more)

### Community 86 - "Community 86"
Cohesion: 0.40
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (35): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, HeroButton(), HeroButtonProps (+27 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (13): FeatureIconCard(), FeatureIconCardProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps, TreeIcon(), TreeIconProps (+5 more)

### Community 98 - "Community 98"
Cohesion: 0.28
Nodes (5): ContactInfo, clearFormFields(), contactTemplate(), submit(), CustomTextFieldProps

### Community 99 - "Community 99"
Cohesion: 0.25
Nodes (5): RETIRED_COLLECTIONS, write, bucket, db, write

### Community 100 - "Community 100"
Cohesion: 0.32
Nodes (4): footerData, FooterLinkKeys, FooterProps, FooterSocialGroup()

### Community 102 - "Community 102"
Cohesion: 0.43
Nodes (5): ProductCollectionGrid(), HybridWoodStyles(), OakPatterns(), getStyleCardImages(), StyleCardImages

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (4): FooterLinkKeys, Props, DesignFamilyLinksProps, FamilyLink

### Community 105 - "Community 105"
Cohesion: 0.43
Nodes (6): extractProduct(), parseDimensions(), parseNumber(), RawPage, readDom(), ScrapedProduct

### Community 106 - "Community 106"
Cohesion: 0.32
Nodes (7): BucketLike, exists(), ImageRef, imagesDir, ProcessedImage, processImage(), sleep()

### Community 107 - "Community 107"
Cohesion: 0.33
Nodes (4): getCollectionLastModified(), sitemap(), sitemapLastMod, CATALOGUE_COLLECTIONS

### Community 108 - "Community 108"
Cohesion: 0.38
Nodes (4): ImageModalProps, handleKeyDown(), handleNext(), handlePrevious()

### Community 109 - "Community 109"
Cohesion: 0.48
Nodes (6): cells(), ensureUnzipped(), euro(), loadArticleNumbers(), PriceListEntry, productLineOf()

### Community 110 - "Community 110"
Cohesion: 0.40
Nodes (4): FLAG_IMAGES, FLAG_STRIPES, OriginBadgeProps, ProductOrigin

### Community 111 - "Community 111"
Cohesion: 0.47
Nodes (4): useAdminAuth(), AdminGuard(), AdminGuardProps, AdminLoginPage()

### Community 117 - "Community 117"
Cohesion: 0.22
Nodes (9): generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, getProductsByCollectionAndPattern(), ProductGrid(), HybridWoodPatternPage(), OakPatternPage() (+1 more)

## Knowledge Gaps
- **401 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `ProductPageProps`, `PatternPageProps` (+396 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `FirebaseResult` connect `Community 36` to `Community 25`, `Community 14`, `Community 9`, `Community 31`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `Product` connect `Community 42` to `Community 99`, `Community 4`, `Community 7`, `Community 9`, `Community 43`, `Community 44`, `Community 16`, `Community 55`, `Community 58`, `Community 60`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `getStorageUrl()` connect `Community 58` to `Community 5`, `Community 37`, `Community 102`, `Community 42`, `Community 44`, `Community 21`, `Community 27`, `Community 60`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getAllAuthorSlugs()` and `getBlogStaticParams()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _406 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._