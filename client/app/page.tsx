"use client"

import { useEffect, useState, type ComponentType } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Bell,
  Building2,
  Check,
  ClipboardList,
  Coins,
  FileCheck2,
  FlaskConical,
  Languages,
  ListChecks,
  LockKeyhole,
  LogOut,
  MapPin,
  Menu,
  Pill,
  ReceiptText,
  Search,
  ShieldCheck,
  Stethoscope,
  Sun,
  Timer,
  User,
  UsersRound,
  X,
} from "lucide-react"

import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const images = {
  hero: "/asset/1781123670253.jpg.jpeg",
  showcase: "/asset/1781123437136.jpg.jpeg",
}

const copy = {
  en: {
    hospitalName: "Al-Nashma Rural Hospital",
    hospitalNameAr: "مستشفى النشمه الريفي",
    login: "Login",
    language: "العربية",
    viewSystem: "View System",
    heroEyebrow: "LAN-based hospital operations",
    heroTitle: "One connected operating system for Al-Nashma Rural Hospital.",
    heroText:
      "A presentation-ready hospital management interface for reception, doctors, laboratory, pharmacy, billing, and administration on the local hospital network.",
    stats: [
      { label: "Patients Today", value: "128", note: "registered and routed" },
      { label: "Active Queue", value: "34", note: "waiting by department" },
      { label: "Lab Requests", value: "19", note: "pending and in progress" },
    ],
    workflowTitle: "From reception desk to final invoice",
    workflowText:
      "The system follows the real patient journey inside a single hospital, keeping every department aligned without internet dependency.",
    workflow: ["Reception", "Doctor", "Laboratory", "Pharmacy", "Billing"],
    capabilitiesTitle: "Built around hospital work, not SaaS dashboards",
    capabilitiesText:
      "Each module supports the handoffs that happen during a patient visit, with bilingual screens and traceable activity.",
    capabilities: [
      {
        title: "Patient Management",
        description:
          "Register patients, maintain MRNs, and keep a unified visit history.",
      },
      {
        title: "Doctor Workspace",
        description:
          "Review queue, document consultations, request labs, and write prescriptions.",
      },
      {
        title: "Laboratory",
        description:
          "Receive doctor requests, enter results, and return them to the patient record.",
      },
      {
        title: "Pharmacy",
        description:
          "Dispense prescribed medicines while tracking stock movement locally.",
      },
      {
        title: "Billing",
        description:
          "Create invoices from services, medicines, and lab work with payment status.",
      },
      {
        title: "Audit & Security",
        description:
          "Protect access with roles and keep a visible audit trail for directors.",
      },
    ],
    showcaseTitle:
      "A system designed for one hospital, one network, one record",
    showcaseText:
      "The landing experience is intentionally hospital-specific: it explains how the director can see departments, patient flow, and accountability from a single local deployment.",
    showcasePoints: [
      "Unified patient record",
      "Department integration",
      "Secure operations",
      "Arabic & English support",
    ],
    calloutTitle: "Director-ready control",
    calloutText:
      "Every visit, invoice, prescription, and lab request can be traced across departments without leaving the hospital LAN.",
    dashboardTitle: "Operational dashboard preview",
    dashboardText:
      "The reveal focuses on live hospital movement: who is waiting, what is pending, and where revenue or clinical work needs attention.",
    dashboardItems: [
      "Live Queue",
      "Patient Timeline",
      "Revenue Tracking",
      "Lab Orders",
      "Prescription Flow",
    ],
    bannerHeadline: "One Platform For Every Patient Journey",
    bannerSubheadline:
      "Manage patient registration, consultations, laboratory workflows, pharmacy operations, billing, and reporting from a single system.",
    bannerTrust1: "Arabic + English",
    bannerTrust2: "LAN Based",
    bannerTrust3: "Multi User",
    bannerTrust4: "Secure Audit Logs",
    bannerLogin: "Login",
    bannerViewDashboard: "View Dashboard",
    bannerHospitalOps: "Hospital Operations",
    bannerReception: "Reception",
    bannerDoctors: "Doctors",
    bannerLaboratory: "Laboratory",
    bannerPharmacy: "Pharmacy",
    bannerBilling: "Billing",
    footerSubtitle: "Integrated Hospital Management System",
    footerQuickLinks: "Quick Links",
    footerOperations: "Operations",
    footerModules: "System Modules",
    footerLocation: "Location",
    footerAddress: "Najd an Nashamah, Yemen",
    footerMapCode: "9XMF+29R",
    footerOpenLocation: "Open Location",
    footerSystemName: "Integrated Hospital Management System",
    footerVersion: "Version 1.0",
    languageSupport: "Arabic and English support",
    copyright: "All rights reserved.",
  },
  ar: {
    hospitalName: "مستشفى النشمه الريفي",
    hospitalNameAr: "Al-Nashma Rural Hospital",
    login: "تسجيل الدخول",
    language: "English",
    viewSystem: "عرض النظام",
    heroEyebrow: "تشغيل المستشفى عبر الشبكة المحلية",
    heroTitle: "نظام تشغيلي موحد لمستشفى النشمه الريفي.",
    heroText:
      "واجهة إدارة مستشفى جاهزة للعرض أمام الإدارة، تربط الاستقبال والأطباء والمختبر والصيدلية والفوترة والإدارة داخل شبكة المستشفى المحلية.",
    stats: [
      { label: "مرضى اليوم", value: "128", note: "تم التسجيل والتوجيه" },
      { label: "قائمة الانتظار", value: "34", note: "حسب القسم" },
      { label: "طلبات المختبر", value: "19", note: "معلقة وقيد التنفيذ" },
    ],
    workflowTitle: "من الاستقبال إلى الفاتورة النهائية",
    workflowText:
      "يتبع النظام رحلة المريض داخل مستشفى واحد، ويحافظ على تنسيق الأقسام دون الاعتماد على الإنترنت.",
    workflow: ["الاستقبال", "الطبيب", "المختبر", "الصيدلية", "الفوترة"],
    capabilitiesTitle: "مصمم لعمل المستشفى وليس كلوحة SaaS عامة",
    capabilitiesText:
      "كل وحدة تدعم التسليمات اليومية أثناء زيارة المريض، مع واجهات ثنائية اللغة ونشاط قابل للتتبع.",
    capabilities: [
      {
        title: "إدارة المرضى",
        description: "تسجيل المرضى وإدارة رقم الملف وسجل الزيارات الموحد.",
      },
      {
        title: "مساحة الطبيب",
        description:
          "متابعة الانتظار وتوثيق الكشف وطلب الفحوصات وكتابة الوصفات.",
      },
      {
        title: "المختبر",
        description:
          "استقبال طلبات الطبيب وإدخال النتائج وإعادتها إلى ملف المريض.",
      },
      {
        title: "الصيدلية",
        description: "صرف الوصفات الطبية مع تتبع حركة المخزون محليا.",
      },
      {
        title: "الفوترة",
        description: "إنشاء فواتير الخدمات والأدوية والمختبر مع حالة الدفع.",
      },
      {
        title: "التدقيق والأمان",
        description: "حماية الصلاحيات وحفظ سجل واضح للنشاط أمام الإدارة.",
      },
    ],
    showcaseTitle: "نظام لمستشفى واحد، شبكة واحدة، وسجل واحد",
    showcaseText:
      "تعرض الصفحة فكرة النظام بوضوح لمدير المستشفى: الأقسام، حركة المرضى، والمساءلة التشغيلية من نشر محلي واحد.",
    showcasePoints: [
      "سجل مريض موحد",
      "تكامل الأقسام",
      "عمليات آمنة",
      "دعم العربية والإنجليزية",
    ],
    calloutTitle: "تحكم مناسب للمدير",
    calloutText:
      "يمكن تتبع كل زيارة وفاتورة ووصفة وطلب مختبر عبر الأقسام دون مغادرة شبكة المستشفى المحلية.",
    dashboardTitle: "معاينة لوحة التشغيل",
    dashboardText:
      "يركز العرض على حركة المستشفى المباشرة: من ينتظر، وما هو معلق، وأين تحتاج الإيرادات أو الأعمال السريرية إلى متابعة.",
    dashboardItems: [
      "قائمة انتظار مباشرة",
      "مسار المريض",
      "تتبع الإيرادات",
      "طلبات المختبر",
      "مسار الوصفة",
    ],
    bannerHeadline: "منصة واحدة لكل رحلة مريض",
    bannerSubheadline:
      "إدارة تسجيل المرضى والاستشارات وسير عمل المختبر وعمليات الصيدلية والفوترة والتقارير من نظام واحد.",
    bannerTrust1: "العربية + الإنجليزية",
    bannerTrust2: "شبكة محلية",
    bannerTrust3: "متعدد المستخدمين",
    bannerTrust4: "سجل تدقيق آمن",
    bannerLogin: "تسجيل الدخول",
    bannerViewDashboard: "عرض لوحة القيادة",
    bannerHospitalOps: "عمليات المستشفى",
    bannerReception: "الاستقبال",
    bannerDoctors: "الأطباء",
    bannerLaboratory: "المختبر",
    bannerPharmacy: "الصيدلية",
    bannerBilling: "الفوترة",
    footerSubtitle: "نظام إدارة مستشفيات متكامل",
    footerQuickLinks: "روابط سريعة",
    footerOperations: "العمليات",
    footerModules: "وحدات النظام",
    footerLocation: "الموقع",
    footerAddress: "نجد النشمه، اليمن",
    footerMapCode: "9XMF+29R",
    footerOpenLocation: "فتح الموقع",
    footerSystemName: "نظام إدارة مستشفيات متكامل",
    footerVersion: "الإصدار 1.0",
    languageSupport: "دعم العربية والإنجليزية",
    copyright: "جميع الحقوق محفوظة.",
  },
}

