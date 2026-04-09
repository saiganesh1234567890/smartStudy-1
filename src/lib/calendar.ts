import { StudyPlan, StudyPlanDay, StudyPlanTask } from "@/lib/types";

export const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function getMonthKey(date: string) {
  return date.slice(0, 7);
}

export function getMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function buildMonthCells(monthKey: string, activeDates: Set<string>) {
  const [year, month] = monthKey.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const leadingBlanks = firstDay.getDay();
  const cells: Array<{ type: "blank" } | { type: "day"; date: string; day: number; active: boolean }> = [];

  for (let index = 0; index < leadingBlanks; index += 1) {
    cells.push({ type: "blank" });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${monthKey}-${day.toString().padStart(2, "0")}`;
    cells.push({ type: "day", date, day, active: activeDates.has(date) });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ type: "blank" });
  }

  return cells;
}

export function getStoredStudyPlan() {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = window.localStorage.getItem("smartstudy-sat-study-plan");
  return stored ? (JSON.parse(stored) as StudyPlan) : null;
}

export function getStoredCompletedCalendarTasks() {
  if (typeof window === "undefined") {
    return {};
  }

  const stored = window.localStorage.getItem("smartstudy-sat-calendar-completed");
  return stored ? (JSON.parse(stored) as Record<string, boolean>) : {};
}

export function setStoredCompletedCalendarTasks(value: Record<string, boolean>) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("smartstudy-sat-calendar-completed", JSON.stringify(value));
}

export function getStoredCustomCalendarTasks() {
  if (typeof window === "undefined") {
    return {};
  }

  const stored = window.localStorage.getItem("smartstudy-sat-calendar-custom-tasks");
  return stored ? (JSON.parse(stored) as Record<string, StudyPlanTask[]>) : {};
}

export function setStoredCustomCalendarTasks(value: Record<string, StudyPlanTask[]>) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("smartstudy-sat-calendar-custom-tasks", JSON.stringify(value));
}

export function mergeDayTasks(day: StudyPlanDay | null, customTasks: Record<string, StudyPlanTask[]>) {
  if (!day) {
    return [];
  }

  return [...day.tasks, ...(customTasks[day.date] ?? [])];
}

export function getDayCompletionState(
  date: string,
  customTasks: Record<string, StudyPlanTask[]>,
  completed: Record<string, boolean>,
  taskCount: number
) {
  if (taskCount <= 0) {
    return { completedCount: 0, allDone: false, partialDone: false };
  }

  const customCount = (customTasks[date] ?? []).length;
  const totalCount = taskCount + customCount;
  let completedCount = 0;

  for (let index = 0; index < totalCount; index += 1) {
    if (completed[`${date}-${index}`]) {
      completedCount += 1;
    }
  }

  return {
    completedCount,
    allDone: completedCount === totalCount,
    partialDone: completedCount > 0 && completedCount < totalCount
  };
}

export function buildWeekDays(plan: StudyPlan | null, selectedDate: string) {
  if (!plan) {
    return [];
  }

  const target = new Date(`${selectedDate}T12:00:00`);
  const weekStart = new Date(target);
  weekStart.setDate(target.getDate() - target.getDay());

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const iso = date.toISOString().slice(0, 10);
    return plan.days.find((day) => day.date === iso) ?? null;
  });
}
