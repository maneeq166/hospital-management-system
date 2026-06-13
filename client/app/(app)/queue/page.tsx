"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { SearchInput } from "@/components/search-input"
import { DataTable, type Column } from "@/components/data-table"
import { StatusBadge } from "@/components/status-badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { mockQueue } from "@/hooks/use-mock-data"
import type { QueueItem } from "@/types"
import { IconPlayerSkipForward, IconX, IconAlertTriangle } from "@tabler/icons-react"
import { useRouter } from "next/navigation"

export default function QueuePage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [showEmergency, setShowEmergency] = useState(false)

  const filtered = mockQueue.filter((q) =>
    q.patientName.toLowerCase().includes(search.toLowerCase()),
  )

  const columns: Column<QueueItem>[] = [
    { key: "ticket", header: t.queue.ticketNumber, cell: (item) => <span className="font-mono text-sm font-bold">#{item.ticketNumber}</span> },
    { key: "name", header: t.queue.patientName, cell: (item) => <span className="font-medium">{item.patientName}</span> },
    { key: "complaint", header: "Complaint", cell: (item) => <span className="text-sm text-muted-foreground truncate max-w-[200px] inline-block">{item.chiefComplaint}</span> },
    { key: "priority", header: t.queue.priority, cell: (item) => (
      <Badge variant={item.priority === "emergency" ? "destructive" : "secondary"} className="h-5 text-xs">
        {item.priority === "emergency" && <IconAlertTriangle size={10} className="mr-1" />}
        {item.priority}
      </Badge>
    )},
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "time", header: t.queue.checkInTime, cell: (item) => <span className="text-sm text-muted-foreground">{item.checkInTime}</span> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon-xs" title="Call patient" onClick={() => router.push(`/consultations/${item.id}`)}>
          <IconPlayerSkipForward size={14} />
        </Button>
        <Button variant="ghost" size="icon-xs" title={t.queue.markNoShow}>
          <IconX size={14} />
        </Button>
      </div>
    ), className: "text-right" },
  ]

  const waitingCount = mockQueue.filter((q) => q.status === "waiting" || q.status === "called").length
  const emergencyCount = mockQueue.filter((q) => q.priority === "emergency").length
  const inProgress = mockQueue.filter((q) => q.status === "in_consultation").length

  return (
    <PageContainer>
      <PageHeader title={t.queue.title} description={t.queue.description}>
        <Button size="sm" variant="destructive" onClick={() => setShowEmergency(true)}>
          <IconAlertTriangle size={16} />
          {t.queue.emergencyOverride}
        </Button>
        <Button size="sm">
          <IconPlayerSkipForward size={16} />
          {t.queue.callNext}
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Waiting</p>
            <p className="text-2xl font-heading font-medium mt-1">{waitingCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">In Consultation</p>
            <p className="text-2xl font-heading font-medium mt-1">{inProgress}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Emergency</p>
            <p className="text-2xl font-heading font-medium mt-1 text-destructive">{emergencyCount}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <SearchInput placeholder="Search patient..." value={search} onChange={setSearch} />
        </CardHeader>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={showEmergency} onOpenChange={setShowEmergency}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.queue.emergencyOverride}</DialogTitle>
            <DialogDescription>Move an emergency patient to the front of the queue.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Patient</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                <SelectContent>
                  {mockQueue.filter((q) => q.priority === "normal" && q.status === "waiting").map((q) => (
                    <SelectItem key={q.id} value={q.id}>#{q.ticketNumber} - {q.patientName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea placeholder="Why is this an emergency?" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEmergency(false)}>{t.common.cancel}</Button>
            <Button variant="destructive" onClick={() => setShowEmergency(false)}>Move to Front</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
