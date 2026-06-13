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
import { Switch } from "@/components/ui/switch"
import { IconPlus } from "@tabler/icons-react"

type MockUser = {
  id: string; fullName: string; username: string; role: string; department: string; isActive: boolean
}

const mockUsers: MockUser[] = [
  { id: "U001", fullName: "Admin User", username: "admin", role: "Administrator", department: "Administration", isActive: true },
  { id: "U002", fullName: "Ahmed Salem", username: "ahmed_r", role: "Receptionist", department: "Reception", isActive: true },
  { id: "U003", fullName: "Dr. Sara Ali", username: "dr_sara", role: "Doctor", department: "OPD", isActive: true },
  { id: "U004", fullName: "Dr. Khalid Omar", username: "dr_khalid", role: "Doctor", department: "OPD", isActive: true },
  { id: "U005", fullName: "Khalid Hassan", username: "khalid_lab", role: "Lab Technician", department: "Laboratory", isActive: true },
  { id: "U006", fullName: "Noura Saad", username: "noura_rx", role: "Pharmacist", department: "Pharmacy", isActive: true },
  { id: "U007", fullName: "Samir Ahmed", username: "samir_acc", role: "Accountant", department: "Billing", isActive: false },
]

const roles = ["Administrator", "Receptionist", "Doctor", "Lab Technician", "Pharmacist", "Accountant"]
const departments = ["Administration", "Reception", "OPD", "Laboratory", "Pharmacy", "Billing"]

export default function UsersPage() {
  const { t } = useLanguage()
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ fullName: "", username: "", role: "", department: "", isActive: true })

  const columns: Column<MockUser>[] = [
    { key: "name", header: "Full Name", cell: (item) => <div><p className="text-sm font-medium">{item.fullName}</p><p className="text-xs text-muted-foreground">@{item.username}</p></div> },
    { key: "role", header: "Role", cell: (item) => <Badge variant="secondary" className="h-5 text-xs">{item.role}</Badge> },
    { key: "dept", header: "Department", cell: (item) => <span className="text-sm text-muted-foreground">{item.department}</span> },
    { key: "active", header: "Active", cell: (item) => (
      <Badge variant={item.isActive ? "default" : "destructive"} className="h-5 text-xs">{item.isActive ? "Active" : "Disabled"}</Badge>
    )},
  ]

  return (
    <PageContainer>
      <PageHeader title={t.nav.users} description="Manage system users and their roles.">
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <IconPlus size={16} />
          Create User
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="pt-4">
          <DataTable columns={columns} data={mockUsers} keyExtractor={(item) => item.id} />
        </CardContent>
      </Card>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create User</DialogTitle>
            <DialogDescription>Add a new system user.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Username</Label>
                <Input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v })}>
                  <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={form.department} onValueChange={(v) => setForm({ ...form, department: v })}>
                  <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={form.isActive} onCheckedChange={(v) => setForm({ ...form, isActive: v })} />
              <Label>Active</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>{t.common.cancel}</Button>
            <Button onClick={() => setShowCreate(false)}>{t.common.save}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
