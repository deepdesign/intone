// Client Component - Static navigation HTML

"use client";

import { getRuleNavForCategory } from "@/lib/rules/navigation";
import { NavLink } from "./nav-link";
import { useBrandSlug } from "@/lib/hooks/use-brand-slug";

interface RulesSecondaryNavProps {
  category: "tone" | "grammar" | "numbers" | "terminology";
}

export function RulesSecondaryNav({ category }: RulesSecondaryNavProps) {
  const brandSlug = useBrandSlug();

  if (!brandSlug) {
    return (
      <nav className="pr-6 py-8">
        <p className="text-sm text-muted-foreground px-2">Select a brand to view rules.</p>
      </nav>
    );
  }
  
  const rules = getRuleNavForCategory(category);
  const basePath = `/brands/${brandSlug}/rules/${category}`;

  return (
    <nav className="pr-6 py-8">
      <div className="space-y-1">
        {rules.map((rule) => (
          <NavLink key={rule.key} href={`${basePath}/${rule.slug}`}>
            {rule.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
