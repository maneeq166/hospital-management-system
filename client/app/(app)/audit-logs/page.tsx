"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

type AuditEntry = {
  id: string; user: string; role: string; action: string; entity: string; timestamp: string; reason?: string
}

const mockAuditLogs: AuditEntry[] = [
  { id: "A001", user: "Admin User", role: "Administrator", action: "LOGIN", entity: "User Session", timestamp: "2026-06-11 08:00 AM" },
  { id: "A002", user: "Ahmed Salem", role: "Receptionist", action: "CREATE_PATIENT", entity: "Patient", timestamp: "2026-06-11 08:15 AM" },
  { id: "A003", user: "Dr. Sara Ali", role: "Doctor", action: "FINALIZE_CONSULTATION", entity: "Consultation", timestamp: "2026-06-11 09:30 AM" },
  { id: "A004", user: "Khalid Hassan", role: "Lab Technician", action: "FINALIZE_RESULT", entity: "Lab Result", timestamp: "2026-06-11 10:00 AM" },
  { id: "A005", user: "Noura Saad", role: "Pharmacist", action: "DISPENSE_MEDICINE", entity: "Prescription", timestamp: "2026-06-11 10:15 AM" },
  { id: "A006", user: "Samir Ahmed", role: "Accountant", action: "FINALIZE_INVOICE", entity: "Invoice", timestamp: "2026-06-11 10:30 AM" },
  { id: "A007", user: "Admin User", role: "Administrator", action: "UNLOCK_RECORD", entity: "Invoice", timestamp: "2026-06-10 02:00 PM", reason: "Correction approved by director" },
  { id: "A008", user: "Dr. Khalid Omar", role: "Doctor", action: "CREATE_PRESCRIPTION", entity: "Prescription", timestamp: "2026-06-10 01:30 PM" },
]

const entityTypes = ["All", "Patient", "Consultation", "Lab Result", "Prescription", "Invoice", "User Session"]
const actions = ["All", "LOGIN", "CREATE_PATIENT", "FINALIZE_CONSULTATION", "FINALIZE_RESULT", "DISPENSE_MEDICINE", "FINALIZE_INVOICE", "UNLOCK_RECORD", "CREATE_PRESCRIPTION"]

export default function AuditLogsPage() {
  const { t } = useLanguage()
  const [entityFilter, setEntityFilter] = useState("All")
  const [actionFilter, setActionFilter] = useState("All")

  const filtered = mockAuditLogs.filter((log) => {
    if (entityFilter !== "All" && log.entity !== entityFilter) return false
    if (actionFilter !== "All" && log.action !== actionFilter) return false
    return true
  })

  const columns: Column<AuditEntry>[] = [
    { key: "user", header: "User", cell: (item) => <div><p className="text-sm font-medium">{item.user}</p><p className="text-xs text-muted-foreground">{item.role}</p></div> },
    { key: "action", header: "Action", cell: (item) => <span className="font-mono text-xs font-medium">{item.action}</span> },
    { key: "entity", header: "Entity", cell: (item) => <Badge variant="secondary" className="h-5 text-xs">{item.entity}</Badge> },
    { key: "reason", header: "Reason", cell: (item) => <span className="text-xs text-muted-foreground">{item.reason || "-"}</span> },
    { key: "time", header: "Timestamp", cell: (item) => <span className="text-xs text-muted-foreground">{item.timestamp}</span> },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.nav.auditLogs} description="Track all system actions and changes." />

      <Card>
        <CardContent className="pt-4 space-y-4">
          <div className="flex items-center gap-4">
            <Select value={entityFilter} onValueChange={setEntityFilter}>
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                {entityTypes.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {actions.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input type="date" className="w-40" />
          </div>
          <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>
    </PageContainer>
  )
}
