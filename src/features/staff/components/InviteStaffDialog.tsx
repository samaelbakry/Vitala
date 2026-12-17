import { useForm, Controller } from "react-hook-form";
import { Loader2, MailPlus } from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { StaffInvitationRole } from "../staff.type";
import { inviteStaff } from "../services/invitations.services";

interface InviteStaffDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clinicId: string;
}

interface InviteStaffFormValues {
  fullName: string;
  email: string;
  role: StaffInvitationRole;
}

const defaultValues: InviteStaffFormValues = {
  fullName: "",
  email: "",
  role: "doctor",
};

export default function InviteStaffDialog({
  open,
  onOpenChange,
  clinicId,
}: InviteStaffDialogProps) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<InviteStaffFormValues>({
    defaultValues,
  });

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && !isSubmitting) {
      reset(defaultValues);
    }

    onOpenChange(nextOpen);
  }

  async function onSubmit(values: InviteStaffFormValues) {
    try {
      await inviteStaff({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        role: values.role,
        clinicId,
      });

      toast.success("Invitation sent successfully", {
        description: `Invitation sent to ${values.email.trim()}`,
      });

      reset(defaultValues);
      onOpenChange(false);

      await queryClient.invalidateQueries({
        queryKey: ["clinic-invitations", clinicId],
      });
    } catch (error) {
      toast.error("Failed to send invitation", {
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-5 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-115 sm:p-7">
        <DialogHeader className="space-y-1.5 text-left">
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <MailPlus className="h-5 w-5" strokeWidth={1.8} />
          </div>

          <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Invite staff member
          </DialogTitle>

          <DialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
            Send an invitation to a new doctor or receptionist to join your
            clinic.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-2 space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="staff-name"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Full name
            </Label>

            <Input
              id="staff-name"
              placeholder="Enter full name"
              disabled={isSubmitting}
              {...register("fullName", {
                required: "Full name is required.",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters.",
                },
              })}
              className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />

            {errors.fullName && (
              <p className="text-xs text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="staff-email"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Email address
            </Label>

            <Input
              id="staff-email"
              type="email"
              placeholder="name@example.com"
              disabled={isSubmitting}
              {...register("email", {
                required: "Email address is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address.",
                },
              })}
              className="h-10 rounded-xl border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            />

            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="staff-role"
              className="text-[12.5px] font-medium tracking-[-0.01em] text-foreground/85 dark:text-white/85"
            >
              Role
            </Label>

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="staff-role"
                    className="h-14 rounded-lg border-black/10 bg-white/60 text-[13.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all focus:ring-2 focus:ring-primary/30 dark:border-white/10 dark:bg-white/6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>

                  <SelectContent className="rounded-lg border border-white/60 bg-white/85 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-900/85 dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
                    <SelectItem
                      value="doctor"
                      className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                    >
                      Doctor
                    </SelectItem>

                    <SelectItem
                      value="receptionist"
                      className="rounded-xl text-[13.5px] focus:bg-black/5 dark:focus:bg-white/10"
                    >
                      Receptionist
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <DialogFooter className="mt-6 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={isSubmitting}
              className="w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send invitation"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
