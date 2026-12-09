import type { MedicalVisit } from "../medical-visits-types";

export default function MedicalVisitStatus({ visit }: { visit: MedicalVisit }) {
  return (
    <>
      {visit.status === "pending" && (
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/10 px-4 py-3.5 text-[13.5px] font-medium text-sky-700 shadow-[0_4px_16px_rgba(14,165,233,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl dark:border-sky-400/20 dark:bg-sky-400/15 dark:text-sky-300 dark:shadow-none">
          Start the visit before entering examination details.
        </div>
      )}

      {visit.status === "completed" && (
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3.5 text-[13.5px] font-medium text-emerald-700 shadow-[0_4px_16px_rgba(16,185,129,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-300 dark:shadow-none">
          This visit has been completed. Editing it requires the amendment
          workflow with a reason and an audit log.
        </div>
      )}

      {visit.status === "voided" && (
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3.5 text-[13.5px] font-medium text-rose-700 shadow-[0_4px_16px_rgba(225,29,72,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-300 dark:shadow-none">
          This medical visit has been voided and cannot be edited.
        </div>
      )}
    </>
  );
}
