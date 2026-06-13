"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { DataTable, type Column } from "@/components/data-table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IconPlus } from "@tabler/icons-react"

type Medicine = {
  id: string; name: string; genericName: string; strength: string; qty: number; threshold: number; lastUpdated: string
}

const mockInventory: Medicine[] = [
  { id: "M001", name: "Amoxicillin", genericName: "Amoxicillin Trihydrate", strength: "500mg", qty: 120, threshold: 50, lastUpdated: "2026-06-10" },
  { id: "M002", name: "Paracetamol", genericName: "Acetaminophen", strength: "500mg", qty: 200, threshold: 100, lastUpdated: "2026-06-09" },
  { id: "M003", name: "Omeprazole", genericName: "Omeprazole", strength: "20mg", qty: 5, threshold: 30, lastUpdated: "2026-06-08" },
  { id: "M004", name: "Cetirizine", genericName: "Cetirizine HCl", strength: "10mg", qty: 45, threshold: 40, lastUpdated: "2026-06-07" },
  { id: "M005", name: "Ciprofloxacin", genericName: "Ciprofloxacin HCl", strength: "500mg", qty: 0, threshold: 50, lastUpdated: "2026-06-06" },
  { id: "M006", name: "Metformin", genericName: "Metformin HCl", strength: "850mg", qty: 300, threshold: 100, lastUpdated: "2026-06-05" },
  { id: "M007", name: "Salbutamol Inhaler", genericName: "Salbutamol Sulfate", strength: "100mcg/dose", qty: 3, threshold: 10, lastUpdated: "2026-06-04" },
  { id: "M008", name: "Insulin Glargine", genericName: "Insulin Glargine", strength: "100IU/mL", qty: 15, threshold: 20, lastUpdated: "2026-06-03" },
  { id: "M009", name: "Ibuprofen", genericName: "Ibuprofen", strength: "400mg", qty: 80, threshold: 50, lastUpdated: "2026-06-02" },
  { id: "M010", name: "Lisinopril", genericName: "Lisinopril", strength: "10mg", qty: 12, threshold: 30, lastUpdated: "2026-06-01" },
]

export default function InventoryPage() {
  const { t } = useLanguage()
  const [showAdd, setShowAdd] = useState(false)
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [addQty, setAddQty] = useState(0)

  const lowStock = mockInventory.filter((m) => m.qty <= m.threshold)
  const outOfStock = mockInventory.filter((m) => m.qty === 0)
  const totalItems = mockInventory.length

  const columns: Column<Medicine>[] = [
    { key: "name", header: t.pharmacy.medicine, cell: (item) => <div><p className="text-sm font-medium">{item.name}</p><p className="text-xs text-muted-foreground">{item.genericName}</p></div> },
    { key: "strength", header: "Strength", cell: (item) => <span className="text-sm">{item.strength}</span> },
    { key: "qty", header: "On Hand", cell: (item) => (
      <span className={`font-mono text-sm font-medium ${item.qty === 0 ? "text-destructive" : item.qty <= item.threshold ? "text-orange-500" : ""}`}>
        {item.qty}
      </span>
    )},
    { key: "threshold", header: "Min. Threshold", cell: (item) => <span className="font-mono text-xs text-muted-foreground">{item.threshold}</span> },
    { key: "status", header: t.common.status, cell: (item) => {
      if (item.qty === 0) return <Badge variant="destructive" className="h-5 text-xs">Out of Stock</Badge>
      if (item.qty <= item.threshold) return <Badge variant="outline" className="h-5 text-xs text-orange-500 border-orange-500">Low Stock</Badge>
      return <Badge variant="default" className="h-5 text-xs">In Stock</Badge>
    }},
    { key: "actions", header: t.common.actions, cell: (item) => (
      <Button variant="ghost" size="icon-xs" onClick={() => { setSelectedMedicine(item); setAddQty(0); setShowAdd(true) }}>
        <IconPlus size={14} />
      </Button>
    ), className: "text-right" },
  ]

  return (
    <PageContainer>
      <PageHeader title={t.nav.inventory} description="Manage medicine stock and inventory levels.">
        <Button size="sm" onClick={() => { setSelectedMedicine(null); setAddQty(0); setShowAdd(true) }}>
          <IconPlus size={16} />
          Add Stock
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Total Items</p><p className="text-2xl font-heading font-medium mt-1">{totalItems}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Low Stock</p><p className="text-2xl font-heading font-medium mt-1 text-orange-500">{lowStock.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Out of Stock</p><p className="text-2xl font-heading font-medium mt-1 text-destructive">{outOfStock.length}</p></CardContent></Card>
      </div>

      <Card>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={mockInventory} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Stock</DialogTitle>
            <DialogDescription>
              {selectedMedicine ? selectedMedicine.name : "Select a medicine to add stock."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {!selectedMedicine && (
              <div className="space-y-2">
                <Label>{t.pharmacy.medicine}</Label>
                <Select onValueChange={(v) => setSelectedMedicine(mockInventory.find((m) => m.id === v) || null)}>
                  <SelectTrigger><SelectValue placeholder="Select medicine" /></SelectTrigger>
                  <SelectContent>
                    {mockInventory.map((m) => <SelectItem key={m.id} value={m.id}>{m.name} ({m.strength})</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}
            {selectedMedicine && (
              <>
                <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
                  <p><span className="text-muted-foreground">Current Stock:</span> {selectedMedicine.qty}</p>
                  <p><span className="text-muted-foreground">Threshold:</span> {selectedMedicine.threshold}</p>
                </div>
                <div className="space-y-2">
                  <Label>Quantity to Add</Label>
                  <Input type="number" value={addQty} onChange={(e) => setAddQty(Number(e.target.value))} min={1} />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>{t.common.cancel}</Button>
            <Button onClick={() => setShowAdd(false)} disabled={!selectedMedicine || !addQty}>{t.common.save}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
