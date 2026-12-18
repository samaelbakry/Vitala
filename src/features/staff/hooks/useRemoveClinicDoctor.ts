import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeClinicDoctor } from "../services/staff.services";

type RemoveDoctorPayload = {
  clinicId: string;
  membershipId: string;
};

export function useRemoveClinicDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      clinicId,
      membershipId,
    }: RemoveDoctorPayload) =>
      removeClinicDoctor(clinicId, membershipId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clinic-doctors", variables.clinicId],
      });

      queryClient.invalidateQueries({
        queryKey: ["staff"],
      });

      queryClient.invalidateQueries({
        queryKey: ["clinic-staff"],
      });
    },
  });
}