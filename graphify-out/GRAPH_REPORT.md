# Graph Report - EcoVibeFloors  (2026-12-20)

## Corpus Check
- 364 files · ~268,833 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1787 nodes · 3970 edges · 119 communities (98 shown, 21 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `891feb92`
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
- [[_COMMUNITY_Community 101|Community 101]]
- [[_COMMUNITY_Community 103|Community 103]]
- [[_COMMUNITY_Community 104|Community 104]]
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
9. `Product` - 25 edges
10. `BaseValidator` - 23 edges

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

## Communities (119 total, 21 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.07
Nodes (9): generateStaticParams(), generateMetadata(), BlogIndexPage(), ClickVinylPage(), CollectionsPage(), ContactPage(), NewProductPage(), WhatIsClickVinylPage() (+1 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (31): extractProduct(), parseDimensions(), parseNumber(), RawPage, readDom(), ScrapedProduct, paths, PRICE_LIST_FILES (+23 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (38): generateMetadata(), generateStaticParams(), ProductCollectionCard(), TreatmentCard(), TreatmentCardProps, pulse, ProductCollectionCardSkeleton(), pulse (+30 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (28): ErrorHandler, Address, BaseValidator, BillingInfo, ConsultationRequest, ConsultationValidator, ContactValidator, FieldValidator (+20 more)

### Community 4 - "Community 4"
Cohesion: 0.09
Nodes (38): CategoryProducts(), CategoryProductsProps, FilterableProductGrid(), FilterableProductGridProps, Translate, FilterGroup(), FilterGroupOption, FilterGroupProps (+30 more)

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
Cohesion: 0.11
Nodes (25): collections, collectionUtils, FIRESTORE_INDEXES, getDocRef, ConsultationsDB, NewslettersDB, NewsletterSubscription, OrdersDB (+17 more)

### Community 10 - "Community 10"
Cohesion: 0.12
Nodes (21): AddItemResult, SampleBasketContext, SampleBasketContextType, SampleBasketProvider(), SampleItem, useSampleBasket(), ToastContext, ToastContextType (+13 more)

### Community 11 - "Community 11"
Cohesion: 0.08
Nodes (37): getStoragePath(), main(), Action, args, CATALOGUE_FIELDS, count(), Existing, averageProcessedBytes() (+29 more)

### Community 12 - "Community 12"
Cohesion: 0.12
Nodes (14): getProductsByCollection(), CollectionHero(), CollectionHeroProps, generateMetadata(), HybridWoodPage(), HybridWoodPageProps, OakHero(), generateMetadata() (+6 more)

### Community 13 - "Community 13"
Cohesion: 0.12
Nodes (19): args, buildSharedFields(), buildTranslationFields(), CONTENT_ENV_PATH, db, __dirname, draftPath, DRY_RUN (+11 more)

### Community 14 - "Community 14"
Cohesion: 0.12
Nodes (19): AdminLayout(), metadata, AuthContext, AuthContextType, AuthResult, handleRedirectResult(), onAuthStateChangedListener(), signIn() (+11 more)

### Community 15 - "Community 15"
Cohesion: 0.33
Nodes (5): AuthenticatedPrice(), AuthenticatedPriceProps, ProductCost, P, PriceUnit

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
Cohesion: 0.06
Nodes (38): getUrl(), handleCopy(), CollectionCard(), CollectionCardProps, ProductCollectionCardProps, CollectionsGrid(), CollectionsGridProps, CollectionCardSkeleton() (+30 more)

### Community 22 - "Community 22"
Cohesion: 0.12
Nodes (11): generateMetadata(), GlueDownVinylPage(), GlueDownVinylPageProps, DrybackTechnology(), GlueDownVinylCollections(), GlueDownVinylCTA(), GlueDownVinylHero(), generateMetadata() (+3 more)

### Community 24 - "Community 24"
Cohesion: 0.12
Nodes (15): AuthLayout(), metadata, BlogLayout(), AuthProvider(), Locale, navRoutes, PathNames, PublicChrome() (+7 more)

### Community 25 - "Community 25"
Cohesion: 0.10
Nodes (33): deleteUserAccount(), getCurrentUser(), getCurrentUserData(), hasRole(), isAdmin(), isAuthenticated(), isDesigner(), isDesignProfessional() (+25 more)

### Community 26 - "Community 26"
Cohesion: 0.14
Nodes (15): auth, PricingRow, calculateShopPrice(), DEFAULT_PRICING_SETTINGS, DiscountGroup, marginFor(), PricingSettings, pricingSettingsSchema (+7 more)

### Community 27 - "Community 27"
Cohesion: 0.13
Nodes (28): generateMetadata(), generateStaticParams(), ProductDetailPageProps, generateMetadata(), generateStaticParams(), generateMetadata(), generateStaticParams(), ProductDetailPageProps (+20 more)

### Community 28 - "Community 28"
Cohesion: 0.22
Nodes (11): BlogCategoryBadge(), BlogCategoryBadgeProps, BlogPostCard(), BlogPostCardProps, formatDate(), getFirebaseStorageUrl(), BlogPostFormProps, BlogPostGrid() (+3 more)

### Community 29 - "Community 29"
Cohesion: 0.13
Nodes (16): AuthorSlug, BlogMarkdownEditor(), BlogMarkdownEditorProps, Mode, PREVIEW_STYLES, BlogPostForm(), BlogPostFormValues, blogPostToFormValues() (+8 more)

### Community 30 - "Community 30"
Cohesion: 0.15
Nodes (16): handleMenuClose(), handleSignOut(), useAuth(), ADMIN_EMAILS, isAdminEmail(), AuthMenu(), AuthMenuProps, LanguageSelector() (+8 more)

### Community 31 - "Community 31"
Cohesion: 0.33
Nodes (5): args, collectionPath, multiplier, offset, Product

### Community 32 - "Community 32"
Cohesion: 0.46
Nodes (6): getAuthErrorTranslationKey(), checkForRedirectResult(), handleInputChange(), handleSubmit(), handleTabChange(), validateForm()

### Community 33 - "Community 33"
Cohesion: 0.38
Nodes (4): handleKeyDown(), handleNext(), handlePrevious(), ImageModalProps

### Community 34 - "Community 34"
Cohesion: 0.33
Nodes (5): API_ENDPOINTS, CURRENCY, DEFAULT_LOCALE, FLOORING_CATEGORIES, SUPPORTED_LOCALES

### Community 35 - "Community 35"
Cohesion: 0.11
Nodes (12): AuthMode, AuthPage(), LoginFormProps, SignUpFormProps, EmptyBasketProps, HeroButtonProps, PrimaryActionButton(), {Link, redirect, usePathname, useRouter, getPathname} (+4 more)

### Community 36 - "Community 36"
Cohesion: 0.12
Nodes (6): FirebaseDB, StorageService, handleDelete(), FirebaseResult, QueryOptions, Collection

### Community 37 - "Community 37"
Cohesion: 0.12
Nodes (18): generateMetadata(), PatternPageProps, getCollectionLastModified(), sitemap(), sitemapLastMod, CategoryPage(), CategoryPageProps, generateMetadata() (+10 more)

### Community 38 - "Community 38"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 39 - "Community 39"
Cohesion: 0.26
Nodes (9): ALLOWED_ORIGINS, subscribeToNewsletter(), handleSubmit(), toRouteCollection(), revalidateBlogPost(), revalidateProduct(), revalidateTreatment(), NewsletterCard() (+1 more)

### Community 40 - "Community 40"
Cohesion: 0.19
Nodes (4): FloatingChatButton(), Props, colors, palette

### Community 41 - "Community 41"
Cohesion: 0.17
Nodes (3): NavRoute, ItemProps, ItemProps

### Community 42 - "Community 42"
Cohesion: 0.12
Nodes (18): FLAG_IMAGES, FLAG_STRIPES, OriginBadgeProps, ProductCard(), ProductCardProps, ProductCardSkeleton(), getProductsByDesignFamily(), ProductGridProps (+10 more)

### Community 43 - "Community 43"
Cohesion: 0.27
Nodes (6): COLLECTION_ALIASES, isPublic(), serialize(), isPublicStatus(), envs, statuses

### Community 44 - "Community 44"
Cohesion: 0.11
Nodes (14): COLLECTIONS, SelectedImage, StorageImagePicker(), StorageImagePickerProps, ProductsDB, AdminProductsPage(), COLLECTION_LABELS, productImageUrl() (+6 more)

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
Cohesion: 0.24
Nodes (14): netFromListPrice(), round2(), rrpFromListPrice(), normalizeImages(), buildSpecifications(), Classified, classify(), designFamilyOf() (+6 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (10): AccessibilityPageProps, BreadcrumbItem, BreadcrumbProps, footerData, FooterLinkKeys, FooterProps, FooterSocialGroup(), GdprPageProps (+2 more)

### Community 55 - "Community 55"
Cohesion: 0.24
Nodes (7): SpecRow, Translate, ProductSpecs(), ProductSpecsProps, SpecCategory, SpecItem, OakSpecs()

### Community 56 - "Community 56"
Cohesion: 0.20
Nodes (9): BulkPricing, Certification, Discount, Product, ProductAvailability, ProductCategory, ProductImage, ProductPricing (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.39
Nodes (6): BlogTranslationFormValues, BlogSources(), BlogSourcesProps, BlogJsonLdProps, BlogFaqItem, BlogSource

### Community 59 - "Community 59"
Cohesion: 0.18
Nodes (9): BlogPostsTable(), BlogPostsTableProps, CATEGORY_LABELS, SortDir, SortField, sortPosts(), STATUS_COLORS, AdminBlogPage() (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (24): EditProductPage(), imageLabel(), imageRole(), CATALOGUE_KEYS, catalogueFields(), defaultValues, formValuesToProduct(), ProductForm() (+16 more)

### Community 61 - "Community 61"
Cohesion: 0.67
Nodes (3): fix(), R, walk()

### Community 63 - "Community 63"
Cohesion: 0.32
Nodes (4): GrayActionButton(), HeroButtonProps, ImageTextGrid(), ImageTextGridProps

### Community 66 - "Community 66"
Cohesion: 0.29
Nodes (12): getAllBlogPosts(), getBlogPostBySlug(), getBlogPostsByAuthor(), getBlogStaticParams(), getPublishedBlogPosts(), serialize(), BlogSchemaType, BlogSourceType (+4 more)

### Community 72 - "Community 72"
Cohesion: 0.18
Nodes (7): FeatureCardProps, FeatureImageCard(), Props, baseTheme, luxuryTheme, montserrat, zenKakuGothicNew

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (25): generateMetadata(), BlogLayoutProps, BlogIndexPageProps, generateMetadata(), ClickVinylPageProps, generateMetadata(), CollectionsPageProps, generateMetadata() (+17 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (23): CollectionsHero(), CustomOakHero(), HeroButtonConfig, HeroButtonGroup(), HeroButtonGroupProps, HeroButtonConfig, HeroContent(), HeroContentProps (+15 more)

### Community 80 - "Community 80"
Cohesion: 0.27
Nodes (6): AdminHeader(), AdminHeaderProps, AdminSidebar(), UnderNavBar(), ProtectedAdminLayout(), navbarHeight

### Community 85 - "Community 85"
Cohesion: 0.15
Nodes (19): getRelatedBlogPosts(), extractPreH2Blocks(), extractTocBlock(), getText(), InlineSegment, normalizeDashes(), parseBlocks(), parser (+11 more)

### Community 86 - "Community 86"
Cohesion: 0.40
Nodes (3): BlogTag(), BlogTagProps, BlogPostTagsProps

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (34): BlogSectionRenderer(), BlogSectionRendererProps, buildSections(), InlineContent(), Section, STATUS_ICONS, HeroButton(), HeroButtonProps (+26 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (17): FeatureIconCard(), FeatureIconCardProps, ClickIcon(), ClickIconProps, HeatingIcon(), HeatingIconProps, ScratchIcon(), ScratchIconProps (+9 more)

### Community 98 - "Community 98"
Cohesion: 0.28
Nodes (5): ContactInfo, clearFormFields(), contactTemplate(), submit(), CustomTextFieldProps

### Community 99 - "Community 99"
Cohesion: 0.43
Nodes (3): bucket, db, write

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (5): ImageModalProps, handleKeyDown(), handleNext(), handlePrevious(), ProductImageGalleryProps

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (4): FooterLinkKeys, Props, DesignFamilyLinksProps, FamilyLink

### Community 117 - "Community 117"
Cohesion: 0.15
Nodes (18): generateMetadata(), PatternPageProps, PatternPageProps, generateMetadata(), PatternPageProps, generateMetadata(), PatternPageProps, getProductsByCollectionAndPattern() (+10 more)

## Knowledge Gaps
- **407 isolated node(s):** `__filename`, `__dirname`, `projectRoot`, `ProductPageProps`, `PatternPageProps` (+402 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateMetadata()` connect `Community 0` to `Community 66`, `Community 2`, `Community 27`, `Community 8`, `Community 74`, `Community 12`, `Community 52`, `Community 117`, `Community 22`, `Community 26`, `Community 59`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `Product` connect `Community 42` to `Community 99`, `Community 4`, `Community 7`, `Community 9`, `Community 43`, `Community 44`, `Community 16`, `Community 55`, `Community 27`, `Community 60`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `FirebaseResult` connect `Community 36` to `Community 25`, `Community 9`, `Community 14`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `generateMetadata()` (e.g. with `getAuthor()` and `getBlogPostBySlug()`) actually correct?**
  _`generateMetadata()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 8 inferred relationships involving `buildAlternates()` (e.g. with `generateMetadata()` and `generateMetadata()`) actually correct?**
  _`buildAlternates()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `generateStaticParams()` (e.g. with `getAllAuthorSlugs()` and `getBlogStaticParams()`) actually correct?**
  _`generateStaticParams()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `__filename`, `__dirname`, `projectRoot` to the rest of the system?**
  _412 weakly-connected nodes found - possible documentation gaps or missing edges._