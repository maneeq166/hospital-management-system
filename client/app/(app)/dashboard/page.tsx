"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"
import { DataTable, type Column } from "@/components/data-table"
import type { QueueItem } from "@/types"
import {
  mockStats,
  mockQueue,
  mockRecentActivity,
  mockDepartments,
} from "@/hooks/use-mock-data"
import {
  IconUsers,
  IconReportMoney,
  IconFlask,
  IconAlertTriangle,
  IconActivity,
  IconPlus,
  IconListNumbers,
  IconArrowUpRight,
  IconArrowDownRight,
  IconStethoscope,
} from "@tabler/icons-react"

const iconMap: Record<string, React.ReactNode> = {
  users: <IconUsers size={20} className="text-primary" />,
  revenue: <IconReportMoney size={20} className="text-primary" />,
  lab: <IconFlask size={20} className="text-primary" />,
  alert: <IconAlertTriangle size={20} className="text-destructive" />,
}

export default function DashboardPage() {
  const { t } = useLanguage()

  const queueColumns: Column<QueueItem>[] = [
    { key: "ticket", header: t.queue.ticketNumber, cell: (item) => <span className="font-medium">#{item.ticketNumber}</span> },
    { key: "name", header: t.queue.patientName, cell: (item) => item.patientName },
    { key: "priority", header: t.queue.priority, cell: (item) => (
      <Badge variant={item.priority === "emergency" ? "destructive" : "secondary"} className="h-5 text-xs">
        {item.priority}
      </Badge>
    )},
    { key: "status", header: t.common.status, cell: (item) => <StatusBadge status={item.status} /> },
    { key: "time", header: t.queue.checkInTime, cell: (item) => (
      <span className="text-sm text-muted-foreground">{item.checkInTime}</span>
    )},
  ]

  return (
    <PageContainer>
      <PageHeader title={t.dashboard.title} description={t.dashboard.description}>
        <Button size="sm">
          <IconPlus size={16} />
          {t.dashboard.newPatient}
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              {iconMap[stat.icon]}
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-heading font-medium">{stat.value}</div>
              {stat.delta !== undefined && (
                <div className="flex items-center gap-1 mt-1">
                  {stat.delta > 0 ? (
                    <IconArrowUpRight size={14} className="text-green-600" />
                  ) : stat.delta < 0 ? (
                    <IconArrowDownRight size={14} className="text-destructive" />
                  ) : null}
                  <span className={`text-xs ${stat.delta > 0 ? "text-green-600" : stat.delta < 0 ? "text-destructive" : "text-muted-foreground"}`}>
                    {Math.abs(stat.delta)}% {t.dashboard.vsYesterday}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              <IconListNumbers size={18} className="text-primary" />
              {t.dashboard.currentQueue}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={queueColumns}
              data={mockQueue.slice(0, 5)}
              keyExtractor={(item) => item.id}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
              <IconActivity size={18} className="text-primary" />
              {t.dashboard.recentActivity}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start justify-between gap-2 border-b border-border/50 pb-2 last:border-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm truncate">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {activity.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-heading font-medium flex items-center gap-2">
            <IconStethoscope size={18} className="text-primary" />
            {t.dashboard.departmentOverview}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {mockDepartments.map((dept) => (
              <div key={dept.name} className="rounded-lg border p-4">
                <h4 className="text-sm font-medium mb-3">{dept.name}</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Active</span>
                    <span className="font-medium">{dept.active}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Pending</span>
                    <span className="font-medium">{dept.pending}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Completed</span>
                    <span className="font-medium text-green-600">{dept.completed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  )
}
