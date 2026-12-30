import { useCallback, useState } from 'react';

export interface QuizRecord {
  selected?: number;
  correct?: boolean;
  flaggedWrong?: boolean;
}

const STORAGE_KEY = 'compiler_quiz_v1';

function load(): Record<string, QuizRecord> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export function useQuizStore() {
  const [records, setRecords] = useState<Record<string, QuizRecord>>(() => load());

  const save = (next: Record<string, QuizRecord>) => {
    setRecords(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const submitAnswer = useCallback((qid: string, selected: number, isCorrect: boolean) => {
    setRecords((prev) => {
      const next = {
        ...prev,
        [qid]: {
          selected,
          correct: isCorrect,
          flaggedWrong: isCorrect ? false : true,
        },
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const resetAllQuizzes = useCallback(() => save({}), []);

  return { records, submitAnswer, resetAllQuizzes };
}
