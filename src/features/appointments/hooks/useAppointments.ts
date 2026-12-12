import { useQuery } from "@tanstack/react-query";
import { getAppointments } from "../services/appointments.services";

export function useAppointments(clinicId: string , doctorId?:string | undefined) {
  return useQuery({
    queryKey: ["appointments", clinicId , doctorId],
    queryFn: () => getAppointments(clinicId , doctorId),
    enabled: Boolean(clinicId),
  });
}