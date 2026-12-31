"use client";

import { BookOpen } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatHours } from "@/lib/curriculum/format-hours";
import { formatClassLabel } from "@/lib/curriculum/format-year";
import { buildTeacherAssignmentsByProgram } from "@/lib/teacher/teacher-data";
import type { TeacherDetail } from "@/types";

type TeacherAssignmentsPanelProps = {
  teacher: TeacherDetail;
  tabsKey?: string | number;
  showHeader?: boolean;
};

export function TeacherAssignmentsPanel({
  teacher,
  tabsKey = teacher.id,
  showHeader = true,
}: TeacherAssignmentsPanelProps) {
  const assignmentsByProgram = buildTeacherAssignmentsByProgram(teacher);

  return (
    <section className="space-y-3">
      {showHeader ? (
        <div className="flex items-center gap-2 text-sm font-medium">
          <BookOpen className="size-4 text-primary" />
          Dodelitve ({teacher.assignments.length})
        </div>
      ) : null}

      {teacher.assignments.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Ta učitelj še nima dodeljenih predmetov.
        </p>
      ) : (
        <Accordion
          multiple
          defaultValue={assignmentsByProgram.map((group) =>
            String(group.programId),
          )}
          className="w-full min-w-0 overflow-hidden rounded-lg border"
        >
          {assignmentsByProgram.map((programGroup) => {
            const assignmentCount = programGroup.sections.reduce(
              (sum, section) => sum + section.rows.length,
              0,
            );

            return (
              <AccordionItem
                key={programGroup.programId}
                value={String(programGroup.programId)}
                className="border-b px-3 last:border-b-0"
              >
                <AccordionTrigger className="cursor-pointer py-3 hover:no-underline">
                  <span className="flex min-w-0 flex-1 items-baseline gap-2 pr-2">
                    <span className="min-w-0 text-base font-semibold tracking-tight text-primary">
                      {programGroup.programName}
                    </span>
                    <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">
                      {assignmentCount}
                    </span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-3">
                  <Tabs
                    key={`${tabsKey}-${programGroup.programId}`}
                    defaultValue={String(programGroup.sections[0]?.categoryId)}
                    className="gap-2"
                  >
                    <TabsList
                      variant="line"
                      className="h-auto w-full flex-wrap justify-start gap-0 rounded-none border-b bg-transparent p-0"
                    >
                      {programGroup.sections.map((section) => (
                        <TabsTrigger
                          key={section.categoryId}
                          value={String(section.categoryId)}
                          className="h-auto flex-none rounded-none px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase after:bg-primary group-data-horizontal/tabs:after:-bottom-px data-active:bg-transparent data-active:text-primary data-active:shadow-none dark:data-active:bg-transparent"
                        >
                          {section.categoryName}
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {programGroup.sections.map((section) => (
                      <TabsContent
                        key={section.categoryId}
                        value={String(section.categoryId)}
                        className="mt-0"
                      >
                        <ul className="divide-y divide-border rounded-md border">
                          {section.rows.map((assignment, index) => {
                            const { class: classRoom, programSubject } =
                              assignment;

                            const assignmentKey = [
                              programGroup.programId,
                              section.categoryId,
                              classRoom.programYear.year.year,
                              classRoom.label,
                              programSubject.subject.name,
                              index,
                            ].join("-");

                            return (
                              <li
                                key={assignmentKey}
                                className="flex items-center justify-between gap-3 px-2.5 py-2 text-sm"
                              >
                                <div className="flex min-w-0 flex-wrap items-center gap-2">
                                  <p className="min-w-0 font-medium">
                                    {programSubject.subject.name}
                                  </p>
                                  <Badge variant="outline">
                                    {formatClassLabel(
                                      classRoom.programYear.year.year,
                                      classRoom.label,
                                    )}
                                  </Badge>
                                </div>
                                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                                  {formatHours(programSubject.requiredHours)}
                                  h/teden
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </TabsContent>
                    ))}
                  </Tabs>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      )}
    </section>
  );
}
