import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAppointment } from "../services/appointments.services";
import type { UpdateAppointmentPayload } from "../appointments.type";

export function useUpdateAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateAppointmentPayload) =>
      updateAppointment(payload),

    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["appointments", payload.clinicId],
      });
    },
  });
}