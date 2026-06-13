"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { StatusBadge } from "@/components/status-badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IconPlus, IconEye, IconCash } from "@tabler/icons-react"

type MockInvoice = {
  id: string; patient: string; items: { name: string; price: number }[]; total: number; status: string; createdAt: string
}

const mockInvoices: MockInvoice[] = [
  { id: "INV-001", patient: "Ali Hassan", items: [{ name: "Consultation", price: 100 }, { name: "CBC", price: 150 }, { name: "Amoxicillin", price: 200 }], total: 450, status: "paid", createdAt: "10:00 AM" },
  { id: "INV-002", patient: "Fatima Ahmed", items: [{ name: "Consultation", price: 100 }, { name: "Blood Sugar", price: 120 }], total: 220, status: "draft", createdAt: "10:30 AM" },
  { id: "INV-003", patient: "Mohammed Salim", items: [{ name: "Consultation", price: 100 }, { name: "Lipid Profile", price: 200 }, { name: "Omeprazole", price: 90 }, { name: "Ciprofloxacin", price: 500 }], total: 890, status: "issued", createdAt: "09:15 AM" },
  { id: "INV-004", patient: "Aisha Omar", items: [{ name: "Consultation", price: 100 }, { name: "Cetirizine", price: 50 }], total: 150, status: "partially_paid", createdAt: "11:00 AM" },
  { id: "INV-005", patient: "Khalid Nasser", items: [{ name: "Consultation", price: 100 }, { name: "Liver Function", price: 300 }, { name: "Metformin", price: 800 }], total: 1200, status: "paid", createdAt: "08:30 AM" },
  { id: "INV-006", patient: "Noora Saad", items: [{ name: "Consultation", price: 100 }, { name: "Blood Culture", price: 240 }], total: 340, status: "draft", createdAt: "11:30 AM" },
  { id: "INV-007", patient: "Saeed Rashid", items: [{ name: "Consultation", price: 100 }, { name: "Urinalysis", price: 80 }, { name: "Salbutamol", price: 420 }], total: 600, status: "void", createdAt: "07:45 AM" },
]

export default function BillingPage() {
  const { t } = useLanguage()
  const [selectedInvoice, setSelectedInvoice] = useState<MockInvoice | null>(null)
  const [showPayment, setShowPayment] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("cash")

  const draftCount = mockInvoices.filter((i) => i.status === "draft").length
  const issuedCount = mockInvoices.filter((i) => i.status === "issued").length
  const paidCount = mockInvoices.filter((i) => i.status === "paid").length

  const columns: Column<MockInvoice>[] = [
    { key: "id", header: t.billing.invoiceNumber, cell: (item) => <span className="font-mono text-xs font-medium">{item.id}</span> },
    { key: "patient", header: "Patient", cell: (item) => <span className="font-medium">{item.patient}</span> },
    { key: "total", header: t.billing.total, cell: (item) => <span className="font-mono text-sm font-medium">SAR {item.total}</span> },
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "time", header: "Created", cell: (item) => <span className="text-sm text-muted-foreground">{item.createdAt}</span> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon-xs" onClick={() => setSelectedInvoice(item)}>
          <IconEye size={14} />
        </Button>
        <Button variant="ghost" size="icon-xs" onClick={() => { setSelectedInvoice(item); setShowPayment(true); setPaymentAmount(item.total) }}>
          <IconCash size={14} />
        </Button>
      </div>
    ), className: "text-right" },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.billing.title} description={t.billing.description}>
        <Button size="sm">
          <IconPlus size={16} />
          {t.billing.generateInvoice}
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Draft</p><p className="text-2xl font-heading font-medium mt-1">{draftCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Issued</p><p className="text-2xl font-heading font-medium mt-1">{issuedCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Paid</p><p className="text-2xl font-heading font-medium mt-1">{paidCount}</p></CardContent></Card>
      </div>

      <Card>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={mockInvoices} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={!!selectedInvoice && !showPayment} onOpenChange={(o) => { if (!o) setSelectedInvoice(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedInvoice?.id}</DialogTitle>
            <DialogDescription>{selectedInvoice?.patient}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {selectedInvoice?.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span>{item.name}</span>
                <span className="font-mono">SAR {item.price}</span>
              </div>
            ))}
            <div className="border-t pt-3 flex items-center justify-between font-medium">
              <span>{t.billing.total}</span>
              <span className="font-mono">SAR {selectedInvoice?.total}</span>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm">{t.billing.finalizeInvoice}</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.billing.recordPayment}</DialogTitle>
            <DialogDescription>{selectedInvoice?.id} - {selectedInvoice?.patient}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>{t.billing.total}</Label>
              <p className="text-lg font-heading font-medium">SAR {selectedInvoice?.total}</p>
            </div>
            <div className="space-y-2">
              <Label>{t.billing.paidAmount}</Label>
              <Input type="number" value={paymentAmount} onChange={(e) => setPaymentAmount(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label>{t.billing.paymentMethod}</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowPayment(false); setSelectedInvoice(null) }}>{t.common.cancel}</Button>
            <Button onClick={() => { setShowPayment(false); setSelectedInvoice(null) }}>{t.billing.recordPayment}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
