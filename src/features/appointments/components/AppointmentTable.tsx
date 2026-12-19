
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { formatDate } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo } from "react";
import {
  statusLabels,
  statusStyles,
  type Appointment,
} from "../appointments.type";
import { useDeleteAppointment } from "../hooks/useDeleteAppointment";
import EditAppointmentDialog from "./EditAppointmentDialog";
import {
  statsContainerVariants,
  statCardVariants,
} from "@/constants/animations";

export default function AppointmentTable({
  filteredAppointments,
  activeClinicId,
}: {
  filteredAppointments: Appointment[];
  activeClinicId: string | null;
}) {
  const deleteAppointment = useDeleteAppointment();

  const { data: patients = [] } = usePatients(activeClinicId as string, "");
  const { data: doctors = [] } = useClinicDoctors(activeClinicId as string);

  const patientNames = useMemo(
    () => new Map(patients.map((patient) => [patient.id, patient.full_name])),
    [patients],
  );

  const doctorNames = useMemo(
    () => new Map(doctors.map((doctor) => [doctor.id, doctor.full_name])),
    [doctors],
  );

  return (
    <div className="overflow-x-auto">
      {deleteAppointment.isError && (
        <motion.div
          initial={{ opacity: 0, y: -12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-5 mt-5 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-600 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 sm:mx-6"
          role="alert"
        >
          {deleteAppointment.error.message}
        </motion.div>
      )}

      <table className="w-full min-w-250 text-left">
        <thead>
          <tr className="border-b border-black/5 bg-black/2 dark:border-white/10 dark:bg-white/3">
            {[
              "Patient",
              "Doctor",
              "Date & time",
              "Duration",
              "Status",
              "Reason",
              "Actions",
            ].map((heading) => (
              <th
                key={heading}
                className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <motion.tbody
          variants={statsContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredAppointments.map((appointment, index) => {
            const patientName =
              patientNames.get(appointment.patient_id) || "Patient";

            return (
              <motion.tr
                key={appointment.id}
                custom={index}
                variants={statCardVariants}
                className="group border-b border-black/4 transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-brand-100/90 text-[13px] font-semibold text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                      {patientName.charAt(0).toUpperCase()}
                    </div>

                    <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                      {patientName}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4 text-[13.5px] text-muted-foreground">
                  {doctorNames.get(appointment.doctor_id) || "Doctor"}
                </td>

                <td className="px-6 py-4 text-[13px] font-medium tabular-nums text-muted-foreground">
                  {formatDate(appointment.scheduled_at)}
                </td>

                <td className="px-6 py-4 text-[13px] tabular-nums text-muted-foreground">
                  {appointment.duration_minutes} min
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${statusStyles[appointment.status]}`}
                  >
                    {statusLabels[appointment.status]}
                  </span>
                </td>

                <td className="px-6 py-4 text-[13.5px] text-muted-foreground">
                  {appointment.reason || "—"}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <EditAppointmentDialog
                      appointment={appointment}
                      clinicId={activeClinicId as string}
                    />

                    <AlertDialog>
                      <AlertDialogTrigger>
                        <button
                          type="button"
                          aria-label="Delete appointment"
                          disabled={deleteAppointment.isPending}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/70 text-muted-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-rose-400/30 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                        >
                          <Trash2 size={14} strokeWidth={1.8} />
                        </button>
                      </AlertDialogTrigger>

                      <AlertDialogContent className="rounded-3xl border border-white/60 bg-white/80 p-6 text-foreground shadow-[0_24px_60px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/15 dark:bg-neutral-950/80 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] sm:max-w-md">
                        <AlertDialogHeader className="space-y-1.5 text-left">
                          <AlertDialogTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                            Delete appointment?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
                            This action cannot be undone. This appointment will
                            be permanently deleted.
                          </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter className="mt-5 flex-col-reverse gap-2 border-t border-black/5 pt-4 dark:border-white/10 sm:flex-row sm:justify-end sm:gap-2.5">
                          <AlertDialogCancel
                            disabled={deleteAppointment.isPending}
                            className="mt-0 w-full rounded-full border border-black/10 bg-white/60 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md transition-all hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/15 sm:w-auto"
                          >
                            Cancel
                          </AlertDialogCancel>

                          <AlertDialogAction
                            disabled={deleteAppointment.isPending}
                            onClick={(event) => {
                              event.preventDefault();

                              if (
                                !activeClinicId ||
                                deleteAppointment.isPending
                              )
                                return;

                              deleteAppointment.mutate({
                                clinicId: activeClinicId,
                                appointmentId: appointment.id,
                              });
                            }}
                            className="w-full rounded-full bg-rose-600/90 px-5 text-[13.5px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(225,29,72,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:bg-rose-600 active:scale-[0.98] disabled:opacity-50 dark:bg-rose-500/90 dark:hover:bg-rose-500 sm:w-auto"
                          >
                            {deleteAppointment.isPending
                              ? "Deleting..."
                              : "Delete appointment"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </motion.tbody>
      </table>
    </div>
  );
}
