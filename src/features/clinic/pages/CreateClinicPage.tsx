import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building2, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import {
  createClinic,
  getMyMemberships,
} from "@/features/clinic/services/clinic.services";
import { setActiveClinic } from "@/features/clinic/clinicSlice";
import { useAppDispatch, useAppSelector } from "@/app/store";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const clinicSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Clinic name must be at least 2 characters")
    .max(100, "Clinic name cannot exceed 100 characters"),
});

type ClinicFormValues = z.infer<typeof clinicSchema>;

export default function CreateClinicPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const userId = useAppSelector((state) => state.auth.user?.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      name: "",
    },
  });

  const createClinicMutation = useMutation({
    mutationFn: createClinic,

    onSuccess: async (clinicId) => {
      dispatch(setActiveClinic(clinicId));

      if (!userId) {
        toast.error("Unable to identify the current user.");
        return;
      }

      try {
        await queryClient.fetchQuery({
          queryKey: ["memberships", userId],
          queryFn: () => getMyMemberships(userId!),
        });

        toast.success("Your clinic has been created successfully");

        navigate("/dashboard", { replace: true });
      } catch (error) {
        console.error("Failed to refresh memberships:", error);

        toast.error("Clinic created, but failed to load your membership.");
      }
    },
  });

  const onSubmit = async (values: ClinicFormValues) => {
    createClinicMutation.mutate(values.name);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground antialiased selection:bg-primary/20 selection:text-primary sm:px-6">
      <div className="pointer-events-none fixed -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15" />
      <div className="pointer-events-none fixed left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/10" />

      <div className="relative z-10 w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/80 bg-white/75 text-primary shadow-[0_12px_32px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-white/10 dark:text-sky-300 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
            <Building2 size={28} strokeWidth={1.7} />
          </div>

          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3.5 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400" />
            Welcome to Vitala
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.035em] text-foreground dark:text-white sm:text-[34px]">
            Create your clinic
          </h1>

          <p className="mx-auto mt-2.5 max-w-md text-[13.5px] leading-6 tracking-[-0.01em] text-muted-foreground">
            Set up your clinic workspace and start managing your team and
            patients.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-white/10 dark:bg-neutral-950/70 dark:shadow-[0_24px_64px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-8"
        >
          <div className="mb-5">
            <label
              htmlFor="clinic-name"
              className="mb-2 block text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
            >
              Clinic name
            </label>

            <Input
              id="clinic-name"
              placeholder="e.g. Vitala Medical Center"
              disabled={createClinicMutation.isPending}
              {...register("name")}
              className="h-11 rounded-xl border-black/10 bg-white/70 px-3.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15"
            />

            {errors.name && (
              <p className="mt-2 text-[12.5px] font-medium text-rose-600 dark:text-rose-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="mb-6 flex items-start gap-3.5 rounded-2xl border border-black/5 bg-white/60 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300">
              <ShieldCheck size={18} strokeWidth={1.8} />
            </div>

            <div>
              <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                You&apos;ll become the clinic administrator
              </p>

              <p className="mt-1 text-[12.5px] leading-5 tracking-[-0.01em] text-muted-foreground">
                You will be able to manage clinic settings, invite staff members,
                and control their access.
              </p>
            </div>
          </div>

          <Button
            type="submit"
            disabled={createClinicMutation.isPending}
            className="h-11 w-full rounded-full bg-primary/90 px-6 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_10px_24px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.01] hover:bg-primary active:scale-[0.99] disabled:opacity-50 dark:shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            {createClinicMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating clinic...
              </>
            ) : (
              <>
                Create clinic
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.85} />
              </>
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-[12.5px] tracking-[-0.01em] text-muted-foreground">
          You can update your clinic information later.
        </p>
      </div>
    </main>
  );
}