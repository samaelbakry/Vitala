import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAppointment } from "../services/appointments.services";
import type { CreateAppointmentPayload } from "../appointments.type";

export function useCreateAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAppointmentPayload) =>
      createAppointment(payload),
    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["appointments", payload.clinicId],
      });
    },
  });
}