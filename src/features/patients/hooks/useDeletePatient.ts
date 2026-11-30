import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePatient } from "../services/patients.services";

type DeletePatientVariables = {
  clinicId: string;
  patientId: string;
};

export function useDeletePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ clinicId, patientId }: DeletePatientVariables) =>
      deletePatient(clinicId, patientId),

    onSuccess: async (_, { clinicId, patientId }) => {
      queryClient.removeQueries({
        queryKey: ["patient", clinicId, patientId],
      });

      await queryClient.invalidateQueries({ queryKey: ["patients", clinicId] });
    },
  });
}
