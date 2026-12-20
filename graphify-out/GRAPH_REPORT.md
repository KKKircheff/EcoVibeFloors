# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 326 files · ~230,715 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1615 nodes · 3465 edges · 121 communities (91 shown, 30 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e78af373`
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
- [[_COMMUNITY_Community 70|Community 70]]
- [[_COMMUNITY_Community 71|Community 71]]
- [[_COMMUNITY_Community 72|Community 72]]
- [[_COMMUNITY_Community 74|Community 74]]
- [[_COMMUNITY_Community 75|Community 75]]
- [[_COMMUNITY_Community 79|Community 79]]
- [[_COMMUNITY_Community 80|Community 80]]
- [[_COMMUNITY_Community 81|Community 81]]
- [[_COMMUNITY_Community 82|Community 82]]
- [[_COMMUNITY_Community 83|Community 83]]
- [[_COMMUNITY_Community 84|Community 84]]
- [[_COMMUNITY_Community 85|Community 85]]
- [[_COMMUNITY_Community 86|Community 86]]
- [[_COMMUNITY_Community 87|Community 87]]
- [[_COMMUNITY_Community 88|Community 88]]
- [[_COMMUNITY_Community 89|Community 89]]
- [[_COMMUNITY_Community 90|Community 90]]
- [[_COMMUNITY_Community 103|Community 103]]
- [[_COMMUNITY_Community 117|Community 117]]

