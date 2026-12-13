import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDoctorProfile } from "../services/doctor.services";
import type { CreateDoctorProfilePayload } from "../doctors.type";

export function useUpdateDoctorSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateDoctorProfilePayload) =>
      createDoctorProfile(payload),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["clinic-doctors", data.clinic_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-doctor-profile", data.clinic_id, data.membership_id],
      });
    },
  });
}
