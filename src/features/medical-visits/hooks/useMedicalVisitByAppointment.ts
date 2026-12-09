import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMedicalVisitByAppointment, startMedicalVisit } from "../services/medical-visits-services";
import { medicalVisitKeys } from "./useMedicalVisits";

export function useMedicalVisitByAppointment(
  appointmentId: string | null,
) {
  return useQuery({
    queryKey: [...medicalVisitKeys.all, "appointment", appointmentId ?? ""],
    queryFn: () => getMedicalVisitByAppointment(appointmentId!),
    enabled: Boolean(appointmentId),
  });
}

export function useStartMedicalVisit(recordId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startMedicalVisit,

    onSuccess: async (_, visitId) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: medicalVisitKeys.list(recordId),
        }),
        queryClient.invalidateQueries({
          queryKey: medicalVisitKeys.detail(visitId),
        }),
      ]);
    },
  });
}