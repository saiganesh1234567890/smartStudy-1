"use client";

import Link from "next/link";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { CustomSelect } from "@/components/custom-select";
import { mergeDayTasks, getStoredCompletedCalendarTasks, getStoredCustomCalendarTasks, getStoredStudyPlan, setStoredCompletedCalendarTasks, setStoredCustomCalendarTasks } from "@/lib/calendar";
import { StudyPlanTask } from "@/lib/types";

export function CalendarDayView({ date }: { date: string }) {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [customTasks, setCustomTasks] = useState<Record<string, StudyPlanTask[]>>({});
  const [taskTitle, setTaskTitle] = useState("");
  const [taskFocus, setTaskFocus] = useState("");
  const [taskMinutes, setTaskMinutes] = useState(30);
  const [taskDescription, setTaskDescription] = useState("");
  const [taskSection, setTaskSection] = useState<StudyPlanTask["section"]>("mixed");

  const studyPlan = useMemo(() => getStoredStudyPlan(), []);
  const day = useMemo(() => studyPlan?.days.find((entry) => entry.date === date) ?? null, [date, studyPlan]);
  const tasks = useMemo(() => mergeDayTasks(day, customTasks), [customTasks, day]);

  useEffect(() => {
    setCompleted(getStoredCompletedCalendarTasks());
    setCustomTasks(getStoredCustomCalendarTasks());
  }, []);

  useEffect(() => {
    setStoredCompletedCalendarTasks(completed);
  }, [completed]);

  useEffect(() => {
    setStoredCustomCalendarTasks(customTasks);
  }, [customTasks]);

  if (!day) {
    return (
      <section className="panel empty-state-card reveal-card is-visible">
        <p className="eyebrow">Calendar day not found</p>
        <h2>There is no study plan entry for this day yet.</h2>
        <p className="muted-copy">Generate the study plan first, then open a date from the SAT calendar.</p>
        <Link href="/testing/sat?view=calendar" className="secondary-button">
          <ArrowLeft size={16} /> Back to SAT
        </Link>
      </section>
    );
  }

  return (
    <div className="stack-grid">
      <section className="panel form-panel reveal-card is-visible">
        <div className="practice-results__header">
          <div>
            <p className="eyebrow">{new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", weekday: "long" })}</p>
            <h1>{day.theme}</h1>
            <p className="muted-copy">{day.rationale}</p>
          </div>
          <div className="practice-results__actions">
            <Link href="/testing/sat?view=calendar" className="secondary-button">
              <ArrowLeft size={16} /> Back to SAT Calendar
            </Link>
          </div>
        </div>
      </section>

      <section className="panel form-panel reveal-card is-visible">
        <p className="eyebrow">Assignments</p>
        <div className="calendar-task-list">
          {tasks.map((task, index) => {
            const taskKey = `${date}-${index}`;
            const done = Boolean(completed[taskKey]);

            return (
              <div key={taskKey} className={done ? "calendar-task calendar-task--done" : "calendar-task"}>
                <button
                  type="button"
                  className={done ? "calendar-check calendar-check--done" : "calendar-check"}
                  onClick={() => setCompleted((current) => ({ ...current, [taskKey]: !done }))}
                >
                  <span className="calendar-check__ring">
                    <Check size={14} />
                  </span>
                </button>
                <div className="calendar-task__body">
                  <strong>{task.title}</strong>
                  <span>{task.durationMinutes} min · {task.section === "mixed" ? "Mixed" : task.section === "math" ? "Math" : "Reading"} · {task.focus}</span>
                  <p>{task.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel form-panel reveal-card is-visible">
        <p className="eyebrow">Add More Work</p>
        <h2>Add another assignment for this day</h2>
        <div className="sat-planner__grid">
          <label>
            <span>Task title</span>
            <input value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="Review geometry misses" />
          </label>
          <label>
            <span>Focus</span>
            <input value={taskFocus} onChange={(event) => setTaskFocus(event.target.value)} placeholder="Geometry" />
          </label>
          <label>
            <span>Duration</span>
            <input type="number" min={5} max={180} value={taskMinutes} onChange={(event) => setTaskMinutes(Math.min(Math.max(Number(event.target.value) || 5, 5), 180))} />
          </label>
        </div>
        <div className="sat-planner__grid">
          <label>
            <span>Section</span>
            <CustomSelect
              value={taskSection}
              onChange={(value) => setTaskSection(value as StudyPlanTask["section"])}
              options={[
                { value: "mixed", label: "Mixed" },
                { value: "math", label: "Math" },
                { value: "reading", label: "Reading" }
              ]}
            />
          </label>
          <label className="study-textarea-wrap">
            <span>Description</span>
            <textarea className="study-textarea" value={taskDescription} onChange={(event) => setTaskDescription(event.target.value)} placeholder="Work through 8 geometry questions and review every miss." />
          </label>
        </div>
        <button
          type="button"
          className="primary-button"
          disabled={!taskTitle.trim() || !taskDescription.trim()}
          onClick={() => {
            const nextTask: StudyPlanTask = {
              title: taskTitle.trim(),
              durationMinutes: taskMinutes,
              section: taskSection,
              focus: taskFocus.trim() || "Custom focus",
              description: taskDescription.trim()
            };

            setCustomTasks((current) => ({
              ...current,
              [date]: [...(current[date] ?? []), nextTask]
            }));

            setTaskTitle("");
            setTaskFocus("");
            setTaskDescription("");
            setTaskMinutes(30);
            setTaskSection("mixed");
          }}
        >
          <Plus size={16} /> Add Assignment
        </button>
      </section>
    </div>
  );
}
