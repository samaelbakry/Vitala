import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  FileHeart,
  Loader2,
  Phone,
  Search,
  Stethoscope,
  Users
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useClinicDoctors } from "@/features/patients/hooks/useClinicDoctors";
import { formatDate } from "@/lib/utils";
import { useMedicalRecords } from "../hooks/useMedicalRecords";

export default function MedicalRecordsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { activeClinicId, isPending: isClinicPending } = useActiveClinic();

  const {
    data: records = [],
    isPending: isRecordsPending,
    isError,
    error,
    refetch,
  } = useMedicalRecords(activeClinicId ?? null, search);

  const { data: doctors } = useClinicDoctors(activeClinicId ?? null);

  const isLoading = isClinicPending || isRecordsPending;

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-brand-700 shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
            Patient care
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Medical Records
          </h1>

          <p className="text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Manage patient medical histories and clinical visits.
          </p>
        </div>

        <Badge
          variant="outline"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-foreground shadow-[0_4px_14px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <FileHeart
            className="size-3.5 text-brand-700 dark:text-brand-300"
            strokeWidth={1.85}
          />
          <span>Medical History</span>
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]">
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-300/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-300/10" />

          <CardContent className="relative flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                Total medical records
              </p>
              <p className="text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {isLoading ? "—" : records.length}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-300/30 bg-brand-100/80 text-brand-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-brand-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <FileHeart className="size-5" strokeWidth={1.75} />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_28px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_14px_36px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/20 dark:hover:bg-white/[0.07]">
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-sky-500/10" />

          <CardContent className="relative flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-[13.5px] font-medium tracking-[-0.01em] text-muted-foreground">
                Patients with medical history
              </p>
              <p className="text-[34px] font-semibold tracking-[-0.04em] text-foreground tabular-nums dark:text-white">
                {isLoading ? "—" : records.length}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white/75 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Users className="size-5" strokeWidth={1.75} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <CardHeader className="gap-4 border-b border-black/5 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <CardTitle className="text-base font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                Patient medical history
              </CardTitle>
              <span className="rounded-full border border-brand-300/30 bg-brand-100/80 px-2.5 py-0.5 text-xs font-semibold text-brand-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-brand-300/20 dark:bg-brand-500/15 dark:text-brand-500 dark:shadow-none">
                {records.length}
              </span>
            </div>
            <CardDescription className="text-[13px] tracking-[-0.01em] text-muted-foreground">
              Search and open a patient&apos;s medical record.
            </CardDescription>
          </div>

          <div className="relative w-full sm:w-64 md:w-72">
            <Search
              size={16}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/75"
            />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient name..."
              className="h-10 w-full rounded-full border border-black/10 bg-white/70 pl-10 pr-4 text-[13.5px] tracking-[-0.01em] text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all placeholder:text-muted-foreground/60 focus-visible:border-brand-400/60 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-400/15 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:focus-visible:border-brand-300/40 dark:focus-visible:bg-white/[0.1] dark:focus-visible:ring-brand-300/15"
            />
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex min-h-56 items-center justify-center gap-2.5 text-[13.5px] text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-brand-700 dark:text-brand-300" />
              <span>Loading medical records...</span>
            </div>
          ) : isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3.5 px-5 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-none">
                <AlertCircle
                  className="size-6 text-rose-600 dark:text-rose-400"
                  strokeWidth={1.8}
                />
              </div>
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                  Unable to load medical records
                </p>
                <p className="mt-1 max-w-md text-[13px] text-muted-foreground">
                  {error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => refetch()}
                className="rounded-full border border-black/10 bg-white/75 px-5 text-[13px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
              >
                Try again
              </Button>
            </div>
          ) : records.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3.5 px-5 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/70 shadow-[0_4px_12px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
                <FileHeart
                  size={24}
                  strokeWidth={1.6}
                  className="text-muted-foreground/70"
                />
              </div>

              <div className="space-y-1">
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                  {search
                    ? "No matching medical records"
                    : "No medical records yet"}
                </p>
                <p className="max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                  {search
                    ? "Try searching with another patient name."
                    : "A medical record will be created when a patient gets their first appointment."}
                </p>
              </div>

              {search && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSearch("")}
                  className="rounded-full border border-black/10 bg-white/75 px-4 text-[12.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
                >
                  Clear search
                </Button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table className="w-full min-w-[760px]">
                <TableHeader>
                  <TableRow className="border-b border-black/5 bg-black/2 hover:bg-black/2 dark:border-white/10 dark:bg-white/3 dark:hover:bg-white/3">
                    <TableHead className="h-11 px-6 text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Patient
                    </TableHead>
                    <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Contact
                    </TableHead>
                    <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Gender
                    </TableHead>
                    <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Created
                    </TableHead>
                    <TableHead className="h-11 text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Assigned doctor
                    </TableHead>
                    <TableHead className="h-11 pr-6 text-right text-[11px] font-semibold tracking-tight text-muted-foreground">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {records.map((record) => (
                    <TableRow
                      key={record.id}
                      className="border-b border-black/[0.04] transition-colors duration-150 last:border-b-0 hover:bg-white/65 dark:border-white/[0.06] dark:hover:bg-white/[0.05]"
                    >
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-brand-100/90 text-[13px] font-semibold text-brand-800 shadow-[0_2px_8px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100 dark:shadow-none">
                            {record.patient.full_name.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground dark:text-white">
                              {record.patient.full_name}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                              {record.id.slice(0, 8).toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        {record.patient.phone ? (
                          <span className="inline-flex items-center gap-2 text-[13px] tabular-nums text-muted-foreground">
                            <Phone className="size-3.5" strokeWidth={1.8} />
                            {record.patient.phone}
                          </span>
                        ) : (
                          <span className="text-[13px] text-muted-foreground">
                            —
                          </span>
                        )}
                      </TableCell>

                      <TableCell className="py-4">
                        {record.patient.gender ? (
                          <Badge
                            variant="outline"
                            className="rounded-full border-black/10 bg-white/65 px-2.5 py-0.5 text-[11.5px] font-medium capitalize tracking-[-0.01em] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-white/85 dark:shadow-none"
                          >
                            {record.patient.gender}
                          </Badge>
                        ) : (
                          <span className="text-[13px] text-muted-foreground">
                            —
                          </span>
                        )}
                      </TableCell>

                      <TableCell className="py-4">
                        <span className="inline-flex items-center gap-2 text-[13px] font-medium tabular-nums text-muted-foreground">
                          <CalendarDays
                            className="size-3.5"
                            strokeWidth={1.8}
                          />
                          {formatDate(record.created_at)}
                        </span>
                      </TableCell>
                      <TableCell className="py-4">
                        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
                          <Stethoscope className="size-3.5" />
                          {doctors?.find(
                            (doctor) => doctor.id === record.patient.doctor_id,
                          )?.full_name ?? "Unassigned"}
                        </span>
                      </TableCell>

                      <TableCell className="py-4 pr-6 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-3.5 text-[12.5px] font-medium tracking-[-0.01em] text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:bg-white/15"
                          onClick={() =>
                            navigate(`/medical-records/${record.id}`)
                          }
                        >
                          <span>View record</span>
                          <ArrowUpRight
                            className="size-3.5"
                            strokeWidth={1.9}
                          />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
