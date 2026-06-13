"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconBell, IconFlask, IconPill, IconAlertTriangle, IconReportMoney } from "@tabler/icons-react"

type Notification = {
  id: string; title: string; message: string; type: string; isRead: boolean; createdAt: string
}

const mockNotifications: Notification[] = [
  { id: "N001", title: "New Lab Order", message: "Dr. Sara ordered CBC for Ali Hassan", type: "lab", isRead: false, createdAt: "5 min ago" },
  { id: "N002", title: "New Prescription", message: "Dr. Khalid prescribed Amoxicillin for Fatima Ahmed", type: "pharmacy", isRead: false, createdAt: "10 min ago" },
  { id: "N003", title: "Low Stock Alert", message: "Omeprazole 20mg is below threshold (5 remaining)", type: "alert", isRead: false, createdAt: "15 min ago" },
  { id: "N004", title: "Payment Received", message: "SAR 450 received for invoice INV-001", type: "billing", isRead: true, createdAt: "1 hour ago" },
  { id: "N005", title: "Lab Result Ready", message: "Blood Sugar result for Mohammed Salim is ready", type: "lab", isRead: true, createdAt: "2 hours ago" },
  { id: "N006", title: "Out of Stock", message: "Ciprofloxacin 500mg is out of stock", type: "alert", isRead: true, createdAt: "3 hours ago" },
]

const typeIcons: Record<string, React.ReactNode> = {
  lab: <IconFlask size={16} className="text-blue-500" />,
  pharmacy: <IconPill size={16} className="text-green-500" />,
  alert: <IconAlertTriangle size={16} className="text-destructive" />,
  billing: <IconReportMoney size={16} className="text-primary" />,
}

export default function NotificationsPage() {
  const { t } = useLanguage()
  const [tab, setTab] = useState("all")

  const filtered = tab === "all" ? mockNotifications : tab === "unread" ? mockNotifications.filter((n) => !n.isRead) : mockNotifications

  return (
    <PageContainer>
      <PageHeader title={t.nav.notifications} description="View and manage system notifications." />

      <Card>
        <CardContent className="pt-4">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All ({mockNotifications.length})</TabsTrigger>
              <TabsTrigger value="unread">Unread ({mockNotifications.filter((n) => !n.isRead).length})</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="space-y-2">
            {filtered.map((n) => (
              <div key={n.id} className={`flex items-start gap-3 rounded-lg border p-3 ${!n.isRead ? "bg-primary/5 border-primary/20" : ""}`}>
                <div className="mt-0.5">{typeIcons[n.type] || <IconBell size={16} />}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm ${!n.isRead ? "font-medium" : ""}`}>{n.title}</p>
                    {!n.isRead && <Badge className="h-4 text-[10px] px-1">New</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
