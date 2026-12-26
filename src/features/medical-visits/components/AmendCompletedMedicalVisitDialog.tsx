import { useState, type FormEvent } from "react";
import { Loader2, Pencil, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useAmendCompletedMedicalVisit } from "../hooks/useMedicalVisits";
import type {
  MedicalVisit,
  MedicalVisitFormValues,
} from "../medical-visits-types";

interface Props {
  visit: MedicalVisit;
  recordId: string;
}

type FormState = Record<keyof MedicalVisitFormValues, string>;

const fields: {
  name: keyof FormState;
  label: string;
  placeholder: string;
  rows: number;
}[] = [
  {
    name: "diagnosis",
    label: "Diagnosis",
    placeholder: "Enter diagnosis",
    rows: 2,
  },
  {
    name: "symptoms",
    label: "Symptoms",
    placeholder: "Describe symptoms",
    rows: 3,
  },
  {
    name: "examination_notes",
    label: "Examination notes",
    placeholder: "Enter examination findings",
    rows: 3,
  },
  {
    name: "treatment_plan",
    label: "Treatment plan",
    placeholder: "Enter treatment plan",
    rows: 3,
  },
  {
    name: "follow_up_notes",
    label: "Follow-up notes",
    placeholder: "Enter follow-up instructions",
    rows: 3,
  },
];

function getInitialValues(visit: MedicalVisit): FormState {
  return {
    diagnosis: visit.diagnosis ?? "",
    symptoms: visit.symptoms ?? "",
    examination_notes: visit.examination_notes ?? "",
    treatment_plan: visit.treatment_plan ?? "",
    follow_up_notes: visit.follow_up_notes ?? "",
  };
}

export default function AmendCompletedMedicalVisitDialog({
  visit,
  recordId,
}: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(() => getInitialValues(visit));
  const [reason, setReason] = useState("");

  const amendVisit = useAmendCompletedMedicalVisit(recordId);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      setForm(getInitialValues(visit));
      setReason("");
    }

    setOpen(nextOpen);
  }

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedReason = reason.trim();

    if (!trimmedReason) {
      toast.error("Please provide a reason for this amendment.");
      return;
    }

    const values: MedicalVisitFormValues = {
      diagnosis: form.diagnosis.trim() || null,
      symptoms: form.symptoms.trim() || null,
      examination_notes: form.examination_notes.trim() || null,
      treatment_plan: form.treatment_plan.trim() || null,
      follow_up_notes: form.follow_up_notes.trim() || null,
    };

    try {
      await amendVisit.mutateAsync({
        visitId: visit.id,
        values,
        reason: trimmedReason,
      });

      toast.success("Medical visit amended successfully.");
      setOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to amend medical visit.",
      );
    }
  }

  if (visit.status !== "completed") return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger>
        <Button
          type="button"
          variant="ghost"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/8 dark:text-white dark:shadow-[0_4px_16px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
        >
          <Pencil className="size-4" strokeWidth={1.85} />
          <span>Amend visit</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/70 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-2xl sm:p-7">
        <DialogHeader className="space-y-1.5 border-b border-black/5 pb-4 text-left dark:border-white/10">
          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Amend completed visit
          </DialogTitle>
          <DialogDescription className="text-[13px] leading-relaxed tracking-[-0.01em] text-muted-foreground">
            Update the clinical information. Your changes and the reason for
            this amendment will be recorded in the visit history.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div className="space-y-4">
            {fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <Label
                  htmlFor={`amend-${field.name}`}
                  className="block text-[12.5px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
                >
                  {field.label}
                </Label>

                <Textarea
                  id={`amend-${field.name}`}
                  value={form[field.name]}
                  onChange={(event) =>
                    updateField(field.name, event.target.value)
                  }
                  placeholder={field.placeholder}
                  rows={field.rows}
                  disabled={amendVisit.isPending}
                  className="min-h-24 w-full resize-y rounded-xl border-black/10 bg-white/65 px-3 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/80 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/8 dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15"
                />
              </div>
            ))}
          </div>

          <div className="space-y-1.5 rounded-2xl border border-amber-500/20 bg-amber-500/6 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/[0.07] dark:shadow-none">
            <Label
              htmlFor="amendment-reason"
              className="block text-[12.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white"
            >
              Reason for amendment <span className="text-rose-500">*</span>
            </Label>

            <Textarea
              id="amendment-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this completed visit needs to be amended..."
              rows={3}
              required
              disabled={amendVisit.isPending}
              className="min-h-24 w-full resize-y rounded-xl border-black/10 bg-white/75 px-3 py-2.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/90 focus-visible:border-amber-500/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-amber-500/15 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-neutral-950/60 dark:text-white dark:shadow-none dark:hover:bg-neutral-950/75 dark:focus-visible:border-amber-400/40 dark:focus-visible:ring-amber-400/15"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              disabled={amendVisit.isPending}
              onClick={() => setOpen(false)}
              className="h-10 w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={amendVisit.isPending || !reason.trim()}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {amendVisit.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" strokeWidth={1.85} />
              )}
              <span>Save amendment</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
