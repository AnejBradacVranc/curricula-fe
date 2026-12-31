function slovenianPluralForm(count: number) {
  const n = Math.abs(Math.trunc(count)) % 100;

  if (n === 1) {
    return "one" as const;
  }

  if (n === 2) {
    return "two" as const;
  }

  if (n === 3 || n === 4) {
    return "few" as const;
  }

  return "many" as const;
}

export function slovenianPlural(
  count: number,
  one: string,
  two: string,
  few: string,
  many: string,
) {
  const form = slovenianPluralForm(count);

  if (form === "one") {
    return one;
  }

  if (form === "two") {
    return two;
  }

  if (form === "few") {
    return few;
  }

  return many;
}

export function formatCount(
  count: number,
  one: string,
  two: string,
  few: string,
  many: string,
) {
  return `${count} ${slovenianPlural(count, one, two, few, many)}`;
}

export function formatYearCount(count: number) {
  return formatCount(count, "letnik", "letnika", "letniki", "letnikov");
}

export function formatSubjectCount(count: number) {
  return formatCount(count, "predmet", "predmeta", "predmeti", "predmetov");
}

export function formatNewSubjectCount(count: number) {
  return formatCount(
    count,
    "nov predmet",
    "nova predmeta",
    "novi predmeti",
    "novih predmetov",
  );
}

export function formatTeacherCount(count: number) {
  return formatCount(count, "učitelj", "učitelja", "učitelji", "učiteljev");
}

export function formatWeekCount(count: number) {
  return formatCount(count, "teden", "tedna", "tedni", "tednov");
}
