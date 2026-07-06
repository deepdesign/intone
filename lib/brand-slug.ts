/** Client-side brand slug persistence and migration from legacy brand IDs. */

export const SELECTED_BRAND_SLUG_KEY = "selectedBrandSlug";
const LEGACY_SELECTED_BRAND_KEY = "selectedBrandId";
const BRANDS_CACHE_KEY = "brandsCache";

export interface BrandSlugLookup {
  id: string;
  slug: string;
}

/** Build a brand-scoped app path. Returns "#" if slug is missing. */
export function brandPath(brandSlug: string | null | undefined, path: string): string {
  if (!brandSlug) return "#";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/brands/${brandSlug}${normalized}`;
}

function readBrandsCache(): BrandSlugLookup[] {
  if (typeof window === "undefined") return [];
  try {
    const cached = localStorage.getItem(BRANDS_CACHE_KEY);
    if (!cached) return [];
    const parsed = JSON.parse(cached) as BrandSlugLookup[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Resolve a stored value (legacy id or slug) to a URL slug. */
export function resolveBrandSlug(
  stored: string | null | undefined,
  brands: BrandSlugLookup[] = readBrandsCache()
): string | null {
  if (!stored) return null;

  const bySlug = brands.find((b) => b.slug === stored);
  if (bySlug) return bySlug.slug;

  const byId = brands.find((b) => b.id === stored);
  if (byId) return byId.slug;

  // Heuristic: CUIDs are 25 chars starting with 'c'; slugs are human-readable
  if (/^c[a-z0-9]{24}$/i.test(stored)) return null;

  return stored;
}

export function getStoredBrandSlug(): string | null {
  if (typeof window === "undefined") return null;

  const slug = localStorage.getItem(SELECTED_BRAND_SLUG_KEY);
  if (slug) return resolveBrandSlug(slug) ?? slug;

  const legacy = localStorage.getItem(LEGACY_SELECTED_BRAND_KEY);
  const resolved = resolveBrandSlug(legacy);
  if (resolved) {
    localStorage.setItem(SELECTED_BRAND_SLUG_KEY, resolved);
    localStorage.removeItem(LEGACY_SELECTED_BRAND_KEY);
  }
  return resolved;
}

export function saveBrandSlug(slug: string): void {
  if (typeof window === "undefined" || !slug) return;
  localStorage.setItem(SELECTED_BRAND_SLUG_KEY, slug);
  localStorage.removeItem(LEGACY_SELECTED_BRAND_KEY);
}
