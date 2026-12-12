import { useQuery } from "@tanstack/react-query";
import { getPatients } from "../services/patients.services";

export function usePatients(clinicId: string, search: string , doctorId?:string | undefined) {
  const normalizedSearch = search.trim();

  return useQuery({
    queryKey: ["patients", clinicId, normalizedSearch , doctorId],
    queryFn: () => getPatients(clinicId!, normalizedSearch , doctorId),
    enabled: Boolean(clinicId),
  });
}
