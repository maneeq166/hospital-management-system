"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { useLanguage } from "@/contexts/language-context"
import { IconHome } from "@tabler/icons-react"

export function AppBreadcrumbs() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) return null

  const labelMap: Record<string, string> = {
    dashboard: t.nav.dashboard,
    patients: t.patient.title,
    queue: t.queue.title,
    consultations: t.consultation.title,
    laboratory: t.laboratory.title,
    pharmacy: t.pharmacy.title,
    billing: t.billing.title,
    reports: t.reports.title,
    settings: t.settings.title,
    users: t.nav.users,
    "audit-logs": t.nav.auditLogs,
    inventory: t.nav.inventory,
    new: t.patient.newPatient,
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/dashboard">
              <IconHome size={14} />
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/")
          const label = labelMap[segment] || segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
          const isLast = index === segments.length - 1

          if (isLast && segments.length > 1 && segments[index - 1]) {
            return (
              <BreadcrumbItem key={href}>
                <BreadcrumbPage>{label}</BreadcrumbPage>
              </BreadcrumbItem>
            )
          }

          if (!isLast) {
            return (
              <BreadcrumbItem key={href}>
                <BreadcrumbLink asChild>
                  <Link href={href}>{label}</Link>
                </BreadcrumbLink>
                <BreadcrumbSeparator />
              </BreadcrumbItem>
            )
          }

          return null
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
