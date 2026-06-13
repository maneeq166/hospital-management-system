import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface LoadingStateProps {
  className?: string
  count?: number
}

export function LoadingState({ className, count = 3 }: LoadingStateProps) {
  return (
    <div className={cn("flex flex-col gap-4 p-6", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-8 w-full" />
        </div>
      ))}
    </div>
  )
}
