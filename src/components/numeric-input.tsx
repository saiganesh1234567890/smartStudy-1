"use client";

import { InputHTMLAttributes, useEffect, useMemo, useState } from "react";

interface NumericInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange" | "min" | "max"> {
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  onValidationChange?: (state: { isInvalid: boolean; parsedValue: number | null; draft: string }) => void;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function NumericInput({
  value,
  onValueChange,
  min,
  max,
  onValidationChange,
  ...props
}: NumericInputProps) {
  const [draft, setDraft] = useState(String(value));

  const normalizedValue = useMemo(() => clamp(value, min, max), [max, min, value]);

  useEffect(() => {
    setDraft(String(normalizedValue));
  }, [normalizedValue]);

  useEffect(() => {
    if (!onValidationChange) {
      return;
    }

    if (!draft.trim()) {
      onValidationChange({ isInvalid: true, parsedValue: null, draft });
      return;
    }

    const parsed = Number(draft);
    onValidationChange({
      isInvalid: Number.isNaN(parsed) || parsed < min || parsed > max,
      parsedValue: Number.isNaN(parsed) ? null : parsed,
      draft
    });
  }, [draft, max, min, onValidationChange]);

  const commitDraft = () => {
    if (!draft.trim()) {
      setDraft(String(normalizedValue));
      onValueChange(normalizedValue);
      return;
    }

    const parsed = Number(draft);
    if (Number.isNaN(parsed)) {
      setDraft(String(normalizedValue));
      return;
    }

    const nextValue = clamp(parsed, min, max);
    setDraft(String(nextValue));
    onValueChange(nextValue);
  };

  return (
    <input
      {...props}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      value={draft}
      onChange={(event) => {
        setDraft(event.target.value.replace(/[^\d]/g, ""));
      }}
      onBlur={commitDraft}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          commitDraft();
          event.currentTarget.blur();
        }
      }}
    />
  );
}