## God Nodes (most connected - your core abstractions)
1. `generateMetadata()` - 64 edges
2. `buildAlternates()` - 41 edges
3. `generateStaticParams()` - 38 edges
4. `PageLayoutContainer()` - 33 edges
5. `BlogContent()` - 30 edges
6. `BlogTitle()` - 28 edges
7. `routing` - 24 edges
8. `BaseValidator` - 23 edges
9. `FirebaseResult` - 23 edges
10. `getStorageUrl()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `productImageUrl()` --calls--> `getStorageUrl()`  [INFERRED]
  components/admin/products/ProductsTable.tsx → lib/utils/getStorageUrl.ts
- `generateStaticParams()` --calls--> `getAllAuthorSlugs()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/authors/authors.ts
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/seo.ts
- `AuthorPage()` --calls--> `getBlogPostsByAuthor()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/firebase/blog.ts
- `generateStaticParams()` --calls--> `getAllAuthorSlugs()`  [INFERRED]
  app/[locale]/blog/[slug]/page.tsx → lib/authors/authors.ts

## Import Cycles
- None detected.

## Communities (121 total, 30 thin omitted)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (31): extractProduct(), parseDimensions(), parseNumber(), RawPage, readDom(), ScrapedProduct, paths, PRICE_LIST_FILES (+23 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (29): CollectionCard(), CollectionCardProps, ProductCollectionCard(), ProductCollectionCardProps, CollectionsGrid(), CollectionsGridProps, CollectionCardSkeleton(), ProductCollectionCardSkeleton() (+21 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (59): chatModel, embeddingModel, embeddingProviderOptions, embedText(), ChunkMetadata, KnowledgeChunk, PageToScrape, VectorSearchResult (+51 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (51): AppearanceSchema, CertificationsSchema, DimensionsSchema, FinishingOptionsSchema, formatValidationErrors(), I18nContent, I18nContentSchema, ImageAltTextSchema (+43 more)

### Community 7 - "Community 7"
Cohesion: 0.08
Nodes (22): Appearance, buildImageUrl(), buildImageUrlByIndex(), Certifications, CollectionInfo, Dimensions, getCollectionThumbnails(), I18nContent (+14 more)

### Community 8 - "Community 8"
Cohesion: 0.16
Nodes (18): generateMetadata(), generateStaticParams(), Author, AUTHORS, getAllAuthorSlugs(), getAuthor(), AuthorByline(), AuthorBylineProps (+10 more)

### Community 9 - "Community 9"
Cohesion: 0.18
Nodes (16): ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB, UsersDB, BaseDocument, BillingInfo, Order (+8 more)

### Community 10 - "Community 10"
Cohesion: 0.14
Nodes (17): SampleBasketContext, SampleBasketContextType, SampleBasketProvider(), SampleItem, useSampleBasket(), useToast(), ProductActions(), ProductActionsProps (+9 more)

### Community 11 - "Community 11"
Cohesion: 0.13
Nodes (17): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+9 more)

### Community 12 - "Community 12"
Cohesion: 0.15
Nodes (15): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, ContentBlock, getText() (+7 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (19): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.14
Nodes (20): AuthContext, AuthContextType, AuthResult, getAuthErrorTranslationKey(), handleRedirectResult(), onAuthStateChangedListener(), sendVerificationEmail(), signIn() (+12 more)

### Community 15 - "Community 15"
Cohesion: 0.25
Nodes (4): imageLabel(), imageRole(), ProductImageManager(), ProductImageManagerProps

### Community 16 - "Community 16"
Cohesion: 0.15
Nodes (15): clickVinylCollection, glueDownVinylCollection, hyWoodCollection, oakCollection, hybridWoodCollection, asList(), db, main() (+7 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (44): ALLOWED_ORIGINS, subscribeToNewsletter(), adminDb, auth, handleSubmit(), buildRows(), Fail, loadPricingData() (+36 more)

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
Cohesion: 0.19
Nodes (11): getUrl(), handleCopy(), MinimalBlogPost, BlogShareCard(), BlogShareCardProps, BlogSidebarProps, categoryCollectionMap, categoryRouteMap (+3 more)

### Community 22 - "Community 22"
Cohesion: 0.13
Nodes (22): collections, collectionUtils, FIRESTORE_INDEXES, getDocRef, AppError, ERROR_CODES, ERROR_MESSAGES, ErrorMessages (+14 more)

### Community 24 - "Community 24"
Cohesion: 0.10
Nodes (14): BlogLayout(), FloatingChatButton(), AuthProvider(), ToastContext, ToastContextType, ToastProvider(), Locale, PublicChrome() (+6 more)

### Community 27 - "Community 27"
Cohesion: 0.12
Nodes (32): generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams() (+24 more)

### Community 28 - "Community 28"
Cohesion: 0.33
Nodes (8): BlogPostCard(), BlogPostCardProps, formatDate(), getFirebaseStorageUrl(), BlogPostFormProps, BlogPostsTableProps, BlogPostGridProps, BlogPost

### Community 29 - "Community 29"
Cohesion: 0.15
Nodes (14): AuthorSlug, BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, BlogPostForm(), BlogPostFormValues, blogPostToFormValues() (+6 more)

### Community 30 - "Community 30"
Cohesion: 0.11
Nodes (12): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, handleMenuClose(), handleSignOut(), useAuth(), AuthMenu() (+4 more)

### Community 31 - "Community 31"
Cohesion: 0.13
Nodes (10): FirebaseDB, handleDelete(), PaginatedResult, QueryOptions, args, Collection, collectionPath, multiplier (+2 more)

### Community 32 - "Community 32"
Cohesion: 0.20
Nodes (9): BulkPricing, Certification, Discount, Product, ProductAvailability, ProductCategory, ProductImage, ProductPricing (+1 more)

### Community 33 - "Community 33"
Cohesion: 0.38
Nodes (4): handleKeyDown(), handleNext(), handlePrevious(), ImageModalProps

### Community 34 - "Community 34"
Cohesion: 0.33
Nodes (5): API_ENDPOINTS, CURRENCY, DEFAULT_LOCALE, FLOORING_CATEGORIES, SUPPORTED_LOCALES

### Community 36 - "Community 36"
Cohesion: 0.11
Nodes (9): EmptyBasketProps, PrimaryActionButton(), FooterLinkKeys, Props, {Link, redirect, usePathname, useRouter, getPathname}, metadata, NotFoundLayout(), handleBackHome() (+1 more)

### Community 37 - "Community 37"
Cohesion: 0.40
Nodes (3): getCollectionLastModified(), sitemap(), sitemapLastMod

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.20
Nodes (4): EditProductPage(), NewProductPage(), ProductForm(), productToFormValues()

### Community 40 - "Community 40"
Cohesion: 0.17
Nodes (12): navRoutes, ADMIN_EMAILS, isAdminEmail(), Props, LanguageSelector(), Props, Navbar(), Props (+4 more)

### Community 41 - "Community 41"
Cohesion: 0.17
Nodes (3): NavRoute, ItemProps, ItemProps

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (30): generateMetadata(), generateStaticParams(), TreatmentCard(), TreatmentCardProps, TreatmentCardSkeleton(), TreatmentGrid(), TreatmentGridProps, TreatmentSwatchGallery() (+22 more)

### Community 44 - "Community 44"
Cohesion: 0.28
Nodes (5): ContactInfo, clearFormFields(), contactTemplate(), submit(), CustomTextFieldProps

### Community 45 - "Community 45"
Cohesion: 0.40
Nodes (4): IntlMessages, Messages, NestedKeys, TranslationKey

### Community 46 - "Community 46"
Cohesion: 0.50
Nodes (5): bg.json Messages Translation, Bulgarian Translation Quality Improvement, en.json Messages Translation, hybrid-wood.json Translation, Translation Refinement Task

### Community 48 - "Community 48"
Cohesion: 0.50
Nodes (3): nextConfig, withBundleAnalyzer, withNextIntl

### Community 49 - "Community 49"
Cohesion: 0.15
Nodes (9): ChatAssistant(), ChatAssistantProps, MarkdownBlockProps, MarkdownComponents, MarkdownRenderer(), MarkdownRendererProps, MemoizedMarkdownBlock, ChatPageProps (+1 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (11): AccessibilityPageProps, BreadcrumbItem, BreadcrumbProps, GdprPageProps, PathNames, routing, PrivacyPolicyPageProps, config (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (15): BlogPostsTable(), CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage(), COLLECTIONS (+7 more)

### Community 60 - "Community 60"
Cohesion: 0.13
Nodes (14): ProductCardProps, ProductsDB, ProductGridProps, AdminProductsPage(), ProductFormProps, COLLECTION_LABELS, productImageUrl(), ProductsTable() (+6 more)

### Community 63 - "Community 63"
Cohesion: 0.38
Nodes (4): ImageModalProps, handleKeyDown(), handleNext(), handlePrevious()

### Community 64 - "Community 64"
Cohesion: 0.19
Nodes (7): footerData, FooterLinkKeys, FooterProps, FooterSocialGroup(), generateMetadata(), HybridWoodPageProps, HybridWoodSpecs()

### Community 66 - "Community 66"
Cohesion: 0.16
Nodes (22): generateMetadata(), getAllBlogPosts(), getBlogPostBySlug(), getBlogPostsByAuthor(), getBlogStaticParams(), getPublishedBlogPosts(), getRelatedBlogPosts(), serialize() (+14 more)

### Community 70 - "Community 70"
Cohesion: 0.33
Nodes (3): AdminLayout(), metadata, AdminAuthProvider()

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (15): GrayActionButton(), HeroButtonProps, HeroButtonProps, FeatureCardProps, FeatureImageCard(), ImageTextGrid(), ImageTextGridProps, Props (+7 more)

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (30): BlogLayoutProps, BlogIndexPageProps, generateMetadata(), ClickVinylPageProps, generateMetadata(), CollectionsPageProps, generateMetadata(), ContactPageProps (+22 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (30): CollectionsHero(), ContactHero(), CustomOakHero(), CollectionHero(), CollectionHeroProps, HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps (+22 more)

### Community 80 - "Community 80"
Cohesion: 0.17
Nodes (10): AuthLayout(), metadata, useAdminAuth(), AdminGuard(), AdminGuardProps, AdminHeader(), AdminHeaderProps, AdminSidebar() (+2 more)

### Community 82 - "Community 82"
Cohesion: 0.14
Nodes (16): CATALOGUE_KEYS, catalogueFields(), defaultValues, formValuesToProduct(), ProductFormValues, PATTERNS, ProductFormBasicSection(), Props (+8 more)

### Community 85 - "Community 85"
Cohesion: 0.18
Nodes (14): BlogCategoryBadge(), BlogCategoryBadgeProps, BlogTranslationFormValues, BlogSources(), BlogSourcesProps, extractPreH2Blocks(), BlogArticleBodyProps, BlogHeroImage() (+6 more)

### Community 86 - "Community 86"
Cohesion: 0.40
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (30): HeroButton(), HeroButtonProps, LearnMoreLinkProps, generateMetadata(), OakPageProps, ProductCtaProps, HybridWoodCTA(), KeyInnovation() (+22 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (17): FeatureIconCard(), FeatureIconCardProps, ClickIcon(), ClickIconProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps (+9 more)

### Community 117 - "Community 117"
Cohesion: 0.14
Nodes (16): generateMetadata(), PatternPageProps, PatternPageProps, generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, ProductCard() (+8 more)

## Knowledge Gaps
- **364 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `AccessibilityPageProps`, `Fail` (+359 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateMetadata()` connect `Community 0` to `Community 8`, `Community 27`, `Community 42`, `Community 43`, `Community 47`, `Community 50`, `Community 52`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 61`, `Community 62`, `Community 65`, `Community 66`, `Community 67`, `Community 71`, `Community 74`, `Community 117`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `FirebaseResult` connect `Community 4` to `Community 9`, `Community 11`, `Community 14`, `Community 22`, `Community 31`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `getStorageUrl()` connect `Community 27` to `Community 0`, `Community 2`, `Community 5`, `Community 15`, `Community 117`, `Community 25`, `Community 59`, `Community 60`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `generateMetadata()` (e.g. with `getAuthor()` and `getBlogPostBySlug()`) actually correct?**
  _`generateMetadata()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 7 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getAllAuthorSlugs()` and `getBlogStaticParams()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _364 weakly-connected nodes found - possible documentation gaps or missing edges._