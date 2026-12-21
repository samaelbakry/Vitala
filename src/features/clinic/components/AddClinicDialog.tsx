import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building2, Loader2, Plus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "@/app/store";
import { setActiveClinic } from "../clinicSlice";
import {
  createClinic,
  getMyMemberships,
} from "../services/clinic.services";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const clinicSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Clinic name must be at least 2 characters")
    .max(100, "Clinic name cannot exceed 100 characters"),
});

type ClinicFormValues = z.infer<typeof clinicSchema>;

interface AddClinicDialogProps {
  collapsed?: boolean;
}

export default function AddClinicDialog({
  collapsed = false,
}: AddClinicDialogProps) {
  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const userId = useAppSelector((state) => state.auth.user?.id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      name: "",
    },
  });

  const createClinicMutation = useMutation({ mutationFn: createClinic,
  });

  const onSubmit = async (values: ClinicFormValues) => {
    if (!userId) {
      toast.error("Unable to identify the current user.");
      return;
    }

    try {
      const clinicId = await createClinicMutation.mutateAsync(values.name);

      const memberships = await queryClient.fetchQuery({
        queryKey: ["memberships", userId],
        queryFn: () => getMyMemberships(userId),
        staleTime: 0,
      });

      const newMembership = memberships.find(
        (membership) => membership.clinic_id === clinicId,
      );

      if (!newMembership) {
        throw new Error(
          "Clinic was created, but its membership could not be loaded.",
        );
      }

      dispatch(setActiveClinic(clinicId));

      toast.success("Your new clinic has been created successfully.");

      reset();
      setOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to create clinic.",
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (createClinicMutation.isPending) return;
        setOpen(nextOpen);

        if (!nextOpen) {
          reset();
        }
      }}
    >
      <DialogTrigger >
        {collapsed ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            title="Add clinic"
            className="h-10 w-10 rounded-xl border border-dashed border-black/10 bg-white/50 text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-sky-400/30 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
          >
            <Plus size={18} strokeWidth={1.9} />
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            className="mt-2 h-10 w-full justify-start gap-2.5 rounded-xl border border-dashed border-black/10 bg-white/45 px-3 text-[12.5px] font-medium tracking-[-0.01em] text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-sky-400/30 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
          >
            <Plus size={16} strokeWidth={1.9} />
            Add another clinic
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-0 text-foreground shadow-[0_24px_64px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-neutral-950/90 dark:text-white dark:shadow-[0_24px_64px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] sm:max-w-md"
      >
        <div className="p-6 sm:p-7">
          <DialogHeader className="space-y-3 text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300">
              <Building2 size={21} strokeWidth={1.8} />
            </div>

            <div>
              <DialogTitle className="text-lg font-semibold tracking-tight">
                Add a new clinic
              </DialogTitle>

              <DialogDescription className="mt-1.5 text-[13px] leading-5 tracking-[-0.01em] text-muted-foreground">
                Create another workspace and manage it separately from your
                existing clinics.
              </DialogDescription>
            </div>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="new-clinic-name"
                className="text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
              >
                Clinic name
              </label>

              <Input
                id="new-clinic-name"
                placeholder="e.g. Vitala Dental Center"
                autoFocus
                disabled={createClinicMutation.isPending}
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
                className="h-11 rounded-xl mt-3 border-black/10 bg-white/70 px-3.5 text-[13.5px] tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:border-primary/40 focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:focus-visible:border-sky-400/40 dark:focus-visible:ring-sky-400/15"
              />

              {errors.name && (
                <p className="text-[12px] font-medium text-rose-600 dark:text-rose-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white/60 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300">
                <ShieldCheck size={17} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-[12.5px] font-semibold tracking-[-0.01em]">
                  You will be the clinic administrator
                </p>

                <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
                  You can manage this clinic's settings, staff, and access
                  permissions independently.
                </p>
              </div>
            </div>

            <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={createClinicMutation.isPending}
                onClick={() => setOpen(false)}
                className="h-10 rounded-full px-5 text-[13px] text-muted-foreground hover:bg-black/5 dark:hover:bg-white/10"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={createClinicMutation.isPending}
                className="h-10 min-w-36 gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:bg-primary disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              >
                {createClinicMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus size={15} />
                    Create clinic
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}