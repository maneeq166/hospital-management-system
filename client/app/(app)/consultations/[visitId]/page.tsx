"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { PageContainer } from "@/components/page-container"
import { PageHeader } from "@/components/page-header"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { IconArrowLeft, IconAlertTriangle, IconPill, IconFlask } from "@tabler/icons-react"
import Link from "next/link"

const mockPatientData = {
  name: "Ali Hassan",
  mrn: "MRN-00001",
  age: 36,
  gender: "male",
  bloodGroup: "A+",
  allergies: ["Penicillin"],
  pastVisits: [
    { date: "2026-05-28", diagnosis: "Hypertension" },
    { date: "2026-05-15", diagnosis: "Diabetes Type 2" },
  ],
}

const labTests = ["CBC", "Blood Sugar", "Lipid Profile", "Urinalysis", "Liver Function", "Kidney Function"]

export default function ConsultationPage() {
  const { t } = useLanguage()
  const [chiefComplaint, setChiefComplaint] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [notes, setNotes] = useState("")
  const [treatmentPlan, setTreatmentPlan] = useState("")
  const [followUp, setFollowUp] = useState("")
  const [showPrescription, setShowPrescription] = useState(false)
  const [showLabRequest, setShowLabRequest] = useState(false)
  const [selectedTests, setSelectedTests] = useState<string[]>([])
  const [rxMedicine, setRxMedicine] = useState("")
  const [rxDose, setRxDose] = useState("")
  const [rxFrequency, setRxFrequency] = useState("")
  const [rxDuration, setRxDuration] = useState("")

  function toggleTest(test: string) {
    setSelectedTests((prev) =>
      prev.includes(test) ? prev.filter((t) => t !== test) : [...prev, test],
    )
  }

  return (
    <PageContainer>
      <PageHeader title={t.consultation.title}>
        <Button variant="outline" size="sm" asChild>
          <Link href="/queue">
            <IconArrowLeft size={16} />
            {t.common.back}
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-heading font-medium">Clinical Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>{t.consultation.chiefComplaint}</Label>
                <Textarea
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="e.g., Fever, cough, headache for 3 days"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.consultation.diagnosis}</Label>
                <Input
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="e.g., Viral Upper Respiratory Tract Infection"
                />
              </div>
              <div className="space-y-2">
                <Label>{t.consultation.clinicalNotes}</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Detailed clinical findings..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.consultation.treatmentPlan}</Label>
                <Textarea
                  value={treatmentPlan}
                  onChange={(e) => setTreatmentPlan(e.target.value)}
                  placeholder="Treatment plan and recommendations..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.consultation.followUp}</Label>
                <Textarea
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  placeholder="Follow-up instructions..."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setShowPrescription(true)}>
              <IconPill size={16} />
              {t.consultation.prescription}
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => setShowLabRequest(true)}>
              <IconFlask size={16} />
              {t.consultation.labRequest}
            </Button>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline">{t.consultation.saveDraft}</Button>
            <Button>{t.consultation.finalize}</Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-heading font-medium">Patient Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium">{mockPatientData.name}</p>
                <p className="text-xs text-muted-foreground">{mockPatientData.mrn}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-muted-foreground">Age:</span> {mockPatientData.age}</div>
                <div className="capitalize"><span className="text-muted-foreground">Gender:</span> {mockPatientData.gender}</div>
                <div><span className="text-muted-foreground">Blood:</span> {mockPatientData.bloodGroup}</div>
              </div>
              {mockPatientData.allergies.length > 0 && (
                <div className="rounded-lg bg-destructive/10 p-3">
                  <div className="flex items-center gap-1 text-xs font-medium text-destructive mb-1">
                    <IconAlertTriangle size={12} />
                    Allergies
                  </div>
                  {mockPatientData.allergies.map((a) => (
                    <Badge key={a} variant="destructive" className="h-5 text-xs">{a}</Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-heading font-medium">Past Visits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {mockPatientData.pastVisits.map((v, i) => (
                <div key={i} className="rounded-lg border p-2 text-xs">
                  <p className="font-medium">{v.diagnosis}</p>
                  <p className="text-muted-foreground">{v.date}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showPrescription} onOpenChange={setShowPrescription}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.consultation.prescription}</DialogTitle>
            <DialogDescription>Add a new prescription item.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>{t.pharmacy.medicine}</Label>
              <Input value={rxMedicine} onChange={(e) => setRxMedicine(e.target.value)} placeholder="Medicine name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.pharmacy.dose}</Label>
                <Input value={rxDose} onChange={(e) => setRxDose(e.target.value)} placeholder="e.g., 500mg" />
              </div>
              <div className="space-y-2">
                <Label>{t.pharmacy.frequency}</Label>
                <Input value={rxFrequency} onChange={(e) => setRxFrequency(e.target.value)} placeholder="e.g., 3 times daily" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.pharmacy.duration}</Label>
                <Input value={rxDuration} onChange={(e) => setRxDuration(e.target.value)} placeholder="e.g., 5 days" />
              </div>
              <div className="space-y-2">
                <Label>{t.pharmacy.quantity}</Label>
                <Input type="number" placeholder="e.g., 10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t.pharmacy.instructions}</Label>
              <Textarea placeholder="Usage instructions..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPrescription(false)}>{t.common.cancel}</Button>
            <Button onClick={() => setShowPrescription(false)}>Add to Prescription</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showLabRequest} onOpenChange={setShowLabRequest}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.consultation.labRequest}</DialogTitle>
            <DialogDescription>Select tests to order.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-4">
            {labTests.map((test) => (
              <div
                key={test}
                className={`flex items-center justify-between rounded-lg border p-3 cursor-pointer transition-colors ${selectedTests.includes(test) ? "border-primary bg-primary/5" : ""}`}
                onClick={() => toggleTest(test)}
              >
                <span className="text-sm font-medium">{test}</span>
                {selectedTests.includes(test) && <Badge variant="default" className="h-5 text-xs">Selected</Badge>}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLabRequest(false)}>{t.common.cancel}</Button>
            <Button
              onClick={() => setShowLabRequest(false)}
              disabled={selectedTests.length === 0}
            >
              Order {selectedTests.length > 0 ? `(${selectedTests.length})` : ""}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  )
}
