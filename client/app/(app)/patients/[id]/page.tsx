"use client"

import { useParams } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"
import { mockPatients } from "@/hooks/use-mock-data"
import { IconArrowLeft, IconCalendar, IconPhone, IconDroplet, IconUser, IconStethoscope, IconFlask, IconPill, IconReportMoney } from "@tabler/icons-react"
import Link from "next/link"

const mockVisits = [
  { id: "V001", date: "2026-06-11", doctor: "Dr. Ahmed", diagnosis: "Viral Fever", status: "closed" as const },
  { id: "V002", date: "2026-05-28", doctor: "Dr. Sara", diagnosis: "Hypertension", status: "closed" as const },
  { id: "V003", date: "2026-05-15", doctor: "Dr. Khalid", diagnosis: "Diabetes Type 2", status: "closed" as const },
]

const mockLabResults = [
  { id: "L001", test: "CBC", date: "2026-06-11", result: "Normal", status: "completed" as const },
  { id: "L002", test: "Blood Sugar", date: "2026-05-28", result: "140 mg/dL", status: "completed" as const },
]

const mockPrescriptions = [
  { id: "P001", medicine: "Amoxicillin 500mg", date: "2026-06-11", status: "dispensed" as const },
  { id: "P002", medicine: "Metformin 850mg", date: "2026-05-28", status: "dispensed" as const },
]

export default function PatientDetailPage() {
  const params = useParams()
  const { t } = useLanguage()
  const patient = mockPatients.find((p) => p.id === params.id)

  if (!patient) {
    return (
      <PageContainer>
        <p className="text-muted-foreground">Patient not found</p>
      </PageContainer>
    )
  }

  const info = [
    { icon: <IconUser size={14} />, label: t.patient.gender, value: patient.gender },
    { icon: <IconCalendar size={14} />, label: t.patient.dateOfBirth, value: patient.dateOfBirth },
    { icon: <IconPhone size={14} />, label: t.patient.phone, value: patient.phone },
    { icon: <IconDroplet size={14} />, label: t.patient.bloodGroup, value: patient.bloodGroup || "-" },
  ]

  return (
    <PageContainer>
      <PageHeader title={`${patient.firstName} ${patient.lastName}`} description={`${t.patient.mrn}: ${patient.mrn}`}>
        <Button variant="outline" size="sm" asChild>
          <Link href="/patients">
            <IconArrowLeft size={16} />
            {t.common.back}
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {info.map((item) => (
          <Card key={item.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {item.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium capitalize">{item.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="visits">
            <TabsList>
              <TabsTrigger value="visits"><IconStethoscope size={14} className="mr-2" />Visits</TabsTrigger>
              <TabsTrigger value="lab"><IconFlask size={14} className="mr-2" />Lab Results</TabsTrigger>
              <TabsTrigger value="rx"><IconPill size={14} className="mr-2" />Prescriptions</TabsTrigger>
              <TabsTrigger value="billing"><IconReportMoney size={14} className="mr-2" />Billing</TabsTrigger>
            </TabsList>
            <TabsContent value="visits" className="pt-4">
              <div className="space-y-3">
                {mockVisits.map((v) => (
                  <div key={v.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{v.diagnosis}</p>
                      <p className="text-xs text-muted-foreground">{v.date} &middot; {v.doctor}</p>
                    </div>
                    <StatusBadge status={v.status} />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="lab" className="pt-4">
              <div className="space-y-3">
                {mockLabResults.map((l) => (
                  <div key={l.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{l.test}</p>
                      <p className="text-xs text-muted-foreground">{l.date} &middot; {l.result}</p>
                    </div>
                    <StatusBadge status={l.status} />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="rx" className="pt-4">
              <div className="space-y-3">
                {mockPrescriptions.map((rx) => (
                  <div key={rx.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{rx.medicine}</p>
                      <p className="text-xs text-muted-foreground">{rx.date}</p>
                    </div>
                    <StatusBadge status={rx.status} />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="billing" className="pt-4">
              <p className="text-sm text-muted-foreground py-8 text-center">Billing history will appear here.</p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
