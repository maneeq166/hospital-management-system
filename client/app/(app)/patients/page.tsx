"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { SearchInput } from "@/components/search-input"
import { DataTable, type Column } from "@/components/data-table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { mockPatients } from "@/hooks/use-mock-data"
import type { Patient } from "@/types"
import { IconPlus, IconEye } from "@tabler/icons-react"
import { useRouter } from "next/navigation"

const emptyForm = {
  firstName: "", lastName: "", phone: "", gender: "", dateOfBirth: "", address: "", bloodGroup: "",
}

export default function PatientsPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [showNewPatient, setShowNewPatient] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const filtered = mockPatients.filter((p) =>
    `${p.firstName} ${p.lastName} ${p.mrn} ${p.phone}`.toLowerCase().includes(search.toLowerCase()),
  )

  const columns: Column<Patient>[] = [
    { key: "mrn", header: t.patient.mrn, cell: (item) => <span className="font-mono text-xs font-medium">{item.mrn}</span> },
    { key: "name", header: "Name", cell: (item) => <span className="font-medium">{item.firstName} {item.lastName}</span> },
    { key: "phone", header: t.patient.phone, cell: (item) => item.phone },
    { key: "gender", header: t.patient.gender, cell: (item) => <span className="capitalize">{item.gender}</span> },
    { key: "blood", header: t.patient.bloodGroup, cell: (item) => <span className="font-mono text-xs">{item.bloodGroup || "-"}</span> },
    { key: "actions", header: t.common.actions, cell: (item) => (
      <Button variant="ghost" size="icon-xs" onClick={() => router.push(`/patients/${item.id}`)}>
        <IconEye size={14} />
      </Button>
    ), className: "text-right" },
  ]

  function handleSave() {
    setShowNewPatient(false)
    setForm(emptyForm)
  }

  return (
    <PageContainer>
      <PageHeader title={t.patient.title} description={t.patient.description}>
        <Button size="sm" onClick={() => setShowNewPatient(true)}>
          <IconPlus size={16} />
          {t.patient.newPatient}
        </Button>
      </PageHeader>

      <Card>
        <CardHeader className="pb-0">
          <SearchInput placeholder={t.patient.searchPlaceholder} value={search} onChange={setSearch} />
        </CardHeader>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={filtered} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={showNewPatient} onOpenChange={setShowNewPatient}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t.patient.newPatient}</DialogTitle>
            <DialogDescription>Enter patient demographics to register a new patient.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label>{t.patient.firstName}</Label>
              <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>{t.patient.lastName}</Label>
              <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>{t.patient.phone}</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>{t.patient.gender}</Label>
              <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>{t.patient.dateOfBirth}</Label>
              <Input type="date" value={form.dateOfBirth} onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>{t.patient.bloodGroup}</Label>
              <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                    <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-2">
              <Label>{t.patient.address}</Label>
              <Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewPatient(false)}>{t.common.cancel}</Button>
            <Button onClick={handleSave}>{t.common.save}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
