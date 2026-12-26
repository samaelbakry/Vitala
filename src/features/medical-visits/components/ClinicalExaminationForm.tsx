import { Loader2, Save, Stethoscope } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  useCompleteMedicalVisit,
  useMedicalVisitByAppointment,
  useUpdateMedicalVisit,
} from "@/features/medical-visits/hooks/useMedicalVisits";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { MedicalVisitFormValues } from "@/features/medical-visits/medical-visits-types";
import { useNavigate } from "react-router-dom";
import { useUpdateAppointment } from "@/features/appointments/hooks/useUpdateAppointment";

const emptyVisit: MedicalVisitFormValues = {
  diagnosis: "",
  symptoms: "",
  examination_notes: "",
  treatment_plan: "",
  follow_up_notes: "",
};

export default function ClinicalExaminationForm({
  appointmentId,
  isEditable,
}: {
  appointmentId: string | null;
  isEditable: boolean;
}) {
  const navigate = useNavigate();

  const [form, setForm] = useState<MedicalVisitFormValues>(emptyVisit);

  const { data: visit } = useMedicalVisitByAppointment(appointmentId ?? null);

  const recordId = visit?.medical_record_id ?? "";

  const updateVisit = useUpdateMedicalVisit();
  const completeVisit = useCompleteMedicalVisit(recordId);
  const updateAppointment = useUpdateAppointment();

  function updateField(field: keyof MedicalVisitFormValues, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }
  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!visit) return;

    try {
      await updateVisit.mutateAsync({
        visitId: visit.id,
        values: form,
      });

      toast.success("Medical examination saved.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save examination.",
      );
    }
  }
  async function handleCompleteVisit() {
    if (!visit) return;

    try {
      await updateVisit.mutateAsync({
        visitId: visit.id,
        values: form,
      });

      await completeVisit.mutateAsync(visit.id);

      try {
        await updateAppointment.mutateAsync({
          clinicId: visit.clinic_id,
          appointmentId: visit.appointment_id,
          values: {
            status: "completed",
          },
        });
      } catch {
        toast.error(
          "Visit completed, but appointment status could not be updated.",
        );
        return;
      }

      toast.success("Medical visit completed.");

      navigate("/doctor/appointments");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to complete visit.",
      );
    }
  }

  const isBusy = updateVisit.isPending || completeVisit.isPending || updateAppointment.isPending;

  return (
    <>
      <form onSubmit={handleSave}>
        <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <CardHeader className="border-b border-black/5 p-5 dark:border-white/10 sm:px-7">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
                <Stethoscope className="size-5" strokeWidth={1.75} />
              </div>
              <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Clinical examination
              </CardTitle>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 p-5 sm:p-7">
            {(
              [
                ["diagnosis", "Diagnosis", "Enter the patient's diagnosis"],
                ["symptoms", "Symptoms", "Describe reported symptoms"],
                [
                  "examination_notes",
                  "Examination notes",
                  "Clinical examination findings",
                ],
                ["treatment_plan", "Treatment plan", "Recommended treatment"],
                [
                  "follow_up_notes",
                  "Follow-up notes",
                  "Follow-up instructions",
                ],
              ] as const
            ).map(([field, label, placeholder]) => (
              <div key={field} className="space-y-1.5">
                <Label
                  htmlFor={field}
                  className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                >
                  {label}
                </Label>

                <Textarea
                  id={field}
                  value={form[field] ?? ""}
                  onChange={(event) => updateField(field, event.target.value)}
                  placeholder={placeholder}
                  rows={field === "diagnosis" ? 2 : 3}
                  disabled={!isEditable || isBusy}
                  className="w-full resize-y rounded-xl border-black/10 bg-white/65 px-3.5 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/10 dark:focus-visible:ring-sky-400/15"
                />
              </div>
            ))}

            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-black/5 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end">
              <Button
                type="submit"
                variant="ghost"
                disabled={!isEditable || isBusy}
                className="h-10 w-full rounded-full border border-black/10 bg-white/75 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white disabled:opacity-50 dark:border-white/15 dark:bg-white/8 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15 sm:w-auto"
              >
                {updateVisit.isPending ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <Save className="mr-2 size-4" strokeWidth={1.85} />
                )}
                Save examination
              </Button>

              <Button
                type="button"
                onClick={handleCompleteVisit}
                disabled={!isEditable || isBusy}
                className="h-10 w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
              >
                {completeVisit.isPending ? "Completing..." : "Complete visit"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </>
  );
}
