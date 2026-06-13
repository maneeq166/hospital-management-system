"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { IconReportMoney, IconStethoscope, IconActivity, IconDownload } from "@tabler/icons-react"

const mockFinancialData = [
  { label: "Mon", revenue: 4500, consultations: 12 },
  { label: "Tue", revenue: 5200, consultations: 15 },
  { label: "Wed", revenue: 4800, consultations: 11 },
  { label: "Thu", revenue: 6100, consultations: 18 },
  { label: "Fri", revenue: 3900, consultations: 9 },
  { label: "Sat", revenue: 4200, consultations: 10 },
  { label: "Sun", revenue: 5500, consultations: 14 },
]

const maxRevenue = Math.max(...mockFinancialData.map((d) => d.revenue))
const maxConsultations = Math.max(...mockFinancialData.map((d) => d.consultations))

export default function ReportsPage() {
  const { t } = useLanguage()

  return (
    <PageContainer>
      <PageHeader title={t.reports.title} description={t.reports.description}>
        <Button size="sm" variant="outline">
          <IconDownload size={16} />
          {t.reports.generate}
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Total Revenue (Week)</p>
            <p className="text-2xl font-heading font-medium mt-1">SAR 34,200</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Total Patients (Week)</p>
            <p className="text-2xl font-heading font-medium mt-1">89</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg. Revenue/Patient</p>
            <p className="text-2xl font-heading font-medium mt-1">SAR 384</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="financial">
            <TabsList className="mb-6">
              <TabsTrigger value="financial"><IconReportMoney size={16} className="mr-2" />{t.reports.financial}</TabsTrigger>
              <TabsTrigger value="clinical"><IconStethoscope size={16} className="mr-2" />{t.reports.clinical}</TabsTrigger>
              <TabsTrigger value="operational"><IconActivity size={16} className="mr-2" />{t.reports.operational}</TabsTrigger>
            </TabsList>

            <TabsContent value="financial">
              <CardTitle className="text-base font-heading font-medium mb-4">Daily Revenue (This Week)</CardTitle>
              <div className="flex items-end gap-3 h-40">
                {mockFinancialData.map((d) => (
                  <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-mono text-muted-foreground">SAR {d.revenue}</span>
                    <div
                      className="w-full rounded-md bg-primary/20 transition-all hover:bg-primary/30"
                      style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{d.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <CardTitle className="text-base font-heading font-medium mb-4">Consultations (This Week)</CardTitle>
                <div className="flex items-end gap-3 h-32">
                  {mockFinancialData.map((d) => (
                    <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-xs font-mono text-muted-foreground">{d.consultations}</span>
                      <div
                        className="w-full rounded-md bg-primary transition-all hover:bg-primary/80"
                        style={{ height: `${(d.consultations / maxConsultations) * 100}%` }}
                      />
                      <span className="text-xs text-muted-foreground">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="clinical">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader><CardTitle className="text-sm font-heading font-medium">Top Diagnoses</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "Hypertension", count: 28 },
                      { name: "Viral Fever", count: 22 },
                      { name: "Diabetes Type 2", count: 18 },
                      { name: "Upper Respiratory Infection", count: 15 },
                      { name: "Gastritis", count: 12 },
                    ].map((d) => (
                      <div key={d.name} className="flex items-center justify-between">
                        <span className="text-sm">{d.name}</span>
                        <span className="text-sm font-mono font-medium">{d.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-sm font-heading font-medium">Lab Tests Performed</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "CBC", count: 35 },
                      { name: "Blood Sugar", count: 28 },
                      { name: "Lipid Profile", count: 20 },
                      { name: "Urinalysis", count: 15 },
                      { name: "Liver Function", count: 12 },
                    ].map((t) => (
                      <div key={t.name} className="flex items-center justify-between">
                        <span className="text-sm">{t.name}</span>
                        <span className="text-sm font-mono font-medium">{t.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="operational">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Avg. Wait Time", value: "18 min" },
                  { label: "Avg. Consultation", value: "12 min" },
                  { label: "Avg. Lab TAT", value: "45 min" },
                  { label: "Avg. Pharmacy TAT", value: "8 min" },
                  { label: "No-Show Rate", value: "5%" },
                  { label: "Visit Completion Rate", value: "92%" },
                ].map((m) => (
                  <Card key={m.label}>
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
                      <p className="text-lg font-heading font-medium">{m.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
