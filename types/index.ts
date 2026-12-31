export type { ApiResponse } from "./api";
export { Role } from "./enums/role";

export type { Timestamps } from "./entities/common";
export type {
  ClassSubjectAssignment,
  ProgramClass,
} from "./entities/class";
export type {
  School,
  SchoolProgram,
  SchoolSubject,
  SchoolTeacher,
  SchoolWithRelations,
} from "./entities/school";
export type { User, UserNoPassword } from "./entities/user";
export type { Teacher } from "./entities/teacher";
export type { TeacherDetail } from "./entities/teacher-detail";
export type { Year, ProgramYear } from "./entities/year";
export type { Category } from "./entities/category";
export type { AdditionalActivity } from "./entities/additional-activity";
export type {
  Program,
  ProgramSubjectItem,
  ProgramWithRelations,
} from "./entities/program";
export type { Subject } from "./entities/subject";
export type {
  ProgramSubject,
  ProgramSubjectWithRelations,
} from "./entities/program-subject";

export type {
  LoginRequest,
  RegisterRequest,
  LoginResponse,
} from "./requests/auth";
export type { CreateSchoolRequest } from "./requests/school";
export type { FindUserByEmailRequest } from "./requests/user";
export type {
  CreateTeacherRequest,
  CreateTeachersRequest,
  UpdateTeacherRequest,
  ExtractedTeacher,
} from "./requests/teacher";
export type {
  CreateProgramRequest,
  ImportProgramRequest,
  ImportProgramYearInput,
  ImportProgramSubjectInput,
  ResolvedExtractProgram,
  ResolvedExtractProgramYear,
  ResolvedExtractProgramSubject,
} from "./requests/program";
export type {
  CreateSubjectRequest,
  UpdateSubjectRequest,
} from "./requests/subject";
export type {
  CreateProgramSubjectRequest,
  UpdateProgramSubjectRequest,
  DeleteProgramSubjectRequest,
} from "./requests/program-subject";
export type {
  CreateProgramYearRequest,
  DeleteProgramYearRequest,
  UpdateProgramYearRequest,
} from "./requests/program-year";
export type {
  CreateClassRequest,
  DeleteClassRequest,
} from "./requests/class";
export type {
  CreateAssignmentRequest,
  DeleteAssignmentRequest,
} from "./requests/assignment";
export type {
  CreateAdditionalActivityRequest,
  CreateAdditionalActivityAssignmentRequest,
  DeleteAdditionalActivityAssignmentRequest,
} from "./requests/additional-activity";
