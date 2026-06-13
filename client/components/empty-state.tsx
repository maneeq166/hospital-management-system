import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { IconBox } from "@tabler/icons-react"

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-4", className)}>
      <div className="mb-4 text-muted-foreground/40">
        {icon || <IconBox size={48} />}
      </div>
      <h3 className="text-base font-heading font-medium text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">{description}</p>
      )}
      {action}
    </div>
  )
}
