import { Navigate, Outlet } from "react-router-dom";

import { useActiveClinic } from "../clinic/hooks/useActiveClinic";
import { useHasSuspendedMembership } from "../staff/hooks/useHasSuspendedMembership";
import { ActiveClinicInitializer } from "../clinic/components/ActiveClinicInitializer";

export default function MembershipGuard() {
  const {
    hasActiveClinic,
    isPending: membershipPending,
    isError,
    error,
  } = useActiveClinic();

  const {
    data: isSuspended,
    isPending: suspendedPending,
    isError: suspendedError,
  } = useHasSuspendedMembership(
    !membershipPending && !hasActiveClinic,
  );

  if (
    membershipPending ||
    (!hasActiveClinic && suspendedPending)
  ) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-300/30 border-t-brand-700 dark:border-t-brand-300" />
      </div>
    );
  }

  if (isError || suspendedError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 text-center">
        <p className="text-sm font-medium text-foreground">
          Unable to verify your clinic membership.
        </p>

        <p className="text-xs text-muted-foreground">
          {error?.message ?? "Please try again."}
        </p>
      </div>
    );
  }

  if (!hasActiveClinic) {
    return (
      <Navigate
        to={isSuspended ? "/access-suspended" : "/onboarding"}
        replace
      />
    );
  }

   return (
    <>
      <ActiveClinicInitializer />
      <Outlet />
    </>
  );
}