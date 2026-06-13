"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"
import {
  IconDashboard,
  IconUsers,
  IconListNumbers,
  IconStethoscope,
  IconFlask,
 IconPill,
  IconReportMoney,
  IconChartBar,
  IconSettings,
  IconUserCog,
  IconShieldLock,
  IconClipboardList,
  IconBell,
  IconChartInfographic,
  IconBuildingStore,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react"

interface NavItem {
  labelKey: string
  href: string
  icon: React.ReactNode
}

const mainNavItems: NavItem[] = [
  { labelKey: "dashboard", href: "/dashboard", icon: <IconDashboard size={20} /> },
  { labelKey: "patients", href: "/patients", icon: <IconUsers size={20} /> },
  { labelKey: "queue", href: "/queue", icon: <IconListNumbers size={20} /> },
  { labelKey: "consultations", href: "/consultations", icon: <IconStethoscope size={20} /> },
  { labelKey: "laboratory", href: "/laboratory", icon: <IconFlask size={20} /> },
  { labelKey: "pharmacy", href: "/pharmacy", icon: <IconPill size={20} /> },
  { labelKey: "billing", href: "/billing", icon: <IconReportMoney size={20} /> },
  { labelKey: "reports", href: "/reports", icon: <IconChartBar size={20} /> },
]

const futureNavItems: NavItem[] = [
  { labelKey: "users", href: "/users", icon: <IconUserCog size={20} /> },
  { labelKey: "roles", href: "/roles", icon: <IconShieldLock size={20} /> },
  { labelKey: "auditLogs", href: "/audit-logs", icon: <IconClipboardList size={20} /> },
  { labelKey: "inventory", href: "/inventory", icon: <IconBuildingStore size={20} /> },
  { labelKey: "notifications", href: "/notifications", icon: <IconBell size={20} /> },
  { labelKey: "analytics", href: "/analytics", icon: <IconChartInfographic size={20} /> },
]

interface AppSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname()
  const { dir, t } = useLanguage()

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard"
    return pathname.startsWith(href)
  }

  return (
    <aside
      className={cn(
        "flex flex-col border-e bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-56",
      )}
    >
      <div className="flex h-14 items-center border-b px-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center w-full")}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20">
            <IconStethoscope className="text-primary" size={18} />
          </div>
          {!collapsed && (
            <span className="text-sm font-heading font-medium truncate">
              {t.common.hospitalNameAr}
            </span>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {mainNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href)
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              collapsed && "justify-center px-2",
            )}
            title={collapsed ? t.nav[item.labelKey as keyof typeof t.nav] : undefined}
          >
            {item.icon}
            {!collapsed && (
              <span className="truncate">{t.nav[item.labelKey as keyof typeof t.nav]}</span>
            )}
          </Link>
        ))}

        {!collapsed && (
          <div className="pt-4 pb-1">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t.common.all}
            </p>
          </div>
        )}

        {futureNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href)
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              collapsed && "justify-center px-2",
            )}
            title={collapsed ? t.nav[item.labelKey as keyof typeof t.nav] : undefined}
          >
            {item.icon}
            {!collapsed && (
              <span className="truncate">{t.nav[item.labelKey as keyof typeof t.nav]}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="border-t p-2">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            isActive("/settings")
              ? "bg-sidebar-primary text-sidebar-primary-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            collapsed && "justify-center px-2",
          )}
          title={collapsed ? t.nav.settings : undefined}
        >
          <IconSettings size={20} />
          {!collapsed && <span className="truncate">{t.nav.settings}</span>}
        </Link>

        <button
          onClick={onToggle}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium w-full transition-colors",
            "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            collapsed && "justify-center px-2",
          )}
        >
          {dir === "rtl" ? (
            collapsed ? (
              <IconChevronLeft size={20} />
            ) : (
              <IconChevronRight size={20} />
            )
          ) : collapsed ? (
            <IconChevronRight size={20} />
          ) : (
            <IconChevronLeft size={20} />
          )}
          {!collapsed && <span className="truncate text-xs text-muted-foreground">Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
