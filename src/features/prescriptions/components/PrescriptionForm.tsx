import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { MedicalVisit } from "@/features/medical-visits/medical-visits-types";
import { Loader2, Pill, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  useCreatePrescription,
  useDeletePrescription,
  usePrescriptions,
} from "../hooks/usePrescriptions";
import type { PrescriptionFormValues } from "../prescriptions-types";

const emptyPrescription: PrescriptionFormValues = {
  medication_name: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
};

export default function PrescriptionForm({
  visit,
  isEditable,
}: {
  visit: MedicalVisit;
  isEditable: boolean;
}) {
  const [prescription, setPrescription] =
    useState<PrescriptionFormValues>(emptyPrescription);

  const { data: prescriptions = [], isPending: prescriptionsPending } =
    usePrescriptions(visit?.id ?? null);

  const createPrescription = useCreatePrescription(visit?.id ?? "");

  const deletePrescription = useDeletePrescription(visit?.id ?? "");

  async function handleAddPrescription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!visit) return;

    if (!prescription.medication_name.trim()) {
      toast.error("Medication name is required.");
      return;
    }

    try {
      await createPrescription.mutateAsync(prescription);

      setPrescription(emptyPrescription);

      toast.success("Prescription added.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to add prescription.",
      );
    }
  }
  return (
    <>
      <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <CardHeader className="border-b border-black/5 p-5 dark:border-white/10 sm:px-7">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-none">
              <Pill className="size-5" strokeWidth={1.75} />
            </div>
            <div className="flex items-center gap-2.5">
              <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Prescriptions
              </CardTitle>
              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500 dark:shadow-none">
                {prescriptions.length}
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 p-5 sm:p-7">
          {isEditable && (
            <form
              onSubmit={handleAddPrescription}
              className="space-y-4 rounded-2xl border border-white/80 bg-white/60 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-white/10 dark:bg-white/3 dark:shadow-none sm:p-5"
            >
              <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                Add medication
              </h3>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {(
                  [
                    ["medication_name", "Medication name"],
                    ["dosage", "Dosage"],
                    ["frequency", "Frequency"],
                    ["duration", "Duration"],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field} className="space-y-1.5">
                    <Label
                      htmlFor={`prescription-${field}`}
                      className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                    >
                      {label}
                    </Label>

                    <Input
                      id={`prescription-${field}`}
                      value={prescription[field] ?? ""}
                      onChange={(event) =>
                        setPrescription((current) => ({
                          ...current,
                          [field]: event.target.value,
                        }))
                      }
                      required={field === "medication_name"}
                      placeholder={label}
                      className="h-10 w-full rounded-xl border-black/10 bg-white/70 px-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/1 dark:focus-visible:ring-sky-400/15"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="prescription-instructions"
                  className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                >
                  Instructions
                </Label>

                <Textarea
                  id="prescription-instructions"
                  value={prescription.instructions}
                  onChange={(event) =>
                    setPrescription((current) => ({
                      ...current,
                      instructions: event.target.value,
                    }))
                  }
                  placeholder="Additional medication instructions"
                  rows={2}
                  className="w-full resize-y rounded-xl border-black/10 bg-white/70 px-3.5 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/1 dark:focus-visible:ring-sky-400/15"
                />
              </div>

              <div className="flex justify-end pt-1">
                <Button
                  type="submit"
                  disabled={createPrescription.isPending}
                  className="h-10 w-full rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
                >
                  {createPrescription.isPending ? (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2 size-4" strokeWidth={2} />
                  )}
                  Add prescription
                </Button>
              </div>
            </form>
          )}

          {prescriptionsPending ? (
            <div className="flex justify-center py-8">
              <Loader2 className="size-5 animate-spin text-brand-700 dark:text-brand-300" />
            </div>
          ) : prescriptions.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
                <Pill
                  className="size-5 text-muted-foreground/70"
                  strokeWidth={1.7}
                />
              </div>
              <p className="text-[13.5px] text-muted-foreground">
                No prescriptions added yet.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {prescriptions.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3.5 rounded-2xl border border-white/80 bg-white/65 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/85 dark:border-white/10 dark:bg-white/4 dark:shadow-none dark:hover:bg-white/[0.07]"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/5 bg-white/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-white/8 dark:text-brand-300 dark:shadow-none">
                      <Pill className="size-4" strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                        {item.medication_name}
                      </p>

                      <p className="mt-1 text-[12px] font-medium text-muted-foreground">
                        {[item.dosage, item.frequency, item.duration]
                          .filter(Boolean)
                          .join(" · ") || "No dosage details"}
                      </p>

                      {item.instructions && (
                        <p className="mt-2 whitespace-pre-wrap text-[13px] leading-relaxed text-muted-foreground">
                          {item.instructions}
                        </p>
                      )}
                    </div>
                  </div>

                  {isEditable && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={deletePrescription.isPending}
                      onClick={() =>
                        deletePrescription.mutate(item.id, {
                          onSuccess: () =>
                            toast.success("Prescription deleted."),
                          onError: (error) => toast.error(error.message),
                        })
                      }
                      className="h-9 w-9 shrink-0 rounded-full border border-rose-500/15 bg-rose-500/10 text-rose-600 transition-all hover:scale-105 hover:bg-rose-500/20 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                    >
                      <Trash2 className="size-4" strokeWidth={1.8} />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
