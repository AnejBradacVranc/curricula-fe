import {
  createAdditionalActivity,
  createAdditionalActivityAssignment,
  deleteAdditionalActivityAssignment,
} from "@/lib/api";
import type {
  CreateAdditionalActivityAssignmentRequest,
  CreateAdditionalActivityRequest,
  DeleteAdditionalActivityAssignmentRequest,
} from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { teacherKeys } from "../teachers/keys";
import { additionalActivityKeys } from "./keys";

function invalidateTeacherQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  teacherId: number,
) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: teacherKeys.detail(teacherId),
    }),
    queryClient.invalidateQueries({ queryKey: teacherKeys.list() }),
  ]);
}

export function useCreateAdditionalActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAdditionalActivityRequest) =>
      createAdditionalActivity(data),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: additionalActivityKeys.lists(),
      }),
  });
}

export function useCreateAdditionalActivityAssignment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAdditionalActivityAssignmentRequest) =>
      createAdditionalActivityAssignment(data),
    onSuccess: (_data, variables) =>
      invalidateTeacherQueries(queryClient, variables.teacherId),
  });
}

export function useDeleteAdditionalActivityAssignment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: DeleteAdditionalActivityAssignmentRequest) =>
      deleteAdditionalActivityAssignment(data),
    onSuccess: (_data, variables) =>
      invalidateTeacherQueries(queryClient, variables.teacherId),
  });
}
