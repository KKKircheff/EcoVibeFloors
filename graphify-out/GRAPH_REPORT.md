# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 307 files · ~168,120 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1782 nodes · 3552 edges · 238 communities (209 shown, 29 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9ad5c9e5`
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
- [[_COMMUNITY_Community 73|Community 73]]
- [[_COMMUNITY_Community 74|Community 74]]
- [[_COMMUNITY_Community 75|Community 75]]
- [[_COMMUNITY_Community 76|Community 76]]
- [[_COMMUNITY_Community 77|Community 77]]
- [[_COMMUNITY_Community 78|Community 78]]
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
- [[_COMMUNITY_Community 108|Community 108]]
- [[_COMMUNITY_Community 117|Community 117]]
- [[_COMMUNITY_Community 126|Community 126]]
- [[_COMMUNITY_Community 127|Community 127]]

## God Nodes (most connected - your core abstractions)
1. `generateMetadata()` - 64 edges
2. `buildAlternates()` - 42 edges
3. `generateStaticParams()` - 38 edges
4. `PageLayoutContainer()` - 34 edges
5. `BlogContent()` - 31 edges
6. `BlogTitle()` - 29 edges
7. `routing` - 24 edges
8. `BaseValidator` - 24 edges
9. `FirebaseResult` - 23 edges
10. `isValidPattern()` - 23 edges

## Surprising Connections (you probably didn't know these)
- `generateStaticParams()` --calls--> `getAllAuthorSlugs()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/authors/authors.ts
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/seo.ts
- `AuthorPage()` --calls--> `getBlogPostsByAuthor()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/firebase/blog.ts
- `generateStaticParams()` --calls--> `getBlogStaticParams()`  [INFERRED]
  app/[locale]/blog/[slug]/page.tsx → lib/firebase/blog.ts
- `generateStaticParams()` --calls--> `getAllAuthorSlugs()`  [INFERRED]
  app/[locale]/blog/[slug]/page.tsx → lib/authors/authors.ts

## Import Cycles
- None detected.

## Communities (238 total, 29 thin omitted)

### Community 1 - "Community 1"
Cohesion: 0.46
Nodes (6): getAuthErrorTranslationKey(), checkForRedirectResult(), handleInputChange(), handleSubmit(), handleTabChange(), validateForm()

### Community 2 - "Community 2"
Cohesion: 0.18
Nodes (10): ProductCollectionCardProps, getProductBySku(), ProductCollectionGrid(), ProductCollectionProps, ClickVinylCollections(), GlueDownVinylCollections(), HybridWoodStyles(), OakPatterns() (+2 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.10
Nodes (7): FirebaseDB, StorageService, handleDelete(), FirebaseResult, PaginatedResult, QueryOptions, Collection

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (59): chatModel, embeddingModel, embeddingProviderOptions, embedText(), ChunkMetadata, KnowledgeChunk, PageToScrape, VectorSearchResult (+51 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (52): AppearanceSchema, CertificationsSchema, DimensionsSchema, FinishingOptionsSchema, formatValidationErrors(), I18nContent, I18nContentSchema, ImageAltTextSchema (+44 more)

### Community 7 - "Community 7"
Cohesion: 0.06
Nodes (39): clickVinylCollection, glueDownVinylCollection, hyWoodCollection, oakCollection, hybridWoodCollection, asList(), db, main() (+31 more)

### Community 8 - "Community 8"
Cohesion: 0.14
Nodes (18): generateMetadata(), generateStaticParams(), Author, AUTHORS, getAllAuthorSlugs(), getAuthor(), AuthorByline(), AuthorBylineProps (+10 more)

### Community 9 - "Community 9"
Cohesion: 0.09
Nodes (29): collections, collectionUtils, FIRESTORE_INDEXES, ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB, UsersDB (+21 more)

### Community 10 - "Community 10"
Cohesion: 0.08
Nodes (27): ContactInfo, clearFormFields(), contactTemplate(), submit(), SampleBasketContext, SampleBasketContextType, SampleBasketProvider(), SampleItem (+19 more)

### Community 11 - "Community 11"
Cohesion: 0.14
Nodes (19): getDocRef, AppError, ERROR_CODES, ERROR_MESSAGES, ErrorMessages, useErrorHandler(), ConsultationStorage, FILE_TYPES (+11 more)

### Community 12 - "Community 12"
Cohesion: 0.14
Nodes (18): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, ContentBlock, extractPreH2Blocks() (+10 more)

### Community 13 - "Community 13"
Cohesion: 0.15
Nodes (20): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+12 more)

### Community 14 - "Community 14"
Cohesion: 0.14
Nodes (16): AuthContext, AuthContextType, AuthResult, handleRedirectResult(), onAuthStateChangedListener(), signIn(), signInWithGoogle(), signInWithGooglePopup() (+8 more)

### Community 15 - "Community 15"
Cohesion: 0.30
Nodes (10): handleDelete(), handleFileSelect(), imageLabel(), imageRole(), moveDown(), moveUp(), ProductImageManager(), ProductImageManagerProps (+2 more)

### Community 16 - "Community 16"
Cohesion: 0.18
Nodes (9): Locale, navRoutes, PublicChromeProps, ADMIN_EMAILS, isAdminEmail(), Navbar(), Props, UnderNavBar() (+1 more)

### Community 17 - "Community 17"
Cohesion: 0.19
Nodes (19): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+11 more)

