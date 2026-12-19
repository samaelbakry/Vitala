import { useAppSelector } from "@/app/store";
import { useMyMemberships } from "@/features/auth/hooks/useMyMemberships";

export function useActiveClinic() {
  const activeClinicId = useAppSelector(
    (state) => state.clinic.activeClinicId,
  );

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useMyMemberships();

  const memberships = data ?? [];

  const selectedMembership = memberships.find(
    (membership) => membership.clinic_id === activeClinicId,
  );

  const activeMembership =
    selectedMembership ?? memberships[0] ?? null;

  return {
    memberships,
    activeMembership,
    activeClinic: activeMembership?.clinic ?? null,
    activeClinicId: activeMembership?.clinic_id ?? null,
    role: activeMembership?.role ?? null,
    isPending,
    isError,
    error,
    refetch,
    hasActiveClinic: Boolean(activeMembership),
  };
}