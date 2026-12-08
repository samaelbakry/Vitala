
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  amendCompletedMedicalVisit,
  completeMedicalVisit,
  getMedicalVisitAuditLogs,
  getMedicalVisitById,
  getMedicalVisits,
  updateMedicalVisit,
  voidMedicalVisit,
} from "../services/medical-visits-services";

import type {
  MedicalVisitFormValues,
} from "../medical-records-types";

export const medicalVisitKeys = {
  all: ["medical-visits"] as const,
  // all medical visits for a specific record
  lists: () => [...medicalVisitKeys.all, "list"] as const,
  list: (recordId: string) => [...medicalVisitKeys.lists(), recordId] as const,
  // details for a specific visit
  details: () => [...medicalVisitKeys.all, "detail"] as const,
  detail: (visitId: string) => [...medicalVisitKeys.details(), visitId] as const,
  audit: (visitId: string) => [...medicalVisitKeys.all, "audit", visitId] as const,
};

export function useMedicalVisits(recordId: string | null) {
  return useQuery({
    queryKey: medicalVisitKeys.list(recordId ?? ""),
    queryFn: () => getMedicalVisits(recordId!),
    enabled: Boolean(recordId),
  });
}

export function useMedicalVisit(visitId: string | null) {
  return useQuery({
    queryKey: medicalVisitKeys.detail(visitId ?? ""),
    queryFn: () => getMedicalVisitById(visitId!),
    enabled: Boolean(visitId),
  });
}

export function useMedicalVisitAuditLogs(visitId: string | null) {
  return useQuery({
    queryKey: medicalVisitKeys.audit(visitId ?? ""),
    queryFn: () => getMedicalVisitAuditLogs(visitId!),
    enabled: Boolean(visitId),
  });
}

export function useUpdateMedicalVisit(recordId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      visitId,
      values,
    }: {
      visitId: string;
      values: MedicalVisitFormValues;
    }) => updateMedicalVisit(visitId, values),

    onSuccess: (visit) => {
      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.list(recordId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.detail(visit.id),
      });
    },
  });
}

export function useCompleteMedicalVisit(recordId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeMedicalVisit,

    onSuccess: (_, visitId) => {
      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.list(recordId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.detail(visitId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.audit(visitId),
      });
    },
  });
}

export function useAmendCompletedMedicalVisit(recordId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      visitId,
      values,
      reason,
    }: {
      visitId: string;
      values: MedicalVisitFormValues;
      reason: string;
    }) => amendCompletedMedicalVisit(visitId, values, reason),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.list(recordId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.detail(variables.visitId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.audit(variables.visitId),
      });
    },
  });
}

export function useVoidMedicalVisit(recordId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      visitId,
      reason,
    }: {
      visitId: string;
      reason: string;
    }) => voidMedicalVisit(visitId, reason),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.list(recordId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.detail(variables.visitId),
      });

      queryClient.invalidateQueries({
        queryKey: medicalVisitKeys.audit(variables.visitId),
      });
    },
  });
}
