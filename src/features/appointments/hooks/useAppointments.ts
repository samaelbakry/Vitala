import { useQuery } from "@tanstack/react-query";
import { getAppointments } from "../services/appointments.services";

export function useAppointments(clinicId: string) {
  return useQuery({
    queryKey: ["appointments", clinicId],
    queryFn: () => getAppointments(clinicId),
    enabled: Boolean(clinicId),
  });
}