const capabilityIcons = [
  Stethoscope,
  FlaskConical,
  Pill,
  ReceiptText,
  ShieldCheck,
]

const workflowIcons = [ClipboardList, Stethoscope, FlaskConical, Pill, Coins]

function useLandingCopy() {
  const { lang } = useLanguage()
  return copy[lang]
}

function SectionIntro({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string
  title: string
  text: string
  align?: "center" | "start"
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-start"
      )}
    >
      <Badge variant="secondary" className="mb-5 rounded-full px-3 py-1">
        {eyebrow}
      </Badge>
      <h2 className="font-heading text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-muted-foreground">{text}</p>
    </div>
  )
}

function Navbar() {
  const { lang, dir, t, toggleLanguage } = useLanguage()
  const router = useRouter()
  const [isAuth, setIsAuth] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setIsAuth(localStorage.getItem("hospital-auth") === "true")
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileOpen(false)
  }

  function handleLogout() {
    localStorage.removeItem("hospital-auth")
    router.refresh()
  }

  const publicLinks = [
    { label: t.landing.navOverview, id: "overview" },
    { label: t.landing.navWorkflow, id: "workflow" },
    { label: t.landing.navCommandCenters, id: "capabilities" },
    { label: t.landing.navSystemPreview, id: "preview" },
  ]

  const appLinks = [
    { label: t.nav.dashboard, href: "/dashboard" },
    { label: t.nav.patients, href: "/patients" },
    { label: t.nav.queue, href: "/queue" },
    { label: t.nav.laboratory, href: "/laboratory" },
    { label: t.nav.pharmacy, href: "/pharmacy" },
    { label: t.nav.billing, href: "/billing" },
  ]

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b bg-background/95 backdrop-blur-md shadow-xs"
          : "border-transparent bg-background/80"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        {/* Logo */}
        <Link href={isAuth ? "/dashboard" : "/"} className="flex items-center gap-3 shrink-0">
          <div className="flex size-9 items-center justify-center rounded-xl border bg-card shadow-sm">
            <Building2 className="size-[18px] text-primary" />
          </div>
          <div className="leading-tight max-md:hidden">
            <p className="font-heading text-sm font-semibold">{t.common.hospitalName}</p>
            <p className="text-[11px] text-muted-foreground">{t.common.hospitalNameAr}</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {(isAuth ? appLinks : publicLinks).map((item) =>
            "id" in item ? (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id!)}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/60"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/60"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {isAuth ? (
            <>
              {/* Global Search */}
              <div className="relative hidden sm:block w-48 lg:w-56">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder={t.common.search}
                  className="h-8 pl-8 text-sm rounded-lg"
                />
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="icon" className="shrink-0 relative">
                <Bell className="size-[18px]" />
                <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-primary-foreground">
                  3
                </span>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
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
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" />
                    {t.header.logout}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              {/* Language toggle */}
              <Button variant="ghost" size="icon" onClick={toggleLanguage} className="shrink-0" title={lang === "ar" ? "English" : "العربية"}>
                <Languages className="size-[18px]" />
              </Button>
              {/* Login */}
              <Button asChild size="sm" className="rounded-lg h-8">
                <Link href="/login">{t.landing.login}</Link>
              </Button>
            </>
          )}

          {/* Mobile menu trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="shrink-0 md:hidden">
                <Menu className="size-[18px]" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "left" : "right"} className="w-72">
              <SheetHeader className="border-b pb-4 mb-4">
                <SheetTitle className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg border bg-card">
                    <Building2 className="size-4 text-primary" />
                  </div>
                  <span className="font-heading text-sm font-semibold">{t.common.hospitalName}</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1">
                {(isAuth ? appLinks : publicLinks).map((item) =>
                  "id" in item ? (
                    <button
                      key={item.id}
                      onClick={() => scrollTo(item.id!)}
                      className="flex items-center px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href!}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>

              <div className="mt-6 border-t pt-4">
                {isAuth ? (
                  <button
                    onClick={() => { handleLogout(); setMobileOpen(false) }}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
                  >
                    <LogOut className="size-4" />
                    {t.header.logout}
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button asChild variant="default" size="sm" onClick={() => setMobileOpen(false)}>
                      <Link href="/login">{t.landing.login}</Link>
                    </Button>
                    <Button variant="outline" size="sm" onClick={toggleLanguage} className="gap-2">
                      <Languages className="size-4" />
                      {lang === "ar" ? "English" : "العربية"}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function HeroSection() {
  const t = useLandingCopy()
  const kpis = [
    {
      icon: UsersRound,
      label: "Patients Today",
      value: "128",
      description: "Registered, routed, and tracked",
    },
    {
      icon: ListChecks,
      label: "Active Queue",
      value: "34",
      description: "Waiting across departments",
    },
    {
      icon: FlaskConical,
      label: "Pending Lab Orders",
      value: "19",
      description: "Requested by doctors",
    },
    {
      icon: Coins,
      label: "Daily Revenue",
      value: "$4.8k",
      description: "Collected and invoiced today",
    },
  ]
  const queueRows = [
    {
      ticket: "A-014",
      patient: "Ahmed Saleh",
      status: "With Doctor",
      wait: "08 min",
    },
    {
      ticket: "A-015",
      patient: "Fatima Ali",
      status: "Lab Pending",
      wait: "16 min",
    },
    {
      ticket: "B-022",
      patient: "Mohammed Nasser",
      status: "Pharmacy",
      wait: "21 min",
    },
    {
      ticket: "C-008",
      patient: "Mariam Hassan",
      status: "Billing",
      wait: "05 min",
    },
  ]
  const journey = ["Reception", "Doctor", "Laboratory", "Pharmacy", "Billing"]
  const activities = [
    {
      title: "Prescription Issued",
      description: "Dr. Sami issued 3 medicines for ticket A-014",
    },
    {
      title: "Lab Result Completed",
      description: "CBC result finalized for Fatima Ali",
    },
    {
      title: "Payment Collected",
      description: "Invoice INV-1042 marked paid at billing",
    },
    {
      title: "New Patient Registered",
      description: "MRN-3928 added by reception desk",
    },
  ]

  return (
    <section id="overview" className="relative overflow-hidden border-b bg-muted/20">
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col px-6 pt-6 pb-0 lg:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px]">
          <div className="max-w-4xl">
            <h1 className="font-heading text-5xl leading-[1.02] font-semibold tracking-tight text-balance md:text-6xl lg:text-7xl">
              Manage Every Patient Journey From One Platform
            </h1>
            <p className="mt-5 max-w-3xl text-xl leading-9 text-muted-foreground">
              Reception, doctors, laboratory, pharmacy, and billing operate
              together through one connected system, giving hospital leadership
              a live view of every patient handoff.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl px-6 text-base"
              >
                <Link href="/login">{t.login}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-6 text-base"
              >
                <Link href="/dashboard">
                  {t.viewSystem}
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative h-[260px] overflow-hidden rounded-[2rem] border bg-background p-2 shadow-xl shadow-foreground/5 lg:h-[300px]">
            <Image
              src={images.hero}
              alt={t.hospitalName}
              fill
              priority
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover p-2"
            />
            <div className="absolute inset-2 rounded-[1.5rem] ring-1 ring-foreground/10 ring-inset" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border bg-background/92 p-4 shadow-lg backdrop-blur">
              <p className="text-xs text-muted-foreground">
                {t.hospitalNameAr}
              </p>
              <p className="font-heading text-lg font-semibold">
                {t.hospitalName}
              </p>
            </div>
          </div>
        </div>

        <Card className="mt-2 rounded-[2rem] bg-background p-3 shadow-2xl shadow-foreground/10 lg:mt-10">
          <CardContent className="p-0">
            <div className="rounded-[1.5rem] border bg-muted/30 p-4 lg:p-6">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  {/* <p className="text-sm font-medium text-primary">
                    Hospital Operations Command Center
                  </p> */}
                  <h2 className="font-heading text-3xl font-semibold tracking-tight">
                    Live patient flow, clinical work, and revenue control
                  </h2>
                </div>
                <Badge className="w-fit rounded-full" variant="secondary">
                  LAN Connected
                </Badge>
              </div>

              <div className="grid gap-4 lg:grid-cols-4">
                {kpis.map(({ icon: Icon, label, value, description }) => (
                  <Card key={label} className="rounded-2xl bg-background">
                    <CardHeader className="gap-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Icon className="size-5" />
                        </div>
                        <Badge variant="outline" className="rounded-full">
                          Today
                        </Badge>
                      </div>
                      <div>
                        <CardDescription>{label}</CardDescription>
                        <CardTitle className="mt-1 text-4xl">{value}</CardTitle>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {description}
                        </p>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-[1.12fr_0.78fr_0.9fr]">
                <Card className="rounded-2xl bg-background">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Timer className="size-5 text-primary" />
                      Patient Queue
                    </CardTitle>
                    <CardDescription>
                      Tickets moving between reception, clinic, lab, pharmacy,
                      and billing.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-start">Ticket</TableHead>
                          <TableHead className="text-start">Patient</TableHead>
                          <TableHead className="text-start">Status</TableHead>
                          <TableHead className="text-start">Waiting</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {queueRows.map((row) => (
                          <TableRow key={row.ticket}>
                            <TableCell className="font-medium">
                              {row.ticket}
                            </TableCell>
                            <TableCell>{row.patient}</TableCell>
                            <TableCell>
                              <Badge
                                variant="secondary"
                                className="rounded-full"
                              >
                                {row.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {row.wait}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <Card className="rounded-2xl bg-background">
                  <CardHeader>
                    <CardTitle className="text-xl">
                      Patient Journey Flow
                    </CardTitle>
                    <CardDescription>
                      Connected department handoffs for one visit.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {journey.map((step, index) => {
                        const Icon = workflowIcons[index]
                        return (
                          <div key={step}>
                            <div className="flex items-center gap-3 rounded-2xl border bg-muted/30 p-3">
                              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Icon className="size-4" />
                              </div>
                              <span className="font-medium">{step}</span>
                            </div>
                            {index < journey.length - 1 ? (
                              <div className="ms-5 h-5 w-px bg-border" />
                            ) : null}
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-2xl bg-background">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <FileCheck2 className="size-5 text-primary" />
                      Recent Activities
                    </CardTitle>
                    <CardDescription>
                      Operational events captured across departments.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {activities.map((activity, index) => (
                        <div key={activity.title}>
                          <div className="py-3">
                            <div className="flex items-center justify-between gap-3">
                              <p className="font-medium">{activity.title}</p>
                              <Badge variant="outline" className="rounded-full">
                                Now
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                              {activity.description}
                            </p>
                          </div>
                          {index < activities.length - 1 ? <Separator /> : null}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function WorkflowStrip() {
  const { lang } = useLanguage()
  const timeline =
    lang === "ar"
      ? {
          eyebrow: "رحلة المريض",
          title: "رحلة واضحة لكل مريض داخل المستشفى",
          text: "يتحرك المريض من الاستقبال إلى الفوترة عبر مسار متصل، بينما يتم تحديث ملفه الموحد في كل قسم.",
          summary: [
            "تم إنشاء سجل المريض",
            "تمت إضافة البيانات السريرية",
            "تم إرفاق نتائج المختبر",
            "تم صرف الوصفة",
            "تم إنشاء الفاتورة",
          ],
          steps: [
            {
              name: "الاستقبال",
              description:
                "تسجيل المريض، إنشاء الزيارة، وإسناد الدور في قائمة الانتظار.",
              bullets: ["تسجيل المريض", "إنشاء الزيارة", "إسناد الدور"],
            },
            {
              name: "الطبيب",
              description: "إجراء الاستشارة، تسجيل التشخيص، وتحديد خطة العلاج.",
              bullets: ["استشارة", "تشخيص", "خطة علاج"],
            },
            {
              name: "المختبر",
              description:
                "استقبال طلبات الفحوصات، إدخال النتائج، وإصدار التقرير.",
              bullets: ["طلبات فحص", "إدخال نتائج", "تقرير"],
            },
            {
              name: "الصيدلية",
              description: "معالجة الوصفة، صرف الأدوية، وتحديث المخزون.",
              bullets: ["معالجة الوصفة", "صرف الدواء", "تحديث المخزون"],
            },
            {
              name: "الفوترة",
              description: "إنشاء الفاتورة، تحصيل الدفع، وحفظ السجلات المالية.",
              bullets: ["إنشاء فاتورة", "تحصيل الدفع", "سجلات مالية"],
            },
          ],
        }
      : {
          eyebrow: "Patient Journey Timeline",
          title: "A connected workflow from arrival to payment",
          text: "Every department contributes to one continuous patient journey, so the hospital director can see how work moves from registration to clinical care, fulfillment, and billing.",
          summary: [
            "Patient Record Created",
            "Clinical Data Added",
            "Lab Results Attached",
            "Prescription Dispensed",
            "Invoice Generated",
          ],
          steps: [
            {
              name: "Reception",
              description:
                "Patient registration, visit creation, and queue assignment.",
              bullets: [
                "Patient registration",
                "Visit creation",
                "Queue assignment",
              ],
            },
            {
              name: "Doctor",
              description:
                "Consultation, diagnosis, and treatment plan documentation.",
              bullets: ["Consultation", "Diagnosis", "Treatment plan"],
            },
            {
              name: "Laboratory",
              description:
                "Test requests, result entry, and report generation.",
              bullets: ["Test requests", "Result entry", "Report generation"],
            },
            {
              name: "Pharmacy",
              description:
                "Prescription processing, medicine dispensing, and stock updates.",
              bullets: [
                "Prescription preparing",
                "Medicine labeling",
                // "Stock updates",
              ],
            },
            {
              name: "Billing",
              description:
                "Invoice generation, payment collection, and financial records.",
              bullets: [
                "Invoice generation",
                "Payment collection",
                "Financial records",
              ],
            },
          ],
        }

  return (
    <section className="bg-background py-28" id="workflow">
      <div className="mx-auto max-w-7xl px-6">
        <SectionIntro
          eyebrow={timeline.eyebrow}
          title={timeline.title}
          text={timeline.text}
        />

        <div className="relative mt-16">
          <div className="absolute start-6 top-8 bottom-8 w-px bg-border lg:start-0 lg:end-0 lg:top-8 lg:bottom-auto lg:mx-auto lg:h-px lg:w-[calc(100%-10rem)]" />
          <div className="relative grid gap-8 lg:grid-cols-5 lg:gap-5">
            {timeline.steps.map((step, index) => {
              const Icon = workflowIcons[index]

              return (
                <div key={step.name} className="relative ps-16 lg:ps-0">
                  <div className="absolute start-0 top-0 z-10 lg:start-1/2 lg:-translate-x-1/2 rtl:lg:translate-x-1/2">
                    <div className="flex size-14 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                      <Icon className="size-6" />
                    </div>
                    <Badge className="absolute -end-2 -top-2 rounded-full px-2 py-0.5">
                      {String(index + 1).padStart(2, "0")}
                    </Badge>
                  </div>

                  <Card className="group mt-0 rounded-3xl bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:mt-24">
                    <CardHeader>
                      <CardTitle className="text-2xl">{step.name}</CardTitle>
                      <CardDescription className="min-h-14 text-base leading-7">
                        {step.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {step.bullets.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <div className="size-1.5 rounded-full bg-primary" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>

        <Card className="mt-12 rounded-3xl border-primary/15 bg-muted/30 shadow-sm">
          <CardContent className="p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {timeline.summary.map((item, index) => {
                const Icon = workflowIcons[index]
                return (
                  <div key={item} className="flex flex-1 items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                    {index < timeline.summary.length - 1 ? (
                      <Separator className="hidden flex-1 lg:block" />
                    ) : null}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function CapabilitiesSection() {
  const { lang } = useLanguage()
  const commandCenters =
    lang === "ar"
      ? {
          eyebrow: "مراكز التحكم",
          title: "مراكز تشغيل مدمجة لكل قسم أساسي",
          text: "بدلا من قوائم ميزات عامة، يعرض النظام مناطق تشغيل واضحة تساعد الإدارة على فهم حالة العمل داخل المستشفى بسرعة.",
          items: [
            {
              title: "مركز التحكم السريري",
              capabilities: [
                "قائمة الطبيب",
                "التشخيص والخطة",
                "طلبات المختبر والوصفات",
              ],
              metric: "34 حالة سريرية نشطة",
            },
            {
              title: "مركز تحكم المختبر",
              capabilities: ["طلبات الفحوصات", "إدخال النتائج", "تقارير جاهزة"],
              metric: "19 طلبا قيد المعالجة",
            },
            {
              title: "مركز تحكم الصيدلية",
              capabilities: ["صرف الوصفات", "حركة المخزون", "تنبيهات النقص"],
              metric: "7 وصفات بانتظار الصرف",
            },
            {
              title: "مركز التحكم المالي",
              capabilities: ["الفواتير", "المدفوعات", "إيرادات اليوم"],
              metric: "$4.8k تم تحصيلها اليوم",
            },
            {
              title: "مركز التدقيق والأمان",
              capabilities: [
                "صلاحيات المستخدمين",
                "سجل النشاط",
                "تتبع العمليات",
              ],
              metric: "128 عملية موثقة",
            },
          ],
        }
      : {
          eyebrow: "Command Centers",
          title: "Operational command centers for every critical department",
          text: "Instead of generic modules, the system presents compact control areas that show what each department is doing and what needs attention.",
          items: [
            {
              title: "Clinical Command Center",
              capabilities: [
                "Doctor queue",
                "Diagnosis and care plans",
                "Lab and prescription orders",
              ],
              metric: "34 active clinical cases",
            },
            {
              title: "Laboratory Command Center",
              capabilities: [
                "Test requests",
                "Result entry",
                "Report generation",
              ],
              metric: "19 orders in progress",
            },
            {
              title: "Pharmacy Command Center",
              capabilities: [
                "Prescription processing",
                "Stock movement",
                "Low-stock alerts",
              ],
              metric: "7 prescriptions pending",
            },
            {
              title: "Financial Command Center",
              capabilities: ["Invoices", "Payment collection", "Daily revenue"],
              metric: "$4.8k collected today",
            },
            {
              title: "Audit & Security Command Center",
              capabilities: [
                "User roles",
                "Activity logs",
                "Operational traceability",
              ],
              metric: "128 audited actions",
            },
          ],
        }

  return (
    <section className="bg-muted/20 py-20" id="capabilities">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionIntro
            align="start"
            eyebrow={commandCenters.eyebrow}
            title={commandCenters.title}
            text={commandCenters.text}
          />
          <Card className="rounded-3xl bg-background p-4 shadow-xl shadow-foreground/5">
            <div className="grid gap-3 md:grid-cols-2">
              {commandCenters.items.slice(0, 2).map((item, index) => {
                const Icon = capabilityIcons[index]
                return (
                  <CommandCenterCard
                    key={item.title}
                    item={item}
                    icon={Icon}
                    featured
                  />
                )
              })}
            </div>
          </Card>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {commandCenters.items.slice(2).map((item, index) => {
            const Icon = capabilityIcons[index + 2]
            return (
              <CommandCenterCard key={item.title} item={item} icon={Icon} />
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CommandCenterCard({
  item,
  icon: Icon,
  featured = false,
}: {
  item: {
    title: string
    capabilities: string[]
    metric: string
  }
  icon: ComponentType<{ className?: string }>
  featured?: boolean
}) {
  return (
    <Card
      className={cn(
        "rounded-3xl bg-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        featured && "border-primary/20 bg-primary text-primary-foreground"
      )}
    >
      <CardHeader className="pb-2">
        <div
          className={cn(
            "mb-3 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary",
            featured && "bg-primary-foreground/15 text-primary-foreground"
          )}
        >
          <Icon className="size-7" />
        </div>
        <CardTitle className="text-2xl">{item.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {item.capabilities.map((capability) => (
            <div
              key={capability}
              className={cn(
                "flex items-center gap-2 text-sm text-muted-foreground",
                featured && "text-primary-foreground/75"
              )}
            >
              <div
                className={cn(
                  "size-1.5 rounded-full bg-primary",
                  featured && "bg-primary-foreground"
                )}
              />
              <span>{capability}</span>
            </div>
          ))}
        </div>
        <Separator
          className={cn("my-4", featured && "bg-primary-foreground/20")}
        />
        <div
          className={cn(
            "flex items-center justify-between gap-3 text-sm font-medium text-primary",
            featured && "text-primary-foreground"
          )}
        >
          <span>{item.metric}</span>
          <Badge
            variant={featured ? "secondary" : "outline"}
            className="rounded-full"
          >
            Live
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}


function PreFooterBanner() {
  const { lang, dir } = useLanguage()
  const t = useLandingCopy()

  const trustBadges = [
    t.bannerTrust1,
    t.bannerTrust2,
    t.bannerTrust3,
    t.bannerTrust4,
  ]

  const opsItems = [
    t.bannerReception,
    t.bannerDoctors,
    t.bannerLaboratory,
    t.bannerPharmacy,
    t.bannerBilling,
  ]

  return (
    <section id="preview" className="relative overflow-hidden">
      <div className="relative h-[480px] md:h-[500px]">
        <Image
          src="/asset/1781123670253.jpg.jpeg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/60" />
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-5xl leading-[1.15]">
              {t.bannerHeadline}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              {t.bannerSubheadline}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {trustBadges.map((label) => (
              <Badge
                key={label}
                variant="outline"
                className="border-white/20 text-white/80 bg-white/5 px-3 py-1 text-xs font-medium rounded-full"
              >
                {label}
              </Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-11 px-7 text-sm rounded-xl shadow-lg shadow-primary/25"
            >
              <Link href="/login">{t.bannerLogin}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-7 text-sm rounded-xl border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/dashboard">{t.bannerViewDashboard}</Link>
            </Button>
          </div>
        </div>

        <div
          className={cn(
            "absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10",
            "w-[280px]"
          )}
        >
          {/* <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl">
            <div className="px-5 py-4">
              <p className="text-xs font-semibold tracking-wider text-white/60 uppercase mb-3">
                {t.bannerHospitalOps}
              </p>
              <div className="space-y-2">
                {opsItems.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="flex size-4 items-center justify-center rounded-full bg-white/15">
                      <Check className="size-2.5 text-white" />
                    </div>
                    <span className="text-sm text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>

      <div className="h-16 md:h-20" />
    </section>
  )
}

function Footer() {
  const { t: appT } = useLanguage()
  const t = useLandingCopy()

  const quickLinks = [
    { label: appT.landing.navOverview, id: "overview" },
    { label: appT.landing.navWorkflow, id: "workflow" },
    { label: t.footerOperations, id: "capabilities" },
    { label: appT.landing.navSystemPreview, id: "preview" },
    { label: appT.landing.login, href: "/login" },
  ]

  const systemModules = [
    { label: appT.nav.patients, href: "/patients" },
    { label: appT.nav.queue, href: "/queue" },
    { label: appT.nav.laboratory, href: "/laboratory" },
    { label: appT.nav.pharmacy, href: "/pharmacy" },
    { label: appT.nav.billing, href: "/billing" },
    { label: appT.nav.reports, href: "/reports" },
  ]

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Branding */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex size-10 items-center justify-center rounded-xl border bg-card shadow-sm">
                <Building2 className="size-[18px] text-primary" />
              </div>
              <div>
                <p className="font-heading text-base font-semibold leading-tight">
                  {appT.common.hospitalName}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {appT.common.hospitalNameAr}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {t.footerSubtitle}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline" className="text-[10px] px-2 py-0.5 rounded-full text-muted-foreground border-border">
                {t.bannerTrust1}
              </Badge>
              <Badge variant="outline" className="text-[10px] px-2 py-0.5 rounded-full text-muted-foreground border-border">
                {t.bannerTrust2}
              </Badge>
              <Badge variant="outline" className="text-[10px] px-2 py-0.5 rounded-full text-muted-foreground border-border">
                {t.bannerTrust3}
              </Badge>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4">
              {t.footerQuickLinks}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) =>
                "id" in item ? (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id!)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href!}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: System Modules */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4">
              {t.footerModules}
            </h4>
            <ul className="space-y-2.5">
              {systemModules.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location */}
          <div>
            <h4 className="font-heading text-sm font-semibold mb-4">
              {t.footerLocation}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="size-4 mt-0.5 shrink-0 text-primary" />
                <span>{t.footerAddress}</span>
              </li>
              <li className="ltr:ml-6 rtl:mr-6">
                <span className="font-mono text-xs">{t.footerMapCode}</span>
              </li>
              <li className="ltr:ml-6 rtl:mr-6">
                <a
                  href="https://maps.app.goo.gl/d2RLiTq15xErFZhC7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                >
                  <MapPin className="size-3.5" />
                  {t.footerOpenLocation}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              &copy; {new Date().getFullYear()} {appT.common.hospitalName}
            </span>
            <span className="text-center">{t.footerSystemName}</span>
            <span>{t.footerVersion}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  const { dir } = useLanguage()

  return (
    <main dir={dir} className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <WorkflowStrip />
      <CapabilitiesSection />
      <PreFooterBanner />
      <Footer />
    </main>
  )
}
