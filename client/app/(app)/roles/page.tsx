"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { IconShieldLock } from "@tabler/icons-react"

const roles = [
  { name: "Administrator", users: 1, description: "Full system control" },
  { name: "Receptionist", users: 2, description: "Patient registration, appointments, and queue management" },
  { name: "Doctor", users: 2, description: "Clinical documentation, diagnoses, prescriptions, lab requests" },
  { name: "Lab Technician", users: 1, description: "Laboratory order processing and result entry" },
  { name: "Pharmacist", users: 1, description: "Prescription fulfillment and inventory management" },
  { name: "Accountant", users: 1, description: "Invoices, payments, and financial reporting" },
]

export default function RolesPage() {
  const { t } = useLanguage()

  return (
    <PageContainer>
      <PageHeader title={t.nav.roles} description="Manage system roles and their permissions." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map((role) => (
          <Card key={role.name}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-heading font-medium">{role.name}</CardTitle>
              <Badge variant="secondary" className="h-5 text-xs">{role.users} user{role.users > 1 ? "s" : ""}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{role.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageContainer>
  )
}
