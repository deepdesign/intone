"use client";

import { useParams } from "next/navigation";

/** Brand slug from `/brands/[brandSlug]/...` route params. */
export function useBrandSlug(): string {
  const params = useParams();
  return (params?.brandSlug as string) ?? "";
}
