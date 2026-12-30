import { useCallback, useState } from 'react';

export type MasteryStatus = 'todo' | 'fuzzy' | 'done';

const STORAGE_KEY = 'compiler_progress_v1';

function load(): Record<string, MasteryStatus> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export function useProgress() {
  const [map, setMap] = useState<Record<string, MasteryStatus>>(() => load());

  const persist = (next: Record<string, MasteryStatus>) => {
    setMap(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const getStatus = useCallback((id: string): MasteryStatus => map[id] ?? 'todo', [map]);

  const setStatus = useCallback((id: string, status: MasteryStatus) => {
    setMap((prev) => {
      const next = { ...prev, [id]: status };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const cycleStatus = useCallback((id: string) => {
    setMap((prev) => {
      const curr = prev[id] ?? 'todo';
      const nextVal: MasteryStatus = curr === 'todo' ? 'fuzzy' : curr === 'fuzzy' ? 'done' : 'todo';
      const next = { ...prev, [id]: nextVal };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const resetAll = useCallback(() => persist({}), []);

  return { getStatus, setStatus, cycleStatus, resetAll };
}
