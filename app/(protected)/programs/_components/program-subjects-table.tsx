"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { CreateProgramSubjectDialog } from "@/app/(protected)/programs/_components/create-program-subject-dialog";
import { DeleteProgramSubjectDialog } from "@/app/(protected)/programs/_components/delete-program-subject-dialog";
import { UpdateProgramSubjectDialog } from "@/app/(protected)/programs/_components/update-program-subject-dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { buildCurriculumSections } from "@/lib/curriculum/curriculum-data";
import {
  formatSubjectCount,
  formatWeekCount,
} from "@/lib/curriculum/format-count";
import { formatHours, sumHours } from "@/lib/curriculum/format-hours";
import { formatYearLabel } from "@/lib/curriculum/format-year";
import { useProgram } from "@/lib/queries/programs/queries";
import type { ProgramSubjectItem, ProgramYear } from "@/types";

type ProgramSubjectsTableProps = {
  programId: number;
};

type YearSection = {
  programYear: ProgramYear;
  subjects: ProgramSubjectItem[];
  totalHours: number;
};

type SubjectRowsProps = {
  subjects: ProgramSubjectItem[];
  totalHours: number;
  isMobile: boolean;
  onUpdate: (programSubject: ProgramSubjectItem) => void;
  onDelete: (programSubject: ProgramSubjectItem) => void;
};

