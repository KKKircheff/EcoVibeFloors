// Pure on purpose (no Firebase import): admin client components and the import script share it,
// so upload paths always match the public site.
// Firestore stores 'hybrid-wood' but the Storage folder is 'hy-wood'. New collections map 1:1.
const STORAGE_COLLECTION_MAP: Record<string, string> = {
    'hybrid-wood': 'hy-wood',
};

export function toStorageCollection(collection: string): string {
    return STORAGE_COLLECTION_MAP[collection] ?? collection;
}
