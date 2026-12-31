"use client";

import { useState } from "react";
import { Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hasColor, colorWithOpacity } from "@/lib/teacher-color";
import { cn } from "@/lib/utils";
import type { Teacher } from "@/types";
import { getTeacherDragData } from "./drag";

type SubjectTeacher = Omit<Teacher, "schoolId">;

type SubjectAssignmentSlotProps = {
  teacher?: SubjectTeacher;
  isLoading: boolean;
  disabled?: boolean;
  onAssign: (teacherId: number) => void;
  onRemove: () => void;
  onClick: () => void;
  assignLabel?: string;
};

export function SubjectAssignmentSlot({
  teacher,
  isLoading,
  disabled = false,
  onAssign,
  onRemove,
  onClick,
  assignLabel = "Dodeli učitelja",
}: SubjectAssignmentSlotProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(event: React.DragEvent<HTMLElement>) {
    if (disabled) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = "copy";
    setIsDragOver(true);
  }

  function handleDragLeave(event: React.DragEvent<HTMLElement>) {
    event.stopPropagation();
    setIsDragOver(false);
  }

  function handleDrop(event: React.DragEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);

    if (disabled || isLoading) {
      return;
    }

    const payload = getTeacherDragData(event.dataTransfer);

    if (!payload) {
      return;
    }

    onAssign(payload.id);
  }

  if (teacher) {
    const teacherColor = hasColor(teacher.color) ? teacher.color : null;

    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={
          teacherColor
            ? { backgroundColor: colorWithOpacity(teacherColor, 0.28) }
            : undefined
        }
        className={cn(
          "flex items-center gap-2 rounded-lg text-sm transition-colors",
          "px-2 py-1 text-[10px]",
          !teacherColor && "bg-muted",
          isLoading && "opacity-60",
          isDragOver &&
            (teacherColor
              ? "ring-2 ring-primary"
              : "border-primary bg-accent text-accent-foreground"),
        )}
      >
        <button
          type="button"
          disabled={disabled || isLoading}
          aria-label={`Zamenjaj učitelja: ${teacher.name} ${teacher.surname}`}
          onClick={onClick}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2 text-left",
            !disabled && !isLoading && "cursor-pointer",
          )}
        >
          {teacherColor ? (
            <span
              className="size-2 shrink-0 rounded-full ring-1 ring-foreground/10"
              style={{ backgroundColor: teacherColor }}
              aria-hidden
            />
          ) : null}
          <span className="min-w-0 flex-1 truncate font-medium">
            {teacher.name} {teacher.surname}
          </span>
        </button>
        {isLoading ? (
          <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="shrink-0 text-muted-foreground hover:text-destructive"
            onClick={onRemove}
            aria-label={`Odstrani ${teacher.name} ${teacher.surname}`}
          >
            <X className="size-3.5" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      aria-label={assignLabel}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={onClick}
      className={cn(
        "w-full rounded-lg border border-dashed border-muted-foreground text-left text-muted-foreground transition-colors",
        "px-2 py-2 text-[0.7rem]",
        !disabled &&
          !isLoading &&
          "cursor-pointer hover:border-primary hover:bg-accent hover:text-accent-foreground",
        isDragOver && "border-primary bg-accent text-accent-foreground",
        (disabled || isLoading) && "opacity-60",
      )}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <Loader2 className="size-4 animate-spin" />
          Dodeljevanje…
        </span>
      ) : (
        "Klikni ali povleci"
      )}
    </button>
  );
}
