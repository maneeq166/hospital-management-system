"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { IconEye } from "@tabler/icons-react"

const mockLabOrders = [
  { id: "LO-001", patient: "Ali Hassan", test: "CBC", status: "pending" as const, orderedAt: "09:30 AM", priority: "normal" as const },
  { id: "LO-002", patient: "Fatima Ahmed", test: "Blood Sugar", status: "in_progress" as const, orderedAt: "09:45 AM", priority: "normal" as const },
  { id: "LO-003", patient: "Mohammed Salim", test: "Lipid Profile", status: "completed" as const, orderedAt: "08:15 AM", priority: "emergency" as const },
  { id: "LO-004", patient: "Noora Saad", test: "Blood Culture", status: "pending" as const, orderedAt: "10:00 AM", priority: "emergency" as const },
  { id: "LO-005", patient: "Saeed Rashid", test: "Urinalysis", status: "completed" as const, orderedAt: "07:30 AM", priority: "normal" as const },
  { id: "LO-006", patient: "Khalid Nasser", test: "Liver Function", status: "pending" as const, orderedAt: "10:15 AM", priority: "normal" as const },
  { id: "LO-007", patient: "Aisha Omar", test: "Kidney Function", status: "in_progress" as const, orderedAt: "10:30 AM", priority: "normal" as const },
]

export default function LaboratoryPage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<(typeof mockLabOrders)[0] | null>(null)
  const [resultValue, setResultValue] = useState("")
  const [resultUnit, setResultUnit] = useState("")
  const [resultRemarks, setResultRemarks] = useState("")

  const filtered = activeTab === "all"
    ? mockLabOrders
    : mockLabOrders.filter((o) => o.status === activeTab)

  const columns: Column<(typeof mockLabOrders)[0]>[] = [
    { key: "id", header: t.laboratory.orderId, cell: (item) => <span className="font-mono text-xs font-medium">{item.id}</span> },
    { key: "patient", header: "Patient", cell: (item) => <span className="font-medium">{item.patient}</span> },
    { key: "test", header: t.laboratory.testName, cell: (item) => item.test },
    { key: "priority", header: t.queue.priority, cell: (item) => (
      <Badge variant={item.priority === "emergency" ? "destructive" : "secondary"} className="h-5 text-xs">{item.priority}</Badge>
    )},
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "time", header: "Ordered", cell: (item) => <span className="text-sm text-muted-foreground">{item.orderedAt}</span> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <Button variant="ghost" size="icon-xs" onClick={() => { setSelectedOrder(item); setResultValue(""); setResultUnit(""); setResultRemarks("") }}>
        <IconEye size={14} />
      </Button>
    ), className: "text-right" },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.laboratory.title} description={t.laboratory.description} />

      <Card>
        <CardHeader className="pb-0">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">{t.common.all} ({mockLabOrders.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({mockLabOrders.filter((o) => o.status === "pending").length})</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress ({mockLabOrders.filter((o) => o.status === "in_progress").length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({mockLabOrders.filter((o) => o.status === "completed").length})</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={!!selectedOrder} onOpenChange={(o) => { if (!o) setSelectedOrder(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.laboratory.enterResult}</DialogTitle>
            <DialogDescription>
              {selectedOrder?.test} for {selectedOrder?.patient}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.laboratory.result}</Label>
                <Input value={resultValue} onChange={(e) => setResultValue(e.target.value)} placeholder="e.g., 13.5" />
              </div>
              <div className="space-y-2">
                <Label>{t.laboratory.unit}</Label>
                <Input value={resultUnit} onChange={(e) => setResultUnit(e.target.value)} placeholder="e.g., g/dL" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t.laboratory.referenceRange}</Label>
              <Input placeholder="e.g., 12.0 - 15.5" />
            </div>
            <div className="space-y-2">
              <Label>{t.laboratory.remarks}</Label>
              <Textarea value={resultRemarks} onChange={(e) => setResultRemarks(e.target.value)} placeholder="Any additional notes..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>{t.common.cancel}</Button>
            <Button variant="secondary">Save Draft</Button>
            <Button onClick={() => setSelectedOrder(null)}>{t.laboratory.finalizeResult}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
