"use client";


import { findAssignmentForClass } from "@/lib/curriculum/curriculum-data";
import { formatHours } from "@/lib/curriculum/format-hours";
import { formatClassLabel } from "@/lib/curriculum/format-year";
import type { ProgramClass, ProgramSubjectItem } from "@/types";
import { SubjectAssignmentSlot } from "./subject-assignment-slot";

type CurriculumCellProps = {
  programSubject?: ProgramSubjectItem;
  classes: ProgramClass[];
  disabled?: boolean;
  isLoading: boolean;
  onAssign: (classId: number, teacherId: number) => void;
  onRemove: (classId: number, teacherId: number) => void;
  onClick: (classId: number) => void;
};

export function CurriculumCell({
  programSubject,
  classes,
  disabled = false,
  isLoading,
  onAssign,
  onRemove,
  onClick,
}: CurriculumCellProps) {
  if (!programSubject) {
    return <span className="block text-center text-muted-foreground">—</span>;
  }

  if (classes.length === 0) {
    return (
      <div className="space-y-1 p-1.5">
        <div className="text-center text-sm font-semibold tabular-nums">
          {formatHours(programSubject.requiredHours)}
        </div>
        <p className="text-center text-[10px] text-muted-foreground">
          Ni razredov
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-16 space-y-1.5 p-1.5">
      <div className="text-center text-sm font-semibold tabular-nums">
        {formatHours(programSubject.requiredHours)}
      </div>

      <div className="space-y-1">
        {classes.map((programClass) => {
          //TODO maybe not find but something else ?
          const assignment = findAssignmentForClass(
            programSubject,
            programClass.id,
          );

          return (
            <div key={programClass.id} className="space-y-0.5">
              <p className="px-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                {formatClassLabel(
                  programSubject.programYear.year.year,
                  programClass.label,
                )}
              </p>

              <SubjectAssignmentSlot
                teacher={assignment?.teacher}
                disabled={disabled}
                isLoading={isLoading}
                assignLabel={`Dodeli učitelja za ${formatClassLabel(
                  programSubject.programYear.year.year,
                  programClass.label,
                )} · ${programSubject.subject.name}`}
                onAssign={(teacherId) => onAssign(programClass.id, teacherId)}
                onClick={() => {
                  onClick(programClass.id);
                }}
                onRemove={() => {
                  if (!assignment) {
                    return;
                  }

                  onRemove(programClass.id, assignment.teacherId);
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
