import type {
  AdditionalActivity,
  ApiResponse,
  CreateAdditionalActivityAssignmentRequest,
  CreateAdditionalActivityRequest,
  DeleteAdditionalActivityAssignmentRequest,
} from "@/types";
import { api } from "./axios";
import { unwrap } from "./unwrap";

export const getAdditionalActivities = () =>
  unwrap(
    api.get<ApiResponse<AdditionalActivity[]>>("/schools/additional-activities"),
  );

export const createAdditionalActivity = (data: CreateAdditionalActivityRequest) =>
  unwrap(
    api.post<ApiResponse<AdditionalActivity>>(
      "/schools/additional-activities",
      data,
    ),
  );

export const createAdditionalActivityAssignment = (
  data: CreateAdditionalActivityAssignmentRequest,
) =>
  unwrap(
    api.post<ApiResponse<unknown>>(
      "/schools/additional-activity-assignments",
      data,
    ),
  );

export const deleteAdditionalActivityAssignment = (
  data: DeleteAdditionalActivityAssignmentRequest,
) =>
  unwrap(
    api.delete<ApiResponse<null>>("/schools/additional-activity-assignments", {
      data,
    }),
  );
