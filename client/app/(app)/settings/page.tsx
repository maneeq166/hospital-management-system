"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { IconSun, IconMoon, IconLanguage, IconBell, IconServer } from "@tabler/icons-react"

export default function SettingsPage() {
  const { t, lang, toggleLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <PageContainer>
      <PageHeader title={t.settings.title} description={t.settings.description} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              <IconLanguage size={18} className="text-primary" />
              {t.settings.language}
            </CardTitle>
            <CardDescription>
              {lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" onClick={toggleLanguage}>
              <IconLanguage size={16} className="mr-2" />
              {lang === "ar" ? "English" : "العربية"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              {resolvedTheme === "dark" ? <IconSun size={18} className="text-primary" /> : <IconMoon size={18} className="text-primary" />}
              {t.settings.appearance}
            </CardTitle>
            <CardDescription>
              {resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
              {resolvedTheme === "dark" ? <IconSun size={16} className="mr-2" /> : <IconMoon size={16} className="mr-2" />}
              {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              <IconBell size={18} className="text-primary" />
              {t.settings.notifications}
            </CardTitle>
            <CardDescription>
              {t.settings.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Notification settings coming soon.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              <IconServer size={18} className="text-primary" />
              {t.settings.system}
            </CardTitle>
            <CardDescription>
              {t.settings.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Version 1.0.0 | Al-Nashma Rural Hospital
            </p>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
