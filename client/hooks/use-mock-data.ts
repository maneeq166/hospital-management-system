import type { StatCard, QueueItem, RecentActivity, DepartmentSummary, Patient } from "@/types"

const now = new Date()

function timeAgo(minutes: number): string {
  const d = new Date(now.getTime() - minutes * 60000)
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
}

export const mockStats: StatCard[] = [
  {
    title: "Today's Patients",
    value: 42,
    delta: 12,
    icon: "users",
  },
  {
    title: "Today's Revenue",
    value: "SAR 12,450",
    delta: 8,
    icon: "revenue",
  },
  {
    title: "Pending Lab Orders",
    value: 18,
    delta: -5,
    icon: "lab",
  },
  {
    title: "Low Stock Items",
    value: 6,
    delta: 0,
    icon: "alert",
  },
]

export const mockQueue: QueueItem[] = [
  { id: "1", ticketNumber: 24, patientName: "Ali Hassan", patientId: "P001", priority: "normal", status: "waiting", checkInTime: timeAgo(5), chiefComplaint: "Fever & headache" },
  { id: "2", ticketNumber: 25, patientName: "Fatima Ahmed", patientId: "P002", priority: "normal", status: "waiting", checkInTime: timeAgo(10), chiefComplaint: "Cough" },
  { id: "3", ticketNumber: 26, patientName: "Mohammed Salim", patientId: "P003", priority: "emergency", status: "called", checkInTime: timeAgo(3), chiefComplaint: "Chest pain" },
  { id: "4", ticketNumber: 27, patientName: "Aisha Omar", patientId: "P004", priority: "normal", status: "waiting", checkInTime: timeAgo(15), chiefComplaint: "Skin rash" },
  { id: "5", ticketNumber: 28, patientName: "Khalid Nasser", patientId: "P005", priority: "normal", status: "in_consultation", checkInTime: timeAgo(20), chiefComplaint: "Joint pain" },
  { id: "6", ticketNumber: 29, patientName: "Noora Saad", patientId: "P006", priority: "emergency", status: "waiting", checkInTime: timeAgo(2), chiefComplaint: "Difficulty breathing" },
  { id: "7", ticketNumber: 30, patientName: "Saeed Rashid", patientId: "P007", priority: "normal", status: "waiting", checkInTime: timeAgo(25), chiefComplaint: "Eye infection" },
  { id: "8", ticketNumber: 31, patientName: "Mariam Khalifa", patientId: "P008", priority: "normal", status: "waiting", checkInTime: timeAgo(30), chiefComplaint: "Check-up" },
]

export const mockRecentActivity: RecentActivity[] = [
  { id: "1", action: "New patient registered", user: "Ahmed", role: "Receptionist", timestamp: timeAgo(2), patientName: "Ali Hassan" },
  { id: "2", action: "Consultation completed", user: "Dr. Sara", role: "Doctor", timestamp: timeAgo(5), patientName: "Fatima Ahmed" },
  { id: "3", action: "Lab results entered", user: "Khalid", role: "Lab Technician", timestamp: timeAgo(8), patientName: "Mohammed Salim" },
  { id: "4", action: "Prescription dispensed", user: "Noura", role: "Pharmacist", timestamp: timeAgo(10), patientName: "Aisha Omar" },
  { id: "5", action: "Invoice finalized", user: "Samir", role: "Accountant", timestamp: timeAgo(12), patientName: "Khalid Nasser" },
]

export const mockDepartments: DepartmentSummary[] = [
  { name: "Reception", active: 3, pending: 8, completed: 15 },
  { name: "OPD", active: 2, pending: 6, completed: 12 },
  { name: "Laboratory", active: 4, pending: 10, completed: 8 },
  { name: "Pharmacy", active: 2, pending: 5, completed: 11 },
  { name: "Billing", active: 1, pending: 4, completed: 9 },
]

export const mockPatients: Patient[] = [
  { id: "P001", mrn: "MRN-00001", firstName: "Ali", lastName: "Hassan", gender: "male", dateOfBirth: "1990-05-15", phone: "0555123456", address: "Al-Nashma Village", bloodGroup: "A+", createdAt: "2025-01-10" },
  { id: "P002", mrn: "MRN-00002", firstName: "Fatima", lastName: "Ahmed", gender: "female", dateOfBirth: "1985-08-22", phone: "0555234567", address: "Al-Nashma Village", bloodGroup: "O+", createdAt: "2025-01-12" },
  { id: "P003", mrn: "MRN-00003", firstName: "Mohammed", lastName: "Salim", gender: "male", dateOfBirth: "1978-03-10", phone: "0555345678", address: "Nearby Farm", bloodGroup: "B+", createdAt: "2025-02-01" },
  { id: "P004", mrn: "MRN-00004", firstName: "Aisha", lastName: "Omar", gender: "female", dateOfBirth: "1995-11-30", phone: "0555456789", address: "Al-Nashma Village", bloodGroup: "AB+", createdAt: "2025-02-15" },
  { id: "P005", mrn: "MRN-00005", firstName: "Khalid", lastName: "Nasser", gender: "male", dateOfBirth: "1982-07-18", phone: "0555567890", address: "East District", bloodGroup: "O-", createdAt: "2025-03-01" },
  { id: "P006", mrn: "MRN-00006", firstName: "Noora", lastName: "Saad", gender: "female", dateOfBirth: "2000-01-25", phone: "0555678901", address: "Al-Nashma Village", bloodGroup: "A-", createdAt: "2025-03-10" },
  { id: "P007", mrn: "MRN-00007", firstName: "Saeed", lastName: "Rashid", gender: "male", dateOfBirth: "1975-09-14", phone: "0555789012", address: "West Farm Area", bloodGroup: "B-", createdAt: "2025-03-15" },
  { id: "P008", mrn: "MRN-00008", firstName: "Mariam", lastName: "Khalifa", gender: "female", dateOfBirth: "1992-12-05", phone: "0555890123", address: "Al-Nashma Village", bloodGroup: "AB-", createdAt: "2025-03-20" },
]
