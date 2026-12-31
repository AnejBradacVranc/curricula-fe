"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useCreateAdditionalActivity } from "@/lib/queries/additional-activities/mutations";
import type { AdditionalActivity } from "@/types";

type AdditionalActivitySelectProps = {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  activities: AdditionalActivity[];
  disabled?: boolean;
  invalid?: boolean;
};

export function AdditionalActivitySelect({
  id,
  value,
  onValueChange,
  activities,
  disabled = false,
  invalid = false,
}: AdditionalActivitySelectProps) {
  const createActivity = useCreateAdditionalActivity();
  const [inputValue, setInputValue] = useState("");

  const selected = useMemo(
    () => activities.find((activity) => String(activity.id) === value) ?? null,
    [activities, value],
  );

  useEffect(() => {
    setInputValue(selected?.name ?? "");
  }, [selected]);

  const normalizedInput = inputValue.trim().toLowerCase();
  const canAdd =
    normalizedInput.length > 0 &&
    !activities.some(
      (activity) => activity.name.toLowerCase() === normalizedInput,
    );

  const isDisabled = disabled || createActivity.isPending;

  async function handleCreate() {
    const name = inputValue.trim();
    if (!name) {
      toast.error("Vnesite ime dejavnosti.");
      return;
    }

    const existing = activities.find(
      (activity) => activity.name.toLowerCase() === name.toLowerCase(),
    );
    if (existing) {
      onValueChange(String(existing.id));
      setInputValue(existing.name);
      return;
    }

    try {
      const created = await createActivity.mutateAsync({ name });
      onValueChange(String(created.id));
      setInputValue(created.name);
      toast.success("Dejavnost je bila uspešno dodana.", {
        description: created.name,
      });
    } catch {
      toast.error("Dejavnosti ni bilo mogoče dodati. Poskusite znova.");
    }
  }

  return (
    <div className="flex gap-2">
      <Combobox
        items={activities}
        value={selected}
        onValueChange={(activity) => {
          onValueChange(activity ? String(activity.id) : "");
        }}
        onInputValueChange={(next) => {
          setInputValue(next);
        }}
        itemToStringLabel={(activity) => activity.name}
        isItemEqualToValue={(a, b) => a.id === b.id}
        disabled={isDisabled}
      >
        <ComboboxInput
          id={id}
          placeholder="Išči dejavnost …"
          disabled={isDisabled}
          aria-invalid={invalid}
          showClear
          className="w-full min-w-0 flex-1"
        />
        <ComboboxContent>
          <ComboboxEmpty>Ni zadetkov.</ComboboxEmpty>
          <ComboboxList>
            {(activity: AdditionalActivity) => (
              <ComboboxItem key={activity.id} value={activity}>
                {activity.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>

      <Button
        type="button"
        size="icon"
        variant="default"
        className="shrink-0"
        disabled={isDisabled || !canAdd}
        aria-label="Dodaj novo dejavnost"
        title="Dodaj novo dejavnost"
        onClick={() => void handleCreate()}
      >
        <Plus className="size-4" />
      </Button>
    </div>
  );
}
