import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  AlertCircle,
  Loader2,
  MapPin,
  Phone,
  Stethoscope,
  Building2,
  CheckCircle2,
} from "lucide-react";

import {
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/constants/animations";

import { useUpdateClinic } from "../hooks/useUpdateClinic";
import type { Clinic } from "../types/clinic.type";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const clinicSchema = z.object({
  name: z.string().trim().min(2, "Clinic name is required").max(100),
  specialty: z.string().trim(),
  phone: z.string().trim(),
  address: z.string().trim(),
});

type ClinicFormValues = z.infer<typeof clinicSchema>;

export default function ClinicProfileForm({
  clinic,
}: {
  clinic: Clinic;
}) {
  const updateClinicMutation = useUpdateClinic();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      name: clinic.name,
      specialty: clinic.specialty ?? "",
      phone: clinic.phone ?? "",
      address: clinic.address ?? "",
    },
  });

  useEffect(() => {
    reset({
      name: clinic.name,
      specialty: clinic.specialty ?? "",
      phone: clinic.phone ?? "",
      address: clinic.address ?? "",
    });
  }, [clinic, reset]);

  const onSubmit = async (values: ClinicFormValues) => {
    try {
      await updateClinicMutation.mutateAsync({
        clinicId: clinic.id,
        values: {
          name: values.name,
          specialty: values.specialty || null,
          phone: values.phone || null,
          address: values.address || null,
          logo_url: clinic.logo_url,
        },
      });

      toast.success("Clinic information updated successfully");
    } catch {
      toast.error("Failed to update clinic information");
    }
  };

  const inputClassName =
    "h-11 rounded-xl border-black/10 bg-white/70 px-3.5 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15";

  const iconClassName = "h-4 w-4 text-primary dark:text-sky-400";

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-7"
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="flex items-start gap-3.5 border-b border-black/5 pb-5 dark:border-white/10"
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={headerItemVariants}
          whileHover={{ rotate: 5, scale: 1.05 }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          <Building2 size={20} strokeWidth={1.75} />
        </motion.div>

        <motion.div variants={headerItemVariants}>
          <h3 className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
            Clinic information
          </h3>
          <p className="mt-1 text-[13px] tracking-[-0.01em] text-muted-foreground">
            Update your clinic details and contact information.
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6"
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="space-y-2 sm:col-span-2"
          variants={staggerItemVariants}
        >
          <div className="flex items-center justify-between">
            <label
              htmlFor="clinic-name"
              className="text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
            >
              Clinic name
            </label>

            <span className="rounded-full border border-primary/15 bg-primary/10 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-tight text-primary dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300">
              Required
            </span>
          </div>

          <Input
            id="clinic-name"
            placeholder="Enter clinic name"
            aria-invalid={Boolean(errors.name)}
            className={`${inputClassName} ${
              errors.name
                ? "border-rose-500/40 focus-visible:border-rose-500 focus-visible:ring-rose-500/20 dark:border-rose-400/40"
                : ""
            }`}
            {...register("name")}
            disabled={updateClinicMutation.isPending}
          />

          <AnimatePresence mode="wait">
            {errors.name && (
              <motion.p
                key="name-error"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 text-[12.5px] font-medium text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name.message}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="space-y-2"
          variants={staggerItemVariants}
        >
          <label
            htmlFor="specialty"
            className="flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
          >
            <Stethoscope className={iconClassName} strokeWidth={1.8} />
            Specialty
          </label>

          <Input
            id="specialty"
            placeholder="e.g. General Medicine"
            className={inputClassName}
            {...register("specialty")}
            disabled={updateClinicMutation.isPending}
          />
        </motion.div>

        <motion.div
          className="space-y-2"
          variants={staggerItemVariants}
        >
          <label
            htmlFor="clinic-phone"
            className="flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
          >
            <Phone className={iconClassName} strokeWidth={1.8} />
            Phone number
          </label>

          <Input
            id="clinic-phone"
            placeholder="Enter phone number"
            className={inputClassName}
            {...register("phone")}
            disabled={updateClinicMutation.isPending}
          />
        </motion.div>

        <motion.div
          className="space-y-2 sm:col-span-2"
          variants={staggerItemVariants}
        >
          <label
            htmlFor="clinic-address"
            className="flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-foreground/90 dark:text-white/90"
          >
            <MapPin className={iconClassName} strokeWidth={1.8} />
            Address
          </label>

          <Textarea
            id="clinic-address"
            placeholder="Enter your clinic's full address"
            className="min-h-28 resize-y rounded-xl border-black/10 bg-white/70 px-3.5 py-3 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all placeholder:text-muted-foreground/60 hover:bg-white/85 focus-visible:border-primary/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.08] dark:focus-visible:border-sky-400/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-sky-400/15"
            {...register("address")}
            disabled={updateClinicMutation.isPending}
            rows={3}
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col-reverse gap-4 border-t border-black/5 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between"
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isDirty ? "dirty" : "saved"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 rounded-full border border-black/5 bg-white/60 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
          >
            {isDirty ? (
              <>
                <motion.span
                  className="h-2 w-2 rounded-full bg-amber-500"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <p className="text-[12px] font-medium tracking-[-0.01em] text-muted-foreground">
                  You have unsaved changes.
                </p>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                <p className="text-[12px] font-medium tracking-[-0.01em] text-muted-foreground">
                  All changes are saved.
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            type="submit"
            disabled={!isDirty || updateClinicMutation.isPending}
            className="h-10 min-w-36 gap-2 rounded-full bg-primary/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:opacity-50 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            <AnimatePresence mode="wait">
              {updateClinicMutation.isPending && (
                <motion.span
                  key="loader"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                </motion.span>
              )}
            </AnimatePresence>

            <span>
              {updateClinicMutation.isPending
                ? "Saving..."
                : "Save changes"}
            </span>
          </Button>
        </motion.div>
      </motion.div>
    </motion.form>
  );
}