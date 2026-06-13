"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { StatusVariant } from "@/types"
import { IconLock } from "@tabler/icons-react"

const statusVariantMap: Record<string, StatusVariant> = {
  active: "default",
  completed: "default",
  paid: "default",
  dispensed: "default",
  in_consultation: "default",
  default: "default",

  pending: "outline",
  waiting: "outline",
  draft: "outline",

  in_progress: "secondary",
  called: "secondary",
  issued: "secondary",
  partially_dispensed: "secondary",
  partially_paid: "secondary",

  cancelled: "destructive",
  void: "destructive",
  no_show: "destructive",

  locked: "ghost",
  finalized: "ghost",
  corrected: "ghost",
}

function getStatusVariant(status: string): StatusVariant {
  return statusVariantMap[status] || statusVariantMap.default
}

function getDisplayLabel(status: string): string {
  return status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
}

interface StatusBadgeProps {
  status: string
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = getStatusVariant(status)
  const isLocked = status === "locked" || status === "finalized"

  return (
    <Badge
      variant={variant}
      className={cn("h-5 text-xs font-medium capitalize", className)}
    >
      {isLocked && <IconLock size={10} className="mr-1" />}
      {getDisplayLabel(status)}
    </Badge>
  )
}
