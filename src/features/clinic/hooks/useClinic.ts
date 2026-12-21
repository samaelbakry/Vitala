import { useQuery } from "@tanstack/react-query";

import { getClinicById } from "../services/clinic.services";

export const clinicKeys = {
  all: ["clinics"] as const,
  detail: (clinicId: string | null) =>
    [...clinicKeys.all, "detail", clinicId] as const,
};

export function useClinic(clinicId: string | null) {
  return useQuery({
    queryKey: clinicKeys.detail(clinicId),
    queryFn: () => getClinicById(clinicId!),
    enabled: Boolean(clinicId),
  });
}