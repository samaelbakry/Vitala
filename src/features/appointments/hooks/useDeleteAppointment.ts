import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAppointment } from "../services/appointments.services";
import type { DeleteAppointmentPayload } from "../appointments.type";

export function useDeleteAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DeleteAppointmentPayload) =>
      deleteAppointment(payload),

    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["appointments", payload.clinicId],
      });
    },
  });
}