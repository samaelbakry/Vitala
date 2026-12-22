import { CalendarDays, Clock3, Phone, Search, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import type { DoctorAppointment } from "@/features/appointments/appointments.type";
import { useMemo, useState } from "react";
import {
  useDoctorAppointments,
  useDoctorProfileId,
} from "../hooks/useDoctorAppointments";
import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  cardEntranceVariants,
  fadeUpVariants,
  headerContainerVariants,
  headerItemVariants,
  scaleInVariants,
  staggerContainerVariants,
} from "@/constants/animations";

export default function DoctorAppointmentsList() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const { activeClinicId, activeMembership } = useActiveClinic();

  const isDoctor = activeMembership?.role === "doctor";

  const { data: doctorId } = useDoctorProfileId(
    isDoctor ? (activeMembership?.id ?? null) : null,
  );

  const { data: appointments = [] } = useDoctorAppointments(
    isDoctor ? activeClinicId : null,
    doctorId ?? null,
  );

  const filteredAppointments = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return appointments;

    return appointments.filter((appointment: DoctorAppointment) =>
      appointment.patient.full_name.toLowerCase().includes(value),
    );
  }, [appointments, search]);
  return (
    <>
      <motion.div variants={fadeUpVariants} initial="hidden" animate="visible">
        <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/4 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <CardHeader className="gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <motion.div
              variants={headerContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2.5"
            >
              <motion.div variants={headerItemVariants}>
                <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                  Your schedule
                </CardTitle>
              </motion.div>
              <motion.span
                variants={headerItemVariants}
                className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-600 dark:shadow-none"
              >
                {filteredAppointments.length}
              </motion.span>
            </motion.div>

            <div className="relative w-full sm:w-64 md:w-72">
              <Search
                size={16}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/75"
              />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your patients..."
                className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all placeholder:text-muted-foreground/60 focus-visible:border-brand-400/60 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-400/15 dark:border-white/10 dark:bg-white/6 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus-visible:border-brand-300/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-brand-300/15"
              />
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            {filteredAppointments.length === 0 ? (
              <motion.div
                variants={scaleInVariants}
                initial="hidden"
                animate="visible"
                className="flex min-h-64 flex-col items-center justify-center gap-3.5 px-4 py-10 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:shadow-none">
                  <CalendarDays
                    size={24}
                    strokeWidth={1.6}
                    className="text-muted-foreground/70"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                    {search
                      ? "No matching patients"
                      : "No appointments assigned to you"}
                  </p>
                  <p className="max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                    {search
                      ? "Try another patient name."
                      : "Your assigned appointments will appear here."}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {filteredAppointments.map(
                  (appointment: DoctorAppointment, index: number) => (
                    <motion.div
                      key={appointment.id}
                      custom={index}
                      variants={cardEntranceVariants}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-white/80 bg-white/65 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition-all duration-200 hover:bg-white/85 dark:border-white/10 dark:bg-white/4 dark:shadow-none dark:hover:bg-white/[0.07] sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-brand-800 shadow-[0_4px_12px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                          <Stethoscope className="size-5" strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-[14.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                              {appointment.patient.full_name}
                            </p>

                            <Badge
                              variant="outline"
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize tracking-[-0.01em] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:shadow-none ${
                                appointment.status === "completed"
                                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300"
                                  : appointment.status === "scheduled"
                                    ? "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300"
                                    : appointment.status === "cancelled" ||
                                        appointment.status === "no_show"
                                      ? "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-300"
                                      : "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/15 dark:text-amber-300"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  appointment.status === "completed"
                                    ? "bg-emerald-500 dark:bg-emerald-400"
                                    : appointment.status === "scheduled"
                                      ? "bg-sky-500 dark:bg-sky-400"
                                      : appointment.status === "cancelled" ||
                                          appointment.status === "no_show"
                                        ? "bg-rose-500 dark:bg-rose-400"
                                        : "bg-amber-500 dark:bg-amber-400"
                                }`}
                              />
                              {appointment.status.replace("_", " ")}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-medium tabular-nums text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays
                                className="size-3.5"
                                strokeWidth={1.8}
                              />
                              {formatDate(appointment.scheduled_at)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Clock3 className="size-3.5" strokeWidth={1.8} />
                              {new Date(
                                appointment.scheduled_at,
                              ).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {appointment.patient.phone && (
                              <span className="inline-flex items-center gap-1.5">
                                <Phone className="size-3.5" strokeWidth={1.8} />
                                {appointment.patient.phone}
                              </span>
                            )}
                          </div>

                          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                            {appointment.reason || "No reason provided"}
                          </p>
                        </div>
                      </div>

                      <Button
                        type="button"
                        className="h-9 w-full shrink-0 rounded-full bg-primary/90 px-4.5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_6px_18px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] dark:shadow-[0_6px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
                        onClick={() =>
                          navigate(`/doctor/appointments/${appointment.id}`)
                        }
                      >
                        Open patient visit
                      </Button>
                    </motion.div>
                  ),
                )}
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
