"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resolveBrandSlug, saveBrandSlug, getStoredBrandSlug } from "@/lib/brand-slug";

/** /brands → redirect to the user's first brand or create flow. */
export default function BrandsIndexPage() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function redirect() {
      try {
        const res = await fetch("/api/brands", { credentials: "include" });
        if (!res.ok) {
          if (!cancelled) router.replace("/app/dashboard");
          return;
        }
        const brands: { id: string; slug: string }[] = await res.json();
        if (cancelled) return;

        if (brands.length === 0) {
          router.replace("/brands/new");
          return;
        }

        const stored = getStoredBrandSlug();
        const slug = resolveBrandSlug(stored, brands) ?? brands[0].slug;
        saveBrandSlug(slug);
        router.replace(`/brands/${slug}/rules`);
      } catch {
        if (!cancelled) router.replace("/app/dashboard");
      }
    }

    redirect();
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center text-muted-foreground">
      Loading brands…
    </div>
  );
}
