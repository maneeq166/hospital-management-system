"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconChartInfographic, IconUsers, IconReportMoney, IconCalendar } from "@tabler/icons-react"

const monthlyData = [
  { month: "Jan", patients: 180, revenue: 45000 },
  { month: "Feb", patients: 200, revenue: 52000 },
  { month: "Mar", patients: 220, revenue: 58000 },
  { month: "Apr", patients: 190, revenue: 48000 },
  { month: "May", patients: 240, revenue: 61000 },
  { month: "Jun", patients: 210, revenue: 54000 },
]

const maxPatients = Math.max(...monthlyData.map((d) => d.patients))
const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue))

export default function AnalyticsPage() {
  const { t } = useLanguage()

  return (
    <PageContainer>
      <PageHeader title={t.nav.analytics} description="Advanced analytics and trends." />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg. Monthly Patients</p>
            <p className="text-2xl font-heading font-medium mt-1">207</p>
            <p className="text-xs text-green-600 mt-1">↑ 8% vs last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg. Monthly Revenue</p>
            <p className="text-2xl font-heading font-medium mt-1">SAR 53K</p>
            <p className="text-xs text-green-600 mt-1">↑ 12% vs last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Revenue/Patient</p>
            <p className="text-2xl font-heading font-medium mt-1">SAR 256</p>
            <p className="text-xs text-green-600 mt-1">↑ 3% vs last period</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="patients">
            <TabsList className="mb-6">
              <TabsTrigger value="patients"><IconUsers size={16} className="mr-2" />Patients</TabsTrigger>
              <TabsTrigger value="revenue"><IconReportMoney size={16} className="mr-2" />Revenue</TabsTrigger>
              <TabsTrigger value="trends"><IconChartInfographic size={16} className="mr-2" />Trends</TabsTrigger>
            </TabsList>
            <TabsContent value="patients">
              <CardTitle className="text-base font-heading font-medium mb-4">Monthly Patient Volume</CardTitle>
              <div className="flex items-end gap-3 h-48">
                {monthlyData.map((d) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-mono text-muted-foreground">{d.patients}</span>
                    <div className="w-full rounded-md bg-primary/20 transition-all hover:bg-primary/30" style={{ height: `${(d.patients / maxPatients) * 100}%` }} />
                    <span className="text-xs text-muted-foreground">{d.month}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="revenue">
              <CardTitle className="text-base font-heading font-medium mb-4">Monthly Revenue (SAR)</CardTitle>
              <div className="flex items-end gap-3 h-48">
                {monthlyData.map((d) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-mono text-muted-foreground">{d.revenue}</span>
                    <div className="w-full rounded-md bg-primary transition-all hover:bg-primary/80" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }} />
                    <span className="text-xs text-muted-foreground">{d.month}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="trends">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Peak Month", value: "May (240 patients)" },
                  { label: "Best Revenue Month", value: "May (SAR 61,000)" },
                  { label: "Growth Rate", value: "+16.7% (Jan→Jun)" },
                  { label: "Projected Annual", value: "SAR ~636K" },
                ].map((t) => (
                  <div key={t.label} className="rounded-lg border p-4">
                    <p className="text-xs text-muted-foreground">{t.label}</p>
                    <p className="text-sm font-medium mt-1">{t.value}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