function SubjectRows({
  subjects,
  totalHours,
  isMobile,
  onUpdate,
  onDelete,
}: SubjectRowsProps) {
  if (isMobile) {
    return (
      <ul className="divide-y divide-border overflow-hidden rounded-md border">
        {subjects.map((item) => (
          <li
            key={`${item.subjectId}-${item.yearId}`}
            className="flex items-start gap-2 px-3 py-2.5"
          >
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex min-w-0 items-baseline gap-2">
                <span className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {item.subject.abbrevation}
                </span>
                <span className="min-w-0 truncate font-medium">
                  {item.subject.name}
                </span>
              </div>
              <p className="truncate text-xs text-muted-foreground">
                <span className="tabular-nums">
                  {formatHours(item.requiredHours)} h/teden
                </span>
              </p>
            </div>
            <div className="flex shrink-0 items-center">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground"
                aria-label={`Uredi ${item.subject.name}`}
                onClick={() => onUpdate(item)}
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-destructive"
                aria-label={`Odstrani ${item.subject.name}`}
                onClick={() => onDelete(item)}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </li>
        ))}
        <li className="flex items-center justify-between gap-2 bg-muted/20 px-3 py-2 text-sm font-medium">
          <span className="text-xs text-muted-foreground">
            Skupaj v kategoriji
          </span>
          <span className="tabular-nums">{formatHours(totalHours)} h</span>
        </li>
      </ul>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b bg-muted/20">
            <th className="px-4 py-2.5 text-left text-xs font-medium">
              Predmet
            </th>
            <th className="px-4 py-2.5 text-right text-xs font-medium">
              Ure / teden
            </th>
            <th className="w-20 px-2 py-2.5">
              <span className="sr-only">Dejanja</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((item) => (
            <tr
              key={`${item.subjectId}-${item.yearId}`}
              className="border-b border-border/70 hover:bg-muted/10"
            >
              <td className="px-4 py-2.5 align-top">
                <div className="flex items-baseline gap-2">
                  <span className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {item.subject.abbrevation}
                  </span>
                  <span className="min-w-0 truncate font-medium">
                    {item.subject.name}
                  </span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-right align-top font-medium tabular-nums">
                {formatHours(item.requiredHours)}
              </td>
              <td className="px-2 py-2.5 text-right align-top">
                <div className="flex items-center justify-end gap-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    aria-label={`Uredi ${item.subject.name}`}
                    onClick={() => onUpdate(item)}
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground hover:text-destructive"
                    aria-label={`Odstrani ${item.subject.name}`}
                    onClick={() => onDelete(item)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}

          <tr className="bg-muted/20 font-medium">
            <td className="px-4 py-2 text-xs text-muted-foreground">
              Skupaj v kategoriji
            </td>
            <td className="px-4 py-2 text-right tabular-nums">
              {formatHours(totalHours)}
            </td>
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function ProgramSubjectsTable({
  programId,
}: ProgramSubjectsTableProps) {
  const { data: program } = useProgram(programId);
  const years = program?.programYears ?? [];
  const programSubjects = program?.programSubjects ?? [];
  const categorySections = program ? buildCurriculumSections(program) : [];

  const [isCreateProgramSubjectOpen, setIsCreateProgramSubjectOpen] =
    useState(false);
  const [updatingProgramSubject, setUpdatingProgramSubject] =
    useState<ProgramSubjectItem | null>(null);
  const [deletingProgramSubject, setDeletingProgramSubject] =
    useState<ProgramSubjectItem | null>(null);

  const isMobile = useIsMobile();

  function openCreateDialog() {
    setIsCreateProgramSubjectOpen(true);
  }

  function openUpdateDialog(programSubject: ProgramSubjectItem) {
    setUpdatingProgramSubject(programSubject);
  }

  function yearSectionsForCategory(categoryId: number): YearSection[] {
    return years
      .map((programYear) => {
        const yearSubjects = programSubjects
          .filter(
            (item) =>
              item.yearId === programYear.yearId &&
              (item.subject.category?.id ?? item.subject.categoryId) ===
                categoryId,
          )
          .sort((a, b) => a.subject.name.localeCompare(b.subject.name, "sl"));

        return {
          programYear,
          subjects: yearSubjects,
          totalHours: sumHours(yearSubjects.map((item) => item.requiredHours)),
        };
      })
      .filter((section) => section.subjects.length > 0);
  }

  return (
    <>
      <Card className="min-w-0 overflow-visible py-0">
        <CardHeader className="border-b py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-base">Predmeti</CardTitle>
              <p className="text-sm text-muted-foreground">
                Predmeti po kategorijah in letnikih z zahtevanimi urami na
                teden.
              </p>
            </div>
            <div className={isMobile ? "flex shrink-0 self-end" : undefined}>
              <Button
                type="button"
                aria-label="Dodaj predmet"
                onClick={openCreateDialog}
              >
                <Plus />
                {!isMobile && "Dodaj predmet"}
              </Button>
            </div>
          </div>
        </CardHeader>

        {categorySections.length === 0 ? (
          <CardContent className="px-4 py-8 text-center text-sm text-muted-foreground">
            Ta program še nima dodeljenih predmetov.
          </CardContent>
        ) : (
          <CardContent className="min-w-0 space-y-3 p-4">
            <Tabs
              key={programId}
              defaultValue={String(categorySections[0].categoryId)}
              className="gap-3"
            >
              <TabsList className="flex min-h-0 w-full flex-col gap-1 p-1 md:sticky md:top-16 md:z-20 md:flex-row">
                {categorySections.map((section) => (
                  <TabsTrigger
                    key={section.categoryId}
                    value={String(section.categoryId)}
                    className="min-h-0 w-full px-3 py-2 text-center text-xs leading-tight whitespace-normal uppercase after:hidden data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none data-active:hover:bg-primary data-active:hover:text-primary-foreground sm:text-sm md:min-h-11 dark:data-active:bg-primary dark:data-active:text-primary-foreground dark:data-active:hover:bg-primary dark:data-active:hover:text-primary-foreground"
                  >
                    {section.categoryName}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categorySections.map((categorySection) => {
                const yearSections = yearSectionsForCategory(
                  categorySection.categoryId,
                );

                return (
                  <TabsContent
                    key={categorySection.categoryId}
                    value={String(categorySection.categoryId)}
                    className="mt-0"
                  >
                    <Accordion
                      multiple
                      defaultValue={yearSections.map((section) =>
                        String(section.programYear.yearId),
                      )}
                      className="w-full min-w-0 overflow-hidden rounded-lg border"
                    >
                      {yearSections.map((section) => (
                        <AccordionItem
                          key={section.programYear.yearId}
                          value={String(section.programYear.yearId)}
                          className="border-b px-3 last:border-b-0 sm:px-4"
                        >
                          <AccordionTrigger className="cursor-pointer hover:no-underline">
                            <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5 pr-2">
                              <span className="text-md font-semibold tracking-wide text-primary uppercase">
                                {formatYearLabel(section.programYear.year.year)}
                              </span>
                              <span className="text-xs font-normal text-muted-foreground/80">
                                · {formatWeekCount(section.programYear.numWeeks)}
                              </span>
                              <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">
                                {formatSubjectCount(section.subjects.length)}
                                {" · "}
                                {formatHours(section.totalHours)} h
                              </span>
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="pb-3">
                            <SubjectRows
                              subjects={section.subjects}
                              totalHours={section.totalHours}
                              isMobile={Boolean(isMobile)}
                              onUpdate={openUpdateDialog}
                              onDelete={setDeletingProgramSubject}
                            />
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                );
              })}
            </Tabs>
          </CardContent>
        )}
      </Card>

      <CreateProgramSubjectDialog
        open={isCreateProgramSubjectOpen}
        onOpenChange={setIsCreateProgramSubjectOpen}
        programId={programId}
      />

      <UpdateProgramSubjectDialog
        open={updatingProgramSubject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setUpdatingProgramSubject(null);
          }
        }}
        programId={programId}
        programSubject={updatingProgramSubject}
      />

      <DeleteProgramSubjectDialog
        open={deletingProgramSubject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingProgramSubject(null);
          }
        }}
        programId={programId}
        programSubject={deletingProgramSubject}
      />
    </>
  );
}
