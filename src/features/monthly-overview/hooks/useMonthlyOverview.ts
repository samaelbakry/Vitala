import { useQuery } from "@tanstack/react-query";

import { getMonthlyClinicOverview } from "../services/monthly-overview-services";

export const monthlyOverviewKeys = {
  all: ["monthly-overview"] as const,

  detail: (clinicId: string, month: string) =>
    [...monthlyOverviewKeys.all, clinicId, month] as const,
};

export function useMonthlyOverview(clinicId: string | null, month: string ) {
  return useQuery({
    queryKey: clinicId
      ? monthlyOverviewKeys.detail(clinicId, month)
      : [...monthlyOverviewKeys.all, "disabled"],

    queryFn: () => {
      if (!clinicId) {
        throw new Error("Clinic ID is required.");
      }

      return getMonthlyClinicOverview(clinicId, month);
    },

    enabled: Boolean(clinicId),
    staleTime: 1000 * 60 * 5,
  });
}