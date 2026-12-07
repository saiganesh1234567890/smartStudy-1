"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "smartstudy-ap-progress";

export interface UnitProgress {
  slidesSeen?: number; // highest slide index reached + 1
  best?: number; // best practice score, 0–100
}
type Store = Record<string, Record<string, UnitProgress>>;

function read(): Store {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

/** Per-browser AP progress (slides reached, best practice score) stored in localStorage. */
export function useApProgress(slug: string) {
  const [store, setStore] = useState<Record<string, UnitProgress>>({});

  useEffect(() => {
    setStore(read()[slug] ?? {});
    const onChange = () => setStore(read()[slug] ?? {});
    window.addEventListener("smartstudy:ap-progress", onChange);
    return () => window.removeEventListener("smartstudy:ap-progress", onChange);
  }, [slug]);

  const update = useCallback(
    (unit: number, patch: (current: UnitProgress) => UnitProgress) => {
      const all = read();
      const course = all[slug] ?? {};
      course[unit] = patch(course[unit] ?? {});
      all[slug] = course;
      window.localStorage.setItem(KEY, JSON.stringify(all));
      window.dispatchEvent(new Event("smartstudy:ap-progress"));
    },
    [slug]
  );

  return { progress: store, update };
}
