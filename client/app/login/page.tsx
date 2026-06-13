"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { useTheme } from "next-themes"
import {
  IconHealthRecognition,
  IconLanguage,
  IconSun,
  IconMoon,
  IconUser,
  IconLock,
  IconEye,
  IconEyeOff,
} from "@tabler/icons-react"

export default function LoginPage() {
  const router = useRouter()
  const { lang, dir, t, toggleLanguage } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      localStorage.setItem("hospital-auth", "true")
      setIsLoading(false)
      router.push("/dashboard")
    }, 1000)
  }

  return (
    <div className="flex min-h-svh flex-col" dir={dir} lang={lang}>
      <div className="flex items-center justify-end gap-2 p-4">
        <Button variant="ghost" size="icon" onClick={toggleLanguage} title={lang === "ar" ? "English" : "العربية"}>
          <IconLanguage size={18} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          title="Toggle theme"
        >
          {resolvedTheme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
        </Button>
      </div>

      <div className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 mb-4">
              <IconHealthRecognition className="text-primary" size={40} />
            </div>
            <h1 className="text-xl font-heading font-medium text-center">
              {t.common.hospitalNameAr}
            </h1>
            <p className="text-sm text-muted-foreground text-center mt-0.5">
              {t.common.hospitalName}
            </p>
          </div>

          <Card>
            <CardHeader className="pb-4">
              <h2 className="text-base font-heading font-medium text-center">
                {t.login.title}
              </h2>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">{t.login.username}</Label>
                  <div className="relative">
                    <IconUser
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="username"
                      placeholder={t.login.username}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="h-8 pl-9"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">{t.login.password}</Label>
                  <div className="relative">
                    <IconLock
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={t.login.password}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-8 pl-9 pr-9"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <IconEyeOff size={14} /> : <IconEye size={14} />}
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? t.common.loading : t.login.loginButton}
                </Button>
              </CardFooter>
            </form>
          </Card>

          <div className="mt-6 h-20 w-full rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
        </div>
      </div>
    </div>
  )
}
