import { UserRoundPlus, Users } from "lucide-react";
import { useState } from "react";

import { useActiveClinic } from "@/features/clinic/hooks/useActiveClinic";
import InvitedStaffTable from "../components/InvitedStaffTable";
import InviteStaffDialog from "../components/InviteStaffDialog";
import StaffTable from "../components/StaffTable";
import { useClinicStaff } from "../hooks/useClinicStaff";
import StaffOverview from "../components/StaffOverview";

export default function StaffPage() {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const { activeClinicId } = useActiveClinic();

  const {
    data: staff = [],
    isPending,
    isError,
    error,
    refetch,
  } = useClinicStaff();

  if (isPending) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary dark:border-white/15 dark:border-t-sky-400" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-8 text-center shadow-[0_8px_32px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150 dark:border-rose-400/20 dark:bg-rose-500/15 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/20 bg-white/70 dark:border-rose-400/20 dark:bg-white/10">
          <Users
            size={20}
            strokeWidth={1.8}
            className="text-rose-600 dark:text-rose-400"
          />
        </div>

        <p className="text-[13.5px] font-medium text-foreground dark:text-white">
          {error.message || "Unable to load clinic staff."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-full bg-primary/90 px-5 py-2 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-primary active:scale-[0.98]"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-tight text-primary shadow-[0_2px_8px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/10 dark:bg-white/6 dark:text-sky-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-sky-400" />
            Team management
          </div>

          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-3xl">
            Staff Directory
          </h1>

          <p className="mt-1.5 text-[13.5px] tracking-[-0.01em] text-muted-foreground">
            Manage your clinic team and their roles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsInviteOpen((prev) => !prev)}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary/90 px-5 text-[13px] font-medium tracking-[-0.01em] text-primary-foreground shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:bg-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <UserRoundPlus size={16} strokeWidth={1.85} />
          Invite staff
        </button>
      </div>

      <StaffOverview staff={staff} />

      <StaffTable staff={staff} />

      <InvitedStaffTable />

      {activeClinicId && (
        <InviteStaffDialog
          clinicId={activeClinicId}
          onOpenChange={setIsInviteOpen}
          open={isInviteOpen}
        />
      )}
    </div>
  );
}
