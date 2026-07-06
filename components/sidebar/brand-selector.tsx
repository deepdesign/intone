"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useBrandSlug } from "@/lib/hooks/use-brand-slug";
import { brandPath, resolveBrandSlug, saveBrandSlug } from "@/lib/brand-slug";

interface Brand {
  id: string;
  name: string;
  slug: string;
  org: {
    name: string;
  };
}

const BRANDS_CACHE_KEY = "brandsCache";
const BRANDS_CACHE_TIMESTAMP_KEY = "brandsCacheTimestamp";
const CACHE_DURATION = 5 * 60 * 1000;

let brandsCache: Brand[] | null = null;
let brandsCacheTimestamp = 0;

export function BrandSelector() {
  const router = useRouter();
  const currentBrandSlug = useBrandSlug();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (brandsCache && Date.now() - brandsCacheTimestamp < CACHE_DURATION) {
      setBrands(brandsCache);
      return;
    }

    try {
      const cached = localStorage.getItem(BRANDS_CACHE_KEY);
      const cachedTimestamp = localStorage.getItem(BRANDS_CACHE_TIMESTAMP_KEY);
      if (cached && cachedTimestamp) {
        const timestamp = parseInt(cachedTimestamp, 10);
        if (Date.now() - timestamp < CACHE_DURATION) {
          const parsed = JSON.parse(cached) as Brand[];
          brandsCache = parsed;
          brandsCacheTimestamp = timestamp;
          setBrands(parsed);
          return;
        }
      }
    } catch {
      // ignore cache errors
    }

    fetch("/api/brands", {
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    })
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 401) setBrands([]);
          return null;
        }
        return res.json();
      })
      .then((data: Brand[] | null) => {
        if (!data) return;
        brandsCache = data;
        brandsCacheTimestamp = Date.now();
        try {
          localStorage.setItem(BRANDS_CACHE_KEY, JSON.stringify(data));
          localStorage.setItem(BRANDS_CACHE_TIMESTAMP_KEY, String(brandsCacheTimestamp));
        } catch {
          // ignore
        }
        setBrands(data);
      })
      .catch(() => setBrands([]));
  }, []);

  const effectiveSlug =
    currentBrandSlug ||
    (mounted ? resolveBrandSlug(null, brands) : null) ||
    brands[0]?.slug ||
    "";

  const currentBrand = brands.find((b) => b.slug === effectiveSlug);

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">Brand</label>
      <div className="flex gap-2">
        <Select
          value={effectiveSlug || undefined}
          onValueChange={(slug) => {
            if (!slug) return;
            saveBrandSlug(slug);
            router.push(brandPath(slug, "/rules/tone/settings"));
          }}
        >
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Select a brand" />
          </SelectTrigger>
          <SelectContent>
            {brands.map((brand) => (
              <SelectItem key={brand.id} value={brand.slug}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          size="icon"
          variant="outline"
          onClick={() => router.push("/brands/new")}
          title="Create new brand"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      {currentBrand && (
        <p className="text-xs text-muted-foreground">{currentBrand.org.name}</p>
      )}
    </div>
  );
}
