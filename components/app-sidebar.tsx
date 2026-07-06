"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Languages,
  FileText,
  Image,
  Sparkles,
  CheckCircle2,
  Plug,
  Settings,
  FolderOpen,
  PenTool,
  Search,
  FileCheck,
  GraduationCap,
  Accessibility,
  Plus,
  Database,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { BrandSelector } from "@/components/sidebar/brand-selector";
import { useBrandSlug } from "@/lib/hooks/use-brand-slug";
import { brandPath } from "@/lib/brand-slug";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}

export function AppSidebar() {
  const pathname = usePathname();
  const brandSlug = useBrandSlug();

  const mainNav: NavItem[] = [
    {
      title: "Dashboard",
      href: "/app/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Create",
      href: brandPath(brandSlug, "/create"),
      icon: PenTool,
      disabled: !brandSlug,
    },
    {
      title: "Audit",
      href: brandPath(brandSlug, "/audit"),
      icon: FileCheck,
      disabled: !brandSlug,
    },
    {
      title: "Snippets",
      href: brandPath(brandSlug, "/assets"),
      icon: FolderOpen,
      disabled: !brandSlug,
    },
    {
      title: "Assets",
      href: brandPath(brandSlug, "/rules/assets"),
      icon: Image,
      disabled: !brandSlug,
    },
    {
      title: "Repository",
      href: brandPath(brandSlug, "/repository"),
      icon: Database,
      disabled: !brandSlug,
    },
  ];

  const rulesNav: NavItem[] = [
    {
      title: "Overview",
      href: brandPath(brandSlug, "/rules"),
      icon: BookOpen,
      disabled: !brandSlug,
    },
    {
      title: "Tone of voice",
      href: brandPath(brandSlug, "/rules/tone"),
      icon: Sparkles,
      disabled: !brandSlug,
    },
    {
      title: "Grammar & punctuation",
      href: brandPath(brandSlug, "/rules/grammar"),
      icon: Languages,
      disabled: !brandSlug,
    },
    {
      title: "Numbers & values",
      href: brandPath(brandSlug, "/rules/numbers"),
      icon: Languages,
      disabled: !brandSlug,
    },
    {
      title: "Terminology",
      href: brandPath(brandSlug, "/rules/terminology"),
      icon: FileText,
      disabled: !brandSlug,
    },
    {
      title: "Accessibility & inclusivity",
      href: brandPath(brandSlug, "/rules/accessibility"),
      icon: Accessibility,
      disabled: !brandSlug,
    },
    {
      title: "Custom rules",
      href: brandPath(brandSlug, "/rules/custom"),
      icon: Plus,
      disabled: !brandSlug,
    },
    {
      title: "Learn",
      href: brandPath(brandSlug, "/rules/learn"),
      icon: GraduationCap,
      disabled: !brandSlug,
    },
  ];


  const otherNav: NavItem[] = [
    {
      title: "Reviews",
      href: brandPath(brandSlug, "/reviews"),
      icon: Star,
      disabled: true,
    },
    {
      title: "Plugins",
      href: brandPath(brandSlug, "/plugins/integrations"),
      icon: Plug,
      disabled: !brandSlug,
    },
    {
      title: "Settings",
      href: "/app/settings",
      icon: Settings,
    },
  ];

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    
    // Determine active state more precisely
    let isActive = false;
    if (item.href && item.href !== "#") {
      // Exact match
      if (pathname === item.href) {
        isActive = true;
      } 
      // For "Overview" link specifically, only match exact path or /rules/ with nothing after
      else if (item.title === "Overview" && pathname?.startsWith(item.href)) {
        // Only match if the path is exactly /rules or /rules/ (with trailing slash)
        const remainingPath = pathname.slice(item.href.length);
        isActive = remainingPath === "" || remainingPath === "/";
      }
      // For "Tone of voice", "Grammar & punctuation", "Numbers & values" - match any sub-route
      else if (
        (item.title === "Tone of voice" || 
         item.title === "Grammar & punctuation" || 
         item.title === "Numbers & values") &&
        pathname?.startsWith(item.href + "/")
      ) {
        isActive = true;
      }
      // For other links, use prefix matching but ensure it's a proper segment boundary
      else if (pathname?.startsWith(item.href)) {
        const remainingPath = pathname.slice(item.href.length);
        // Match if remaining path starts with / (proper segment) or is empty
        isActive = remainingPath === "" || remainingPath.startsWith("/");
      }
    }
    
    const isDisabled = item.disabled;

    if (isDisabled || !item.href || item.href === "#") {
      return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton disabled tooltip={item.title}>
            <Icon />
            <span>{item.title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    }

    return (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
          <Link href={item.href}>
            <Icon />
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <Link href="/app/dashboard" className="flex items-center gap-2 px-2 py-3 hover:opacity-80 transition-opacity">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
            I
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold">Intone</span>
            <span className="text-xs text-muted-foreground">Brand language</span>
          </div>
        </Link>
        <div className="px-2 pb-2">
          <BrandSelector />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Rules</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {rulesNav.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {otherNav.map(renderNavItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

