"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getStoredBrandSlug, saveBrandSlug } from "@/lib/brand-slug";

/** Brand slug from URL or localStorage (never a database id). */
export function useBrandSlug(): string {
  const params = useParams();
  const fromUrl = (params?.brandSlug as string) || "";
  const [storedSlug, setStoredSlug] = useState("");

  useEffect(() => {
    if (fromUrl) {
      saveBrandSlug(fromUrl);
      setStoredSlug(fromUrl);
      return;
    }
    setStoredSlug(getStoredBrandSlug() ?? "");
  }, [fromUrl]);

  return fromUrl || storedSlug;
}
