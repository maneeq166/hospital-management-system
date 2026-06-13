"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { IconPill, IconCheck } from "@tabler/icons-react"

type MockRx = {
  id: string; patient: string; medicine: string; dose: string; frequency: string; qty: number; status: string; stock: number; issuedAt: string
}

const mockPrescriptions: MockRx[] = [
  { id: "RX-001", patient: "Ali Hassan", medicine: "Amoxicillin 500mg", dose: "500mg", frequency: "3 times daily", qty: 15, status: "issued", stock: 120, issuedAt: "09:35 AM" },
  { id: "RX-002", patient: "Fatima Ahmed", medicine: "Paracetamol 500mg", dose: "500mg", frequency: "4 times daily", qty: 20, status: "dispensed", stock: 200, issuedAt: "09:50 AM" },
  { id: "RX-003", patient: "Khalid Nasser", medicine: "Omeprazole 20mg", dose: "20mg", frequency: "once daily", qty: 14, status: "issued", stock: 5, issuedAt: "10:15 AM" },
  { id: "RX-004", patient: "Aisha Omar", medicine: "Cetirizine 10mg", dose: "10mg", frequency: "once daily", qty: 10, status: "issued", stock: 45, issuedAt: "10:30 AM" },
  { id: "RX-005", patient: "Saeed Rashid", medicine: "Ciprofloxacin 500mg", dose: "500mg", frequency: "2 times daily", qty: 10, status: "issued", stock: 0, issuedAt: "08:45 AM" },
  { id: "RX-006", patient: "Noora Saad", medicine: "Salbutamol Inhaler", dose: "2 puffs", frequency: "as needed", qty: 1, status: "partially_dispensed", stock: 3, issuedAt: "10:05 AM" },
]

export default function PharmacyPage() {
  const { t } = useLanguage()
  const [selectedRx, setSelectedRx] = useState<MockRx | null>(null)
  const [dispenseQty, setDispenseQty] = useState(0)

  const pendingCount = mockPrescriptions.filter((r) => r.status === "issued").length
  const dispensedCount = mockPrescriptions.filter((r) => r.status === "dispensed" || r.status === "partially_dispensed").length

  const columns: Column<MockRx>[] = [
    { key: "id", header: "RX #", cell: (item) => <span className="font-mono text-xs font-medium">{item.id}</span> },
    { key: "patient", header: "Patient", cell: (item) => <span className="font-medium">{item.patient}</span> },
    { key: "medicine", header: t.pharmacy.medicine, cell: (item) => <div><p className="text-sm font-medium">{item.medicine}</p><p className="text-xs text-muted-foreground">{item.dose} - {item.frequency}</p></div> },
    { key: "qty", header: t.pharmacy.quantity, cell: (item) => <span className="font-mono text-sm">{item.qty}</span> },
    { key: "stock", header: t.pharmacy.stockAvailable, cell: (item) => {
      if (item.stock === 0) return <span className="font-mono text-xs text-destructive font-bold">{t.pharmacy.noStock}</span>
      if (item.stock < 10) return <span className="font-mono text-xs text-orange-500">{item.stock} ({t.pharmacy.lowStock})</span>
      return <span className="font-mono text-xs text-muted-foreground">{item.stock}</span>
    }},
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <Button variant="ghost" size="icon-xs" onClick={() => { setSelectedRx(item); setDispenseQty(item.qty) }} disabled={item.stock === 0}>
        <IconPill size={14} />
      </Button>
    ), className: "text-right" },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.pharmacy.title} description={t.pharmacy.description} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Pending</p>
            <p className="text-2xl font-heading font-medium mt-1">{pendingCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Dispensed Today</p>
            <p className="text-2xl font-heading font-medium mt-1">{dispensedCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Low Stock Items</p>
            <p className="text-2xl font-heading font-medium mt-1 text-orange-500">{mockPrescriptions.filter((r) => r.stock > 0 && r.stock < 10).length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="h-6">Pending: {pendingCount}</Badge>
            <Badge variant="secondary" className="h-6">Low Stock: {mockPrescriptions.filter((r) => r.stock > 0 && r.stock < 10).length}</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={mockPrescriptions} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={!!selectedRx} onOpenChange={(o) => { if (!o) setSelectedRx(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.pharmacy.dispense}</DialogTitle>
            <DialogDescription>{selectedRx?.medicine} for {selectedRx?.patient}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-muted p-3 space-y-1 text-sm">
              <p><span className="text-muted-foreground">Prescribed:</span> {selectedRx?.qty}</p>
              <p><span className="text-muted-foreground">Dose:</span> {selectedRx?.dose} - {selectedRx?.frequency}</p>
              <p><span className="text-muted-foreground">{t.pharmacy.stockAvailable}:</span> <span className={selectedRx && selectedRx.stock < 10 ? "text-orange-500 font-medium" : ""}>{selectedRx?.stock}</span></p>
            </div>
            <div className="space-y-2">
              <Label>{t.pharmacy.quantity}</Label>
              <Input type="number" value={dispenseQty} onChange={(e) => setDispenseQty(Number(e.target.value))} max={selectedRx?.stock} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedRx(null)}>{t.common.cancel}</Button>
            <Button onClick={() => setSelectedRx(null)} disabled={!dispenseQty || (selectedRx ? dispenseQty > selectedRx.stock : false)}>
              <IconCheck size={16} />
              {t.pharmacy.dispense}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
