export type LanguageCode = "en" | "ar"

export interface User {
  id: string
  fullName: string
  username: string
  role: UserRole
  department?: string
  avatar?: string
}

export type UserRole =
  | "administrator"
  | "receptionist"
  | "doctor"
  | "lab_technician"
  | "pharmacist"
  | "accountant"

export interface Patient {
  id: string
  mrn: string
  firstName: string
  lastName: string
  gender: "male" | "female"
  dateOfBirth: string
  phone: string
  address: string
  bloodGroup?: string
  createdAt: string
}

export interface Visit {
  id: string
  patientId: string
  visitNumber: string
  priority: "normal" | "emergency"
  status: VisitStatus
  chiefComplaint: string
  checkedInAt: string
}

export type VisitStatus =
  | "waiting"
  | "called"
  | "in_consultation"
  | "lab_pending"
  | "pharmacy_pending"
  | "billed"
  | "closed"

export interface QueueItem {
  id: string
  ticketNumber: number
  patientName: string
  patientId: string
  priority: "normal" | "emergency"
  status: VisitStatus
  checkInTime: string
  chiefComplaint: string
}

export interface StatCard {
  title: string
  value: string | number
  delta?: number
  icon: string
}

export interface RecentActivity {
  id: string
  action: string
  user: string
  role: string
  timestamp: string
  patientName?: string
}

export interface DepartmentSummary {
  name: string
  active: number
  pending: number
  completed: number
}

export type StatusVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
