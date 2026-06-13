"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import {
  IconLanguage,
  IconMoon,
  IconSun,
  IconBell,
  IconMenu2,
  IconLogout,
  IconUser,
  IconHealthRecognition,
} from "@tabler/icons-react"

interface AppHeaderProps {
  onToggleSidebar: () => void
}

export function AppHeader({ onToggleSidebar }: AppHeaderProps) {
  const { lang, dir, t, toggleLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="flex h-14 shrink-0 items-center border-b bg-background px-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="shrink-0">
          <IconMenu2 size={20} />
        </Button>

        <div className="flex items-center gap-3 ltr:ml-0 rtl:mr-0">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
              <IconHealthRecognition className="text-primary" size={20} />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-heading font-medium leading-tight">
                {t.common.hospitalNameAr}
              </p>
              <p className="text-xs text-muted-foreground leading-tight">
                {t.common.hospitalName}
              </p>
            </div>
          </Link>
        </div>
      </div>

      <div className={cn("flex items-center gap-1", dir === "rtl" ? "mr-auto" : "ml-auto")}>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="shrink-0"
          title="Toggle theme (D)"
        >
          {resolvedTheme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleLanguage}
          className="shrink-0"
          title={lang === "ar" ? "English" : "العربية"}
        >
          <IconLanguage size={18} />
        </Button>

        <Button variant="ghost" size="icon" className="shrink-0 relative">
          <IconBell size={18} />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            3
          </span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  AD
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align={dir === "rtl" ? "start" : "end"} className="w-48">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Admin User</span>
                <span className="text-xs text-muted-foreground">Administrator</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconUser size={16} className="mr-2" />
              {t.header.profile}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconLogout size={16} className="mr-2" />
              {t.header.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
