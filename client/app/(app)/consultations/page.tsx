"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { IconEye } from "@tabler/icons-react"
import { useRouter } from "next/navigation"

const mockConsultations = [
  { id: "C001", patient: "Ali Hassan", doctor: "Dr. Ahmed", diagnosis: "Viral Fever", date: "2026-06-11", status: "completed" as const },
  { id: "C002", patient: "Fatima Ahmed", doctor: "Dr. Sara", diagnosis: "Hypertension", date: "2026-06-11", status: "in_progress" as const },
  { id: "C003", patient: "Mohammed Salim", doctor: "Dr. Khalid", diagnosis: "Diabetes Type 2", date: "2026-06-10", status: "locked" as const },
  { id: "C004", patient: "Aisha Omar", doctor: "Dr. Ahmed", diagnosis: "Allergic Reaction", date: "2026-06-10", status: "completed" as const },
  { id: "C005", patient: "Khalid Nasser", doctor: "Dr. Sara", diagnosis: "Gastritis", date: "2026-06-09", status: "draft" as const },
]

export default function ConsultationsPage() {
  const { t } = useLanguage()
  const router = useRouter()

  const columns: Column<(typeof mockConsultations)[0]>[] = [
    { key: "patient", header: "Patient", cell: (item) => <span className="font-medium">{item.patient}</span> },
    { key: "doctor", header: "Doctor", cell: (item) => item.doctor },
    { key: "diagnosis", header: t.consultation.diagnosis, cell: (item) => (
      <span className="text-sm text-muted-foreground">{item.diagnosis}</span>
    )},
    { key: "date", header: "Date", cell: (item) => <span className="text-sm text-muted-foreground">{item.date}</span> },
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <Button variant="ghost" size="icon-xs" onClick={() => router.push(`/consultations/${item.id}`)}>
        <IconEye size={14} />
      </Button>
    ), className: "text-right" },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.consultation.title} description={t.consultation.description} />

      <Card>
        <CardHeader className="pb-0">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="h-6">Draft: 1</Badge>
            <Badge variant="secondary" className="h-6">In Progress: 1</Badge>
            <Badge variant="default" className="h-6">Completed: 3</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={mockConsultations} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>
    </PageContainer>
  )
}
