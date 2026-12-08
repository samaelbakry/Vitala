
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createPrescription,
  deletePrescription,
  getPrescriptions,
  updatePrescription,
} from "../services/prescriptions-services";

import type {
  PrescriptionFormValues,
} from "../prescriptions-types";


export const prescriptionKeys = {
  all: ["prescriptions"] as const,
  list: (visitId: string) =>
    [...prescriptionKeys.all, visitId] as const,
};

export function usePrescriptions(visitId: string | null) {
  return useQuery({
    queryKey: prescriptionKeys.list(visitId ?? ""),
    queryFn: () => getPrescriptions(visitId!),
    enabled: Boolean(visitId),
  });
}

export function useCreatePrescription(visitId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: PrescriptionFormValues) =>
      createPrescription(visitId, values),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: prescriptionKeys.list(visitId),
      });
    },
  });
}

export function useUpdatePrescription(visitId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      prescriptionId,
      values,
    }: {
      prescriptionId: string;
      values: PrescriptionFormValues;
    }) => updatePrescription(prescriptionId, values),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: prescriptionKeys.list(visitId),
      });
    },
  });
}

export function useDeletePrescription(visitId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePrescription,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: prescriptionKeys.list(visitId),
      });
    },
  });
}
