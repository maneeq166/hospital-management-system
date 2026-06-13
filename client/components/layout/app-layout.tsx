"use client"

import { useState, type ReactNode } from "react"
import { AppSidebar } from "./app-sidebar"
import { AppHeader } from "./app-header"
import { AppBreadcrumbs } from "@/components/app-breadcrumbs"

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AppHeader onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)} />
        <div className="px-6 pt-3 pb-0 bg-muted/30">
          <AppBreadcrumbs />
        </div>
        <main className="flex-1 overflow-y-auto bg-muted/30">
          {children}
        </main>
      </div>
    </div>
  )
}
