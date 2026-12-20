# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 331 files · ~234,381 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1663 nodes · 3590 edges · 111 communities (93 shown, 18 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6831839`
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
- [[_COMMUNITY_Community 63|Community 63]]
- [[_COMMUNITY_Community 64|Community 64]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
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
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/blog/page.tsx → lib/seo.ts
- `productImageUrl()` --calls--> `getStorageUrl()`  [INFERRED]
  components/admin/products/ProductsTable.tsx → lib/utils/getStorageUrl.ts
- `AuthPage()` --calls--> `useAuth()`  [EXTRACTED]
  app/[locale]/auth/page.tsx → lib/contexts/AuthContext.tsx
- `generateStaticParams()` --calls--> `getAllAuthorSlugs()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/authors/authors.ts
- `generateMetadata()` --calls--> `buildAlternates()`  [INFERRED]
  app/[locale]/author/[slug]/page.tsx → lib/seo.ts

## Import Cycles
- None detected.

## Communities (111 total, 18 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (12): generateStaticParams(), generateMetadata(), BlogIndexPage(), ClickVinylPage(), CollectionsPage(), GlueDownVinylPage(), HybridWoodPage(), OakPage() (+4 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (31): extractProduct(), parseDimensions(), parseNumber(), RawPage, readDom(), ScrapedProduct, paths, PRICE_LIST_FILES (+23 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (19): ProductCard(), ProductCollectionCard(), ProductCollectionCardProps, ProductCardSkeleton(), pulse, ProductCollectionCardSkeleton(), pulse, ProductCollectionGrid() (+11 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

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
Cohesion: 0.18
Nodes (15): generateMetadata(), generateStaticParams(), getCollectionLastModified(), sitemap(), sitemapLastMod, AUTHORS, AuthorSlug, getAllAuthorSlugs() (+7 more)

### Community 9 - "Community 9"
Cohesion: 0.13
Nodes (21): collections, collectionUtils, FIRESTORE_INDEXES, getDocRef, ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB (+13 more)

### Community 10 - "Community 10"
Cohesion: 0.17
Nodes (13): ToastContext, ToastContextType, ToastProvider(), useToast(), ProductActions(), handleToggleBasket(), SampleBasketContent(), SampleOrderInfo (+5 more)

### Community 11 - "Community 11"
Cohesion: 0.08
Nodes (35): bucket, db, Action, args, CATALOGUE_FIELDS, count(), Existing, averageProcessedBytes() (+27 more)

### Community 12 - "Community 12"
Cohesion: 0.14
Nodes (16): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, loadPDFFile(), ContentBlock (+8 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (19): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.17
Nodes (15): metadata, AuthContext, AuthContextType, AuthProvider(), AuthResult, handleRedirectResult(), onAuthStateChangedListener(), signIn() (+7 more)

### Community 15 - "Community 15"
Cohesion: 0.21
Nodes (12): calculateShopPrice(), DEFAULT_PRICING_SETTINGS, marginFor(), netFromListPrice(), ProductCost, round2(), rrpFromListPrice(), price (+4 more)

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
Cohesion: 0.08
Nodes (24): getUrl(), handleCopy(), CollectionCard(), CollectionCardProps, CollectionsGrid(), CollectionsGridProps, CollectionCardSkeleton(), MinimalBlogPost (+16 more)

### Community 22 - "Community 22"
Cohesion: 0.10
Nodes (35): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+27 more)

### Community 24 - "Community 24"
Cohesion: 0.12
Nodes (13): AccessibilityPageProps, BlogLayout(), Locale, PathNames, routing, PublicChrome(), PublicChromeProps, generateMetadata() (+5 more)

### Community 25 - "Community 25"
Cohesion: 0.21
Nodes (12): BlogTranslationFormValues, BlogSources(), BlogSourcesProps, BlogJsonLdProps, BlogFaqItem, BlogSchemaType, BlogSource, BlogSourceType (+4 more)

### Community 26 - "Community 26"
Cohesion: 0.23
Nodes (9): auth, PricingRow, PricingSettings, pricingSettingsSchema, PricingCostTable(), Props, MARGIN_COLLECTIONS, PricingSettingsForm() (+1 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (47): generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams() (+39 more)

### Community 28 - "Community 28"
Cohesion: 0.29
Nodes (9): BlogPostCard(), BlogPostCardProps, formatDate(), getFirebaseStorageUrl(), BlogPostFormProps, BlogPostsTableProps, BlogPostGrid(), BlogPostGridProps (+1 more)

### Community 29 - "Community 29"
Cohesion: 0.12
Nodes (18): BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, BlogPostForm(), BlogPostFormValues, blogPostToFormValues(), defaultValues (+10 more)

### Community 30 - "Community 30"
Cohesion: 0.14
Nodes (18): handleMenuClose(), handleSignOut(), useAuth(), useSampleBasket(), navRoutes, ADMIN_EMAILS, isAdminEmail(), AuthMenu() (+10 more)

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

### Community 35 - "Community 35"
Cohesion: 0.28
Nodes (12): DiscountGroup, normalizeImages(), buildSpecifications(), Classified, classify(), designFamilyOf(), Installation, kebab() (+4 more)

### Community 36 - "Community 36"
Cohesion: 0.11
Nodes (12): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, EmptyBasketProps, HeroButtonProps, PrimaryActionButton(), {Link, redirect, usePathname, useRouter, getPathname} (+4 more)

### Community 37 - "Community 37"
Cohesion: 0.33
Nodes (7): getAuthErrorTranslationKey(), checkForRedirectResult(), handleGoogleSignIn(), handleInputChange(), handleSubmit(), handleTabChange(), validateForm()

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.17
Nodes (9): EditProductPage(), ProductsDB, NewProductPage(), CATALOGUE_KEYS, catalogueFields(), defaultValues, formValuesToProduct(), ProductForm() (+1 more)

### Community 40 - "Community 40"
Cohesion: 0.24
Nodes (4): Props, colors, heroTextsbackground, palette

### Community 41 - "Community 41"
Cohesion: 0.17
Nodes (3): NavRoute, ItemProps, ItemProps

### Community 42 - "Community 42"
Cohesion: 0.27
Nodes (8): ALLOWED_ORIGINS, subscribeToNewsletter(), handleSubmit(), revalidateBlogPost(), revalidateProduct(), revalidateTreatment(), NewsletterCard(), NewsletterCardProps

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

### Community 47 - "Community 47"
Cohesion: 0.31
Nodes (7): Author, AuthorByline(), AuthorBylineProps, BlogPostHeader(), BlogPostHeaderProps, PersonJsonLd(), PersonJsonLdProps

### Community 48 - "Community 48"
Cohesion: 0.50
Nodes (3): nextConfig, withBundleAnalyzer, withNextIntl

### Community 49 - "Community 49"
Cohesion: 0.12
Nodes (10): ChatAssistant(), ChatAssistantProps, FloatingChatButton(), MarkdownBlockProps, MarkdownComponents, MarkdownRenderer(), MarkdownRendererProps, MemoizedMarkdownBlock (+2 more)

### Community 50 - "Community 50"
Cohesion: 0.28
Nodes (6): SampleBasketContext, SampleBasketContextType, SampleBasketProvider(), SampleItem, ProductActionsProps, SampleBasketItemProps

### Community 52 - "Community 52"
Cohesion: 0.13
Nodes (4): BreadcrumbItem, BreadcrumbProps, PrivacyPolicyPageProps, TermsOfServicePageProps

### Community 59 - "Community 59"
Cohesion: 0.15
Nodes (10): BlogPostsTable(), CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage(), StorageImagePicker() (+2 more)

### Community 60 - "Community 60"
Cohesion: 0.13
Nodes (13): ProductCardProps, ProductGridProps, AdminProductsPage(), ProductFormProps, COLLECTION_LABELS, productImageUrl(), ProductsTable(), ProductsTableProps (+5 more)

### Community 63 - "Community 63"
Cohesion: 0.38
Nodes (4): ImageModalProps, handleKeyDown(), handleNext(), handlePrevious()

### Community 64 - "Community 64"
Cohesion: 0.18
Nodes (5): footerData, FooterLinkKeys, FooterProps, FooterSocialGroup(), GdprPageProps

### Community 66 - "Community 66"
Cohesion: 0.23
Nodes (12): generateMetadata(), getBlogPostBySlug(), getRelatedBlogPosts(), serialize(), extractTocBlock(), BlogArticleBody(), BlogPostCTA(), BlogJsonLd() (+4 more)

### Community 72 - "Community 72"
Cohesion: 0.12
Nodes (12): GrayActionButton(), HeroButtonProps, FeatureCardProps, FeatureImageCard(), ImageTextGrid(), ImageTextGridProps, Props, baseTheme (+4 more)

### Community 74 - "Community 74"
Cohesion: 0.08
Nodes (30): BlogLayoutProps, ClickVinylPageProps, generateMetadata(), CollectionsPageProps, generateMetadata(), ContactPageProps, generateMetadata(), CustomOakHero() (+22 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (30): CollectionsHero(), ContactHero(), CollectionHero(), CollectionHeroProps, HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps, HeroButtonConfig (+22 more)

### Community 80 - "Community 80"
Cohesion: 0.16
Nodes (11): AdminLayout(), useAdminAuth(), AdminGuard(), AdminGuardProps, AdminHeader(), AdminHeaderProps, AdminSidebar(), AdminLoginPage() (+3 more)

### Community 82 - "Community 82"
Cohesion: 0.14
Nodes (12): ProductFormValues, PATTERNS, ProductFormBasicSection(), Props, ProductFormCatalogueSection(), Props, SelectFieldName, TextFieldName (+4 more)

### Community 85 - "Community 85"
Cohesion: 0.33
Nodes (7): BlogCategoryBadge(), BlogCategoryBadgeProps, extractPreH2Blocks(), BlogArticleBodyProps, BlogHeroImage(), BlogHeroImageProps, BlogCategory

### Community 86 - "Community 86"
Cohesion: 0.40
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (30): HeroButton(), HeroButtonProps, generateMetadata(), OakPageProps, ProductCtaProps, HybridWoodCTA(), KeyInnovation(), Maintenance() (+22 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (17): FeatureIconCard(), FeatureIconCardProps, ClickIcon(), ClickIconProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps (+9 more)

### Community 117 - "Community 117"
Cohesion: 0.17
Nodes (16): generateMetadata(), PatternPageProps, PatternPageProps, generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, getProductsByCollectionAndPattern() (+8 more)

## Knowledge Gaps
- **378 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `AccessibilityPageProps`, `Fail` (+373 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateMetadata()` connect `Community 0` to `Community 66`, `Community 8`, `Community 59`, `Community 74`, `Community 43`, `Community 52`, `Community 117`, `Community 24`, `Community 27`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Why does `FirebaseResult` connect `Community 4` to `Community 9`, `Community 14`, `Community 22`, `Community 31`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `getStorageUrl()` connect `Community 27` to `Community 0`, `Community 2`, `Community 60`, `Community 5`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `generateMetadata()` (e.g. with `getAuthor()` and `getBlogPostBySlug()`) actually correct?**
  _`generateMetadata()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 7 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getAllAuthorSlugs()` and `getBlogStaticParams()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _378 weakly-connected nodes found - possible documentation gaps or missing edges._