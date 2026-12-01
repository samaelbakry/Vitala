import { useQuery } from "@tanstack/react-query";
import { getClinicDoctors } from "../services/patients.services";

export function useClinicDoctors(clinicId: string) {
  return useQuery({
    queryKey: ["clinic-doctors", clinicId],
    queryFn: () => getClinicDoctors(clinicId),
    enabled: Boolean(clinicId),
  });
}