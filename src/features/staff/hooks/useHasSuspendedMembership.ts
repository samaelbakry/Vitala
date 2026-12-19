
import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "@/app/store";
import { hasSuspendedMembership } from "../services/staff.services";

export function useHasSuspendedMembership(enabled = true) {
  const userId = useAppSelector((state) => state.auth.user?.id);

  return useQuery({
    queryKey: ["suspended-membership", userId],

    queryFn: () => {
      if (!userId) {
        throw new Error("User is not authenticated");
      }

      return hasSuspendedMembership(userId);
    },

    enabled: Boolean(userId) && enabled,

    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}
