import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { CalendarDays, Clock3, Stethoscope } from "lucide-react";
import { getVisitStatusStyle } from "../../medical-records/helper";
import type { MedicalVisit } from "../medical-visits-types";

export default function MedicalVisitHeader({ visit }: { visit: MedicalVisit }) {
  return (
    <>
      <Card className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/4">
        <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-300/15 blur-3xl" />

        <CardContent className="relative p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-brand-100/90 text-brand-800 shadow-sm dark:border-white/15 dark:bg-brand-700/40 dark:text-brand-100">
                <Stethoscope className="size-6" strokeWidth={1.7} />
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold text-brand-700 dark:border-white/10 dark:bg-white/6 dark:text-brand-300">
                  <span className="size-1.5 rounded-full bg-brand-700 dark:bg-brand-300" />
                  Medical visit
                </div>

                <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
                  {visit.diagnosis || "Medical Examination"}
                </h1>

                <p className="text-[12px] font-medium text-muted-foreground">
                  Visit ID: {visit.id}
                </p>
              </div>
            </div>

            <Badge
              variant="outline"
              className={`w-fit rounded-full border px-3.5 py-1.5 text-[12px] font-medium capitalize ${getVisitStatusStyle(visit.status)}`}
            >
              {visit.status.replace("_", " ")}
            </Badge>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-black/5 pt-5 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <CalendarDays className="size-4 text-brand-700 dark:text-brand-300" />
              <div>
                <p className="text-[11px] text-muted-foreground">
                  Visit created
                </p>
                <p className="text-[13px] font-medium text-foreground dark:text-white">
                  {formatDate(visit.created_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <Clock3 className="size-4 text-brand-700 dark:text-brand-300" />
              <div>
                <p className="text-[11px] text-muted-foreground">
                  Last updated
                </p>
                <p className="text-[13px] font-medium text-foreground dark:text-white">
                  {formatDate(visit.updated_at)}
                </p>
              </div>
            </div>

            {/* <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/55 p-3.5 dark:border-white/8 dark:bg-white/3">
              <UserRound className="size-4 text-brand-700 dark:text-brand-300" />
              <div className="min-w-0">
                <p className="text-[11px] text-muted-foreground">Patient</p>
                <p className="truncate text-[13px] font-medium text-foreground dark:text-white">
                  {visit.?.full_name || "Patient"}
                </p>
              </div>
            </div> */}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
