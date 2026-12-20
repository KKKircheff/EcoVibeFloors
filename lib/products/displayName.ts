/** Name + variant, so two products with the same short name stay distinguishable (alt, basket, links). */
export function nameWithVariant(content: { name: string; variant?: string }): string {
    return content.variant ? `${content.name} – ${content.variant}` : content.name;
}
