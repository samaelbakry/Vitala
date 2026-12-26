import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAppointment } from "../services/appointments.services";
import type { UpdateAppointmentPayload } from "../appointments.type";
import { doctorAppointmentKeys } from "@/features/doctors/hooks/useDoctorAppointments";

export function useUpdateAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateAppointmentPayload) =>
      updateAppointment(payload),

    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["appointments", payload.clinicId],
      });
      queryClient.invalidateQueries({
        queryKey: doctorAppointmentKeys.all,
      });
    },
  });
}