### Community 18 - "Community 18"
Cohesion: 0.19
Nodes (6): app, firebaseConfig, storage, uploader, VINYL_CONFIGS, VinylImageUploader

### Community 19 - "Community 19"
Cohesion: 0.29
Nodes (12): main(), polishBulgarianText(), detectContentType(), main(), translateToBulgarian(), buildTranslationSystemPrompt(), callGemini(), callGeminiWithRetry() (+4 more)

### Community 20 - "Community 20"
Cohesion: 0.15
Nodes (12): candidates, currentSlugs, currentSrc, file, hits, legacyOnly, legacySlugs, legacySrc (+4 more)

### Community 21 - "Community 21"
Cohesion: 0.22
Nodes (7): HomeHero(), Footer, HomecardsSection, HomeFAQ, HomeFeatures, HomePageProps, QuotesSection

### Community 22 - "Community 22"
Cohesion: 0.29
Nodes (5): CollectionsGrid(), CollectionsGridProps, CollectionsHero(), CollectionsPageProps, generateMetadata()

### Community 24 - "Community 24"
Cohesion: 0.18
Nodes (6): AuthProvider(), PublicChrome(), generateMetadata(), generateStaticParams(), Props, ProtectedAdminLayout()

### Community 25 - "Community 25"
Cohesion: 0.10
Nodes (19): ProductCollectionCard(), ProductCardSkeleton(), pulse, ProductCollectionCardSkeleton(), pulse, Props, IconLink(), Props (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.18
Nodes (11): ImageModalProps, handleImageLoad(), handleKeyDown(), handleNext(), handlePrevious(), ProductImageGalleryProps, handleMainImageClick(), handleMainImageLoad() (+3 more)

### Community 27 - "Community 27"
Cohesion: 0.10
Nodes (32): getAllProducts(), generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata() (+24 more)

### Community 28 - "Community 28"
Cohesion: 0.24
Nodes (6): ALLOWED_ORIGINS, subscribeToNewsletter(), adminDb, handleSubmit(), NewsletterCard(), NewsletterCardProps

### Community 29 - "Community 29"
Cohesion: 0.14
Nodes (16): AuthorSlug, BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, Toolbar(), BlogPostForm(), BlogPostFormValues (+8 more)

### Community 30 - "Community 30"
Cohesion: 0.11
Nodes (15): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, handleMenuClose(), handleMenuOpen(), handleSignInClick(), handleSignOut() (+7 more)

### Community 31 - "Community 31"
Cohesion: 0.33
Nodes (6): CollectionCard(), handleExploreClick(), handleHoverImageLoad(), handleMainImageLoad(), handleMouseEnter(), CollectionCardSkeleton()

### Community 32 - "Community 32"
Cohesion: 0.38
Nodes (5): BlogSidebar(), CollectionCardImages, getCollectionCardImages(), getImageUrl(), ImageConfig

### Community 33 - "Community 33"
Cohesion: 0.43
Nodes (5): handleImageLoad(), handleKeyDown(), handleNext(), handlePrevious(), ImageModalProps

### Community 34 - "Community 34"
Cohesion: 0.33
Nodes (5): API_ENDPOINTS, CURRENCY, DEFAULT_LOCALE, FLOORING_CATEGORIES, SUPPORTED_LOCALES

### Community 35 - "Community 35"
Cohesion: 0.33
Nodes (5): args, collectionPath, multiplier, offset, Product

### Community 36 - "Community 36"
Cohesion: 0.10
Nodes (9): EmptyBasketProps, HeroButtonProps, PrimaryActionButton(), handleBackToCollections(), metadata, NotFoundLayout(), handleBackHome(), PatternNavigationButton() (+1 more)

### Community 37 - "Community 37"
Cohesion: 0.60
Nodes (3): revalidateBlogPost(), revalidateProduct(), revalidateTreatment()

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.39
Nodes (5): ProductsDB, defaultValues, formValuesToProduct(), ProductForm(), productToFormValues()

### Community 40 - "Community 40"
Cohesion: 0.16
Nodes (11): {Link, redirect, usePathname, useRouter, getPathname}, NavRoute, handleClose(), handleLanguageChange(), handleOpen(), handleClick(), handleExpandClick(), LanguageSelector() (+3 more)

### Community 41 - "Community 41"
Cohesion: 0.38
Nodes (4): ItemProps, handleClick(), handleMouseEnter(), handleMouseLeave()

### Community 42 - "Community 42"
Cohesion: 0.29
Nodes (8): BlogPostCard(), BlogPostCardProps, formatDate(), getFirebaseStorageUrl(), BlogPostFormProps, BlogPostGrid(), BlogPostGridProps, BlogPost

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (41): generateMetadata(), generateStaticParams(), buildUrl(), getCollectionLastModified(), getLastModifiedDate(), sitemap(), sitemapLastMod, TreatmentCard() (+33 more)

### Community 44 - "Community 44"
Cohesion: 0.36
Nodes (7): CollectionCardProps, CollectionCardImageConfig, CollectionMetadata, getAllCollections(), getCollectionMetadata(), getCollectionPatterns(), CollectionType

### Community 45 - "Community 45"
Cohesion: 0.40
Nodes (4): IntlMessages, Messages, NestedKeys, TranslationKey

### Community 46 - "Community 46"
Cohesion: 0.50
Nodes (5): bg.json Messages Translation, Bulgarian Translation Quality Improvement, en.json Messages Translation, hybrid-wood.json Translation, Translation Refinement Task

### Community 47 - "Community 47"
Cohesion: 0.18
Nodes (11): getUrl(), handleCopy(), MinimalBlogPost, BlogShareCard(), BlogShareCardProps, BlogSidebarProps, categoryCollectionMap, categoryRouteMap (+3 more)

### Community 48 - "Community 48"
Cohesion: 0.50
Nodes (3): nextConfig, withBundleAnalyzer, withNextIntl

### Community 49 - "Community 49"
Cohesion: 0.12
Nodes (14): ChatAssistant(), ChatAssistantProps, FloatingChatButton(), MarkdownBlockProps, MarkdownComponents, MarkdownRenderer(), MarkdownRendererProps, MemoizedMarkdownBlock (+6 more)

### Community 50 - "Community 50"
Cohesion: 0.23
Nodes (14): getAllBlogPosts(), getBlogPostBySlug(), getBlogPostsByAuthor(), getBlogStaticParams(), getPublishedBlogPosts(), getRelatedBlogPosts(), serialize(), toDate() (+6 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (12): AccessibilityPageProps, BreadcrumbItem, BreadcrumbProps, handleClick(), GdprPageProps, PathNames, routing, PrivacyPolicyPageProps (+4 more)

### Community 56 - "Community 56"
Cohesion: 0.29
Nodes (3): AdminLayout(), metadata, AdminAuthProvider()

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (15): BlogPostsTable(), BlogPostsTableProps, CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage() (+7 more)

### Community 60 - "Community 60"
Cohesion: 0.14
Nodes (15): ProductCardProps, ProductGridProps, AdminProductsPage(), ProductFormProps, COLLECTION_LABELS, productImageUrl(), ProductsTable(), ProductsTableProps (+7 more)

### Community 64 - "Community 64"
Cohesion: 0.12
Nodes (8): BlogLayout(), BlogLayoutProps, footerData, FooterLinkKeys, FooterProps, FooterSocialGroup(), metadata, SampleBasketPage()

### Community 66 - "Community 66"
Cohesion: 0.22
Nodes (6): generateMetadata(), BlogPostCTA(), BlogPostHeader(), BlogJsonLd(), bgcolor, BlogPostPageProps

### Community 68 - "Community 68"
Cohesion: 0.28
Nodes (4): ProductOverview(), ProductOverviewProps, ClickVinylOverview(), GlueDownVinylOverview()

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (14): GrayActionButton(), FeatureCardProps, FeatureImageCard(), ImageTextGrid(), ImageTextGridProps, HomeFeatures(), Props, baseTheme (+6 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (32): BlogIndexPageProps, generateMetadata(), ClickVinylPageProps, generateMetadata(), ContactPageProps, generateMetadata(), CustomOakPageProps, generateMetadata() (+24 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (20): ContactHero(), CustomOakHero(), CollectionHero(), CollectionHeroProps, HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps, HeroButtonConfig (+12 more)

### Community 80 - "Community 80"
Cohesion: 0.17
Nodes (10): handleSignOut(), isActive(), HeroButtonProps, AdminHeader(), AdminHeaderProps, AdminSidebar(), colors, heroTextsbackground (+2 more)

### Community 82 - "Community 82"
Cohesion: 0.18
Nodes (9): ProductFormValues, PATTERNS, ProductFormBasicSection(), Props, LocalePanel(), ProductFormLocalizedSection(), Props, ProductFormSpecsSection() (+1 more)

### Community 85 - "Community 85"
Cohesion: 0.16
Nodes (13): BlogCategoryBadge(), BlogCategoryBadgeProps, BlogTranslationFormValues, BlogSources(), BlogSourcesProps, BlogArticleBody(), BlogArticleBodyProps, BlogHeroImage() (+5 more)

### Community 86 - "Community 86"
Cohesion: 0.33
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (28): HeroButton(), HeroButtonProps, LearnMoreLinkProps, ProductCtaProps, HybridWoodCTA(), KeyInnovation(), Maintenance(), OakConstruction() (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (17): FeatureIconCard(), FeatureIconCardProps, ClickIcon(), ClickIconProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps (+9 more)

### Community 108 - "Community 108"
Cohesion: 0.33
Nodes (3): FooterLinkKeys, Props, handleClick()

### Community 117 - "Community 117"
Cohesion: 0.14
Nodes (17): generateMetadata(), PatternPageProps, PatternPageProps, generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, ProductCard() (+9 more)

## Knowledge Gaps
- **347 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `AccessibilityPageProps`, `metadata` (+342 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `getStorageUrl()` connect `Community 27` to `Community 32`, `Community 0`, `Community 2`, `Community 5`, `Community 8`, `Community 15`, `Community 117`, `Community 25`, `Community 59`, `Community 60`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `buildAlternates()` connect `Community 74` to `Community 0`, `Community 66`, `Community 8`, `Community 117`, `Community 22`, `Community 24`, `Community 88`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `FirebaseResult` connect `Community 4` to `Community 17`, `Community 11`, `Community 9`, `Community 14`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `generateMetadata()` (e.g. with `buildAlternates()` and `isValidPattern()`) actually correct?**
  _`generateMetadata()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 7 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getBlogStaticParams()` and `getAllAuthorSlugs()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _347 weakly-connected nodes found - possible documentation gaps or missing edges